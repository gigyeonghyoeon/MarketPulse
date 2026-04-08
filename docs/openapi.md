# OpenAPI 설계 요약 (Cognito + API Gateway + Lambda)

본 문서는 `MarketPulse` 백엔드 API의 OpenAPI 설계 요약본입니다. 인증은 구조도 기준으로 **Amazon Cognito(User Pool) JWT**를 사용합니다.

## 공통

- **Base URL**: `https://{apiId}.execute-api.{region}.amazonaws.com`
- **Auth**: `Authorization: Bearer <JWT>`
- **Content-Type**: `application/json; charset=utf-8`

## 보안 스킴(개념)

- **SecurityScheme**: `cognito_jwt`
  - type: HTTP bearer
  - bearerFormat: JWT
  - 실제 검증은 API Gateway의 Cognito Authorizer(issuer/audience)에서 수행

## 에러 모델(권장)

모든 에러 응답은 아래 형태를 권장합니다.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "requestId": "string"
  }
}
```

- `code` 예시: `UNAUTHORIZED`, `FORBIDDEN`, `VALIDATION_FAILED`, `NOT_FOUND`, `CONFLICT`, `RATE_LIMITED`, `INTERNAL`

## 엔드포인트

### User

#### `GET /me`
- **설명**: 로그인 사용자 프로필 조회
- **Auth**: Required
- **200**
  - `userId`: string
  - `email`: string
  - `name`: string
  - `joinedAt`: string (ISO date)
  - `plan`: string
  - `lastLoginAt`: string (ISO datetime) | null

---

### Watchlist

#### `GET /me/watchlist`
- **설명**: 관심종목 조회
- **Auth**: Required
- **200**

```json
{
  "items": [
    { "symbol": "005930", "name": "삼성전자", "memo": "장기", "tags": ["반도체"] }
  ]
}
```

#### `PUT /me/watchlist`
- **설명**: 관심종목 “전체 치환”
- **Auth**: Required
- **요청**

```json
{
  "items": [
    { "symbol": "005930", "name": "삼성전자", "memo": "장기", "tags": ["반도체"] }
  ]
}
```

#### `PATCH /me/watchlist/{symbol}`
- **설명**: 메모/태그 등 부분 수정
- **Auth**: Required
- **요청**: `{ "memo"?: string, "tags"?: string[] }`

#### `DELETE /me/watchlist/{symbol}`
- **설명**: 관심종목 삭제
- **Auth**: Required
- **204**

---

### News

#### `GET /news/search`
- **설명**: 뉴스 검색(캐시 우선). AI 요약이 없을 수 있으며 `aiStatus`로 표시합니다.
- **Auth**: Optional (개인화/사용로그 필요 시 Required로 변경)
- **Query**
  - `q`: string
  - `categoryId`: string (`all|economy|it|finance|semi|realestate|intl|esg` 등)
  - `from`/`to`: string(ISO date) optional
  - `page`: number optional
  - `pageSize`: number optional
- **200**

```json
{
  "requestId": "req_...",
  "totalResults": 1234,
  "articles": [
    {
      "articleId": "a_...",
      "url": "https://...",
      "sourceLabel": "연합뉴스",
      "publishedAt": 1740000000000,
      "title": "...",
      "summary": "...",
      "imageUrl": "https://...",
      "aiStatus": "pending",
      "aiSummary": null,
      "sentiment": "neutral",
      "sentimentPct": 52,
      "keywords": [],
      "relatedStocks": []
    }
  ]
}
```

#### `GET /news/articles/{articleId}`
- **설명**: 기사 단건 조회(메타 + AI 결과 포함)
- **200**: `article` 객체(위 스키마와 동일)

#### `POST /news/enrich/request`
- **설명**: AI 요약/분석 비동기 요청(SQS enqueue)
- **요청**

```json
{ "articleIds": ["a_1", "a_2"] }
```

- **202**

```json
{ "jobId": "job_...", "accepted": 2 }
```

#### (선택) `GET /news/articles/{articleId}/summary-url`
- **설명**: S3 요약 파일 프리사인 URL 발급
- **200**

```json
{ "url": "https://...", "expiresAt": 1740003600000 }
```

---

### Stocks

#### `GET /stocks/dashboard`
- **설명**: 주식 대시보드 데이터. 현재 프론트가 기대하는 shape 유지(목업 → 실데이터 전환 포인트).
- **200**

```json
{
  "meta": { "mode": "mock" },
  "watchlist": [],
  "quotesBySymbol": {},
  "usdKrw": 1342.2,
  "tickers": [],
  "indexStrip": [],
  "sectorCells": [],
  "sectorHeatmapCount": 0,
  "aiRecs": []
}
```

