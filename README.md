# Product Search Frontend

JWT 로그인과 ElasticSearch 기반 상품 검색 API를 바로 붙일 수 있는 아주 간단한 React 프론트엔드입니다.

## 실행 방법

```bash
npm install
npm run dev
```

## 환경 변수

프로젝트 루트에 `.env` 파일을 만들고 아래처럼 설정하면 됩니다.

```env
VITE_API_BASE_URL=http://localhost:8080
```

## 기본 API 규약

### 로그인
- URL: `POST /api/auth/login`
- 요청 예시:

```json
{
  "username": "admin",
  "password": "password"
}
```

- 응답 예시:

```json
{
  "token": "your-jwt-token"
}
```

### 검색
- URL: `GET /api/products/search?q=검색어`
- 헤더:

```http
Authorization: Bearer {JWT_TOKEN}
```

응답은 배열 또는 `items`, `results`, `hits` 형태를 모두 처리합니다.

