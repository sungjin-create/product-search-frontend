import { API_BASE_URL } from '../api'

function AppHeader() {
  return (
    <section className="hero-section">
      <div>
        <p className="eyebrow">JWT Login + Elasticsearch Demo</p>
        <h1>백엔드 API 연동용 간단 프론트엔드</h1>
        <p className="subtitle">
          로그인 후 상품명을 검색해서 결과만 확인할 수 있도록 최소한의 화면으로 구성했습니다.
        </p>
      </div>

      <div className="api-box">
        <span className="api-label">API BASE URL</span>
        <strong>{API_BASE_URL}</strong>
        <small>.env 파일에서 쉽게 변경할 수 있습니다.</small>
      </div>
    </section>
  )
}

export default AppHeader
