# 데이터 모델 & 저장소 설계 (DynamoDB + S3)

본 문서는 구조도 기준으로 **DynamoDB 테이블 설계**와 **S3(뉴스 요약 파일 저장소) 오브젝트 규격**을 정리합니다.

## DynamoDB 테이블

### 1) `UserProfile`

- **PK**: `USER#{userId}`
- **Attributes**
  - `email` (string, unique)
  - `name` (string)
  - `joinedAt` (string, `YYYY-MM-DD`)
  - `plan` (string, 예: `free|pro`)
  - `lastLoginAt` (string, ISO datetime, nullable)
- **GSI1 (선택: email → userId 조회)**
  - `GSI1PK = EMAIL#{email}`
  - `GSI1SK = USER#{userId}`

**대표 쿼리**
- userId로 내 프로필 조회: `GetItem(PK)`
- (선택) 이메일로 userId 조회: `Query(GSI1PK)`

---

### 2) `Watchlist`

- **PK**: `USER#{userId}`
- **SK**: `WATCH#{symbol}`
- **Attributes**
  - `symbol` (string; 예: `005930`)
  - `name` (string)
  - `memo` (string, nullable)
  - `tags` (string set or list)
  - `createdAt` (number epoch ms)
  - `updatedAt` (number epoch ms)

**대표 쿼리**
- 내 관심종목 전체: `Query(PK = USER#{userId}, begins_with(SK, 'WATCH#'))`

---

### 3) `NewsArticle`

- **PK**: `ARTICLE#{articleId}`
  - `articleId`는 **URL 기반 hash** 권장(중복 제거/멱등성 확보)
- **Attributes**
  - 메타: `url`, `sourceLabel`, `publishedAt`, `title`, `summary`, `imageUrl`, `categoryId`
  - AI: `aiStatus(pending|ready|failed)`, `aiSummary`, `sentiment`, `sentimentPct`, `keywords[]`, `relatedStocks[]`, `aiUpdatedAt`
  - S3: `summaryObjectKey` (예: `summaries/{articleId}.json`)
  - **TTL(선택)**: `expiresAt` (epoch seconds; 캐시 정책 적용 시)

**대표 쿼리**
- 기사 단건: `GetItem(PK = ARTICLE#{articleId})`
- AI 상태 갱신: `UpdateItem` (조건부 업데이트로 최신성 보장 가능)

---

### 4) `NewsQueryCache` (권장)

검색 결과를 빠르게 구성하기 위한 “인덱스 테이블”입니다.

- **PK**: `Q#{normalizedQuery}#CAT#{categoryId}#R#{fromTo}`
  - `normalizedQuery`: 공백 정규화/소문자화 등
  - `fromTo`: 예: `2026-04-01..2026-04-08`
- **SK**: `TS#{publishedAt}#A#{articleId}`
- **Attributes**
  - `articleId`
  - `insertedAt` (epoch ms)
  - `expiresAt` (TTL, epoch seconds)

**대표 쿼리**
- 최신순 기사 목록: `Query(PK, ScanIndexForward=false, Limit=N)`

---

## S3 오브젝트 규격(뉴스 요약 파일 저장소)

### Key naming

- `summaries/{articleId}.json`
- (선택) 날짜 파티셔닝: `summaries/yyyy/mm/dd/{articleId}.json`

### JSON 포맷(권장)

```json
{
  "schemaVersion": "summary.v1",
  "articleId": "a_abc123",
  "source": {
    "url": "https://...",
    "sourceLabel": "연합뉴스",
    "publishedAt": 1740000000000,
    "title": "...",
    "summarySeed": "..."
  },
  "ai": {
    "provider": "bedrock",
    "model": "TBD",
    "generatedAt": 1740000100000,
    "summary": "...",
    "sentiment": "neutral",
    "sentimentPct": 52,
    "keywords": ["HBM4", "금리동결"],
    "relatedStocks": ["005930", "000660"]
  }
}
```

### DynamoDB와의 연결

- `NewsArticle.summaryObjectKey`로 S3 JSON 위치를 참조
- API에서 summary 전체가 필요 없으면(응답 경량화) 프리사인 URL 패턴을 사용:
  - `GET /news/articles/{articleId}/summary-url` → presigned URL 반환

