# MarketPulse 서버리스 아키텍처 (구조도 기준)

본 문서는 제공된 아키텍처 구조도를 기준으로 **API 명세(OpenAPI) 설계 방향**, **Lambda 함수 목록/인터페이스**, **DynamoDB 테이블 스키마**, **SQS 이벤트 플로우**를 정리합니다.

## 목표

- **정적 웹**: S3 + CloudFront + WAF로 React 앱 제공
- **인증**: Amazon Cognito(User Pool) 기반 JWT 인증
- **동기 API**: API Gateway → Public Lambda (빠른 응답, 캐시 우선)
- **비동기 처리**: SQS(+DLQ) → VPC 내부 Worker Lambda → Bedrock/DynamoDB (VPC Endpoint 경유)
- **요약 산출물 저장**: S3(뉴스 요약 파일 저장소) + DynamoDB(메타/상태/인덱싱)
- **스케줄링/오케스트레이션**: EventBridge로 주기 수집/정리 트리거

## 상위 구성요소

```mermaid
flowchart LR
  user((User))
  waf[WAF]
  cf[CloudFront]
  s3web[S3\n정적 웹 호스팅]
  browser[Browser]
  apigw[API Gateway]
  cognito[Cognito\nUser Pool]
  pubLambda[Lambda\nPublic API handlers]

  subgraph Region[Amazon Cloud Region]
    waf --> cf --> s3web
    user --> waf
    user --> browser --> apigw --> pubLambda
    browser -. JWT .-> cognito
    apigw -. Authorizer .-> cognito

    pubLambda --> sqs[(SQS)]
    sqs --> dlq[(SQS DLQ)]
  end
```

## VPC 내부 비동기 처리 영역

구조도 기준으로 “요약 처리/AI 분석”은 VPC private subnet에서 실행되는 Worker Lambda가 담당합니다.

```mermaid
flowchart TB
  subgraph VPC[VPC]
    subgraph PrivateSubnet[Private subnet]
      worker[Lambda\nnews-enrich-worker]
    end

    vpce[VPC Endpoints]
    ddb[(DynamoDB)]
    bedrock[Amazon Bedrock]
    s3sum[S3\n뉴스 요약 파일 저장소]
  end

  sqs[(SQS NewsEnrichQueue)] --> worker
  worker --> vpce --> ddb
  worker --> vpce --> bedrock
  worker --> s3sum
```

## 도메인(현재 프론트 기준)

- **뉴스 대시보드**: 키워드/카테고리 검색, 감성 필터(표시용), AI 요약(백엔드에서 생성 가능)
- **주식 대시보드**: 현재는 목업 데이터. 향후 `/stocks/dashboard`가 동일한 shape로 live 전환
- **마이페이지**: 프로필 + 관심 종목(Watchlist) 관리

## 동기 API와 비동기 워커의 책임 분리

- **동기 API(Public Lambda)**: 사용자 요청에 빠르게 응답
  - 캐시/저장(DynamoDB)을 우선 조회
  - 필요 시 SQS에 비동기 작업을 적재하고 `202` 또는 `200(pending)` 형태로 응답
- **비동기 워커(VPC Lambda)**: 무거운 작업 처리
  - 외부 데이터 수집(선택) + Bedrock 요약/감성/키워드/연관 종목 추출
  - 결과를 DynamoDB/S3에 저장, 상태 업데이트

## 권장 API 표면(요약)

- **User**
  - `GET /me`
- **Watchlist**
  - `GET /me/watchlist`
  - `PUT /me/watchlist`
  - `PATCH /me/watchlist/{symbol}`
  - `DELETE /me/watchlist/{symbol}`
- **News**
  - `GET /news/search`
  - `GET /news/articles/{articleId}`
  - `POST /news/enrich/request` (비동기 요청)
  - (선택) `GET /news/articles/{articleId}/summary-url` (S3 프리사인 URL)
- **Stocks**
  - `GET /stocks/dashboard`

## Lambda 함수 목록(권장)

### Public Lambda (API Gateway 뒤)

- `me_get` (GET `/me`)
- `watchlist_get` (GET `/me/watchlist`)
- `watchlist_put` (PUT `/me/watchlist`)
- `watchlist_patch` (PATCH `/me/watchlist/{symbol}`)
- `watchlist_delete` (DELETE `/me/watchlist/{symbol}`)
- `news_search` (GET `/news/search`)
- `news_article_get` (GET `/news/articles/{articleId}`)
- `news_enrich_request` (POST `/news/enrich/request`)
- `news_summary_presign` (선택, GET `/news/articles/{articleId}/summary-url`)
- `stocks_dashboard_get` (GET `/stocks/dashboard`)

### Worker Lambda (SQS/EventBridge 트리거, VPC 내부)

- `news_ingest_worker` (선택: EventBridge 주기 수집/정규화 → DDB 저장 → enrich 큐 적재)
- `news_enrich_worker` (SQS: `NewsEnrichQueue`, Bedrock 요약/감성/키워드/연관 종목)
- `dlq_triage_worker` (선택: DLQ 메시지 분석/재처리)

## DynamoDB 스키마(권장, 쿼리 패턴 중심)

### 테이블: `UserProfile`

- **PK**: `USER#{userId}`
- **Attributes**
  - `email`, `name`, `joinedAt`, `plan`, `lastLoginAt`
- **GSI(선택, email 조회)**: `GSI1PK=EMAIL#{email}` → `USER#{userId}`

### 테이블: `Watchlist`

- **PK**: `USER#{userId}`
- **SK**: `WATCH#{symbol}`
- **Attributes**
  - `symbol`, `name`, `memo`, `tags[]`, `createdAt`, `updatedAt`

### 테이블: `NewsArticle`

- **PK**: `ARTICLE#{articleId}` (권장: URL 기반 hash)
- **Attributes**
  - 메타: `url`, `source`, `title`, `summary`, `imageUrl`, `publishedAt`, `categoryId`
  - AI: `aiStatus` (`pending|ready|failed`), `aiSummary`, `sentiment`, `sentimentPct`, `keywords[]`, `relatedStocks[]`, `aiUpdatedAt`
  - S3: `summaryObjectKey` (예: `summaries/{articleId}.json`)
  - TTL(선택): `expiresAt` (캐시/보관 정책에 따라)

### 테이블: `NewsQueryCache` (권장: 검색 결과 빠른 재구성)

- **PK**: `Q#{normalizedQuery}#CAT#{categoryId}#R#{fromTo}`
- **SK**: `TS#{publishedAt}#A#{articleId}`
- **Attributes**: `articleId`, `insertedAt`
- **TTL**: `expiresAt` (예: 1~24시간)

## SQS 이벤트 플로우

### 1) 사용자 검색 기반 “AI 풍부화” 흐름

```mermaid
sequenceDiagram
  participant B as Browser
  participant G as API Gateway
  participant L as Lambda(news_search)
  participant D as DynamoDB(NewsQueryCache/NewsArticle)
  participant Q as SQS(NewsEnrichQueue)
  participant W as VPC Lambda(news_enrich_worker)
  participant BR as Bedrock
  participant S as S3 Summary Bucket

  B->>G: GET /news/search?q=...&categoryId=...
  G->>L: invoke
  L->>D: query cache
  alt cache hit
    D-->>L: articleIds + meta/ai
    L-->>B: 200 (articles, aiStatus)
  else cache miss or ai missing
    L->>Q: enqueue (articleIds / querySpec)
    L-->>B: 200 (articles, aiStatus=pending) 또는 202(jobId)
  end

  Q->>W: trigger (batch)
  W->>BR: generate summary/sentiment/keywords
  W->>D: update NewsArticle(aiStatus=ready)
  W->>S: put summaries/{articleId}.json
```

### 2) 주기 수집(EventBridge) 기반 흐름(선택)

```mermaid
sequenceDiagram
  participant E as EventBridge
  participant I as Lambda(news_ingest_worker)
  participant API as 외부 뉴스/데이터 API
  participant D as DynamoDB
  participant Q as SQS(NewsEnrichQueue)

  E->>I: scheduled trigger
  I->>API: fetch latest
  I->>D: upsert NewsArticle + NewsQueryCache
  I->>Q: enqueue enrich targets
```

## 메시지 스키마(권장)

### `NewsEnrichMessage`

- `messageType`: `"news.enrich.v1"`
- `articleId`: string
- `url`: string
- `title`: string
- `summary`: string (초기 요약/스니펫; 없으면 빈 문자열)
- `publishedAt`: number (epoch ms)
- `requestedBy`: `"search" | "schedule" | "manual"`
- `requestId`: string

### DLQ 운영 원칙(요약)

- **DLQ 분리**: Enrich 큐는 DLQ 필수
- **Idempotency**: `articleId` 기준 upsert로 재처리 안전
- **관측성**: `requestId/articleId` 로그 상관관계 유지

