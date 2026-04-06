# MarketPulse (Frontend)

React + Vite로 만든 **뉴스/주식 대시보드 데모 UI**입니다.
뉴스는 api와 간단한 로직으로 디자인했고 주식은 더미 데이터 입니다

## 실행 방법 (로컬)

### 1) Node 설치

- Node.js **18 이상** 권장

### 2) 설치 & 실행

```bash
npm install
npm run dev
```

기본 포트는 `3000` 입니다.

### 3) NewsAPI 키 설정 (로컬에서 뉴스가 필요할 때)

프로젝트 루트에 `.env` 파일을 만들고 아래를 넣습니다.

```env
NEWSAPI_KEY=발급받은_키
```

- 로컬 개발에서는 `vite.config.js` 프록시(`/newsapi`)가 NewsAPI로 요청을 전달하면서 `X-API-Key` 헤더를 붙입니다.
- `.env`는 커밋하지 않습니다. 대신 `.env.example`을 참고하세요.

## 실행 방법 (프로덕션 빌드)

```bash
npm run build
```

필요 시 `.env.production`에 아래를 설정하면, 프론트가 `/newsapi/v2` 대신 **API Gateway**로 호출합니다.

```env
VITE_NEWS_API_BASE=https://xxxxx.execute-api.us-east-1.amazonaws.com
```

## 폴더 구조

```
src/
  marketPulse/          페이지(UI)
    NewsDashboard.jsx
    StocksDashboard.jsx
    LoginPage.jsx
    RegisterPage.jsx
    MyPage.jsx
    DemoNav.jsx
    marketPulse.css
  services/             외부 API 호출/어댑터
    newsApi.js
  hooks/
    useNewsFeed.js
  lib/                  유틸/필터/로직
    newsFilter.js
    guessNewsSentiment.js
    kstNewsDateRange.js
  components/
    news/               뉴스 카드 컴포넌트
  mock/
    newsArticles.js     카테고리/메트릭 계산(데모)
```

## 팀 공유(GitHub)

- 팀원은 `git clone` 후 `npm install` → `npm run dev`로 실행합니다.
- 키가 필요한 경우 팀원 각자 `.env`를 만들어야 합니다.

