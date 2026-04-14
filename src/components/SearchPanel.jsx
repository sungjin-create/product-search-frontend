function SearchPanel({
  query,
  setQuery,
  results,
  products,
  dummyCount,
  setDummyCount,
  productCount,
  searchTotalCount,
  searchResponseTime,
  hasSearched,
  currentPage,
  totalPages,
  searchLoading,
  logoutLoading,
  productLoading,
  dummyLoading,
  onSubmit,
  onCreateDummy,
  onRefreshProducts,
  onPrevPage,
  onNextPage,
  onLogout,
}) {
  return (
    <article className="panel panel-wide">
      <div className="panel-header">
        <h2>상품 관리</h2>
        <div className="header-actions">
          <span className="status">ElasticSearch</span>
          <button type="button" className="secondary logout-button" disabled={logoutLoading} onClick={onLogout}>
            {logoutLoading ? '로그아웃 중...' : '로그아웃'}
          </button>
        </div>
      </div>

      <div className="control-grid">
        <section className="control-card">
          <div className="control-card-header">
            <h3>상품 검색</h3>
            <p>원하는 상품명을 입력해 검색 결과를 확인하세요.</p>
          </div>

          <form className="form" onSubmit={onSubmit}>
            <label>
              검색어
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="노트북, 키보드, 마우스"
                required
              />
            </label>

            <div className="button-row">
              <button type="submit" disabled={searchLoading}>
                {searchLoading ? '검색 중...' : '검색 실행'}
              </button>
            </div>
          </form>
        </section>

        <section className="control-card">
          <div className="control-card-header">
            <h3>더미데이터 관리</h3>
            <p>테스트용 상품 데이터를 생성하고 목록을 새로고침할 수 있습니다.</p>
          </div>

          <div className="summary-card compact">
            <strong>총 상품 개수</strong>
            <span>{productLoading ? '불러오는 중...' : `${productCount}개`}</span>
          </div>

          <div className="form">
            <label>
              더미데이터 개수
              <input
                type="number"
                min="1"
                max="1000"
                value={dummyCount}
                onChange={(event) => setDummyCount(event.target.value)}
                placeholder="10"
              />
            </label>

            <div className="button-row">
              <button type="button" className="secondary" disabled={dummyLoading} onClick={onCreateDummy}>
                {dummyLoading ? '생성 중...' : '더미데이터 생성'}
              </button>
              <button type="button" className="secondary" disabled={productLoading} onClick={onRefreshProducts}>
                {productLoading ? '새로고침 중...' : '목록 새로고침'}
              </button>
            </div>
          </div>
        </section>

        <aside className="control-card stats-card">
          <div className="control-card-header">
            <h3>검색 통계</h3>
            <p>전체 건수와 검색 응답 상태를 빠르게 확인할 수 있습니다.</p>
          </div>

          <div className="stats-list">
            <div className="summary-card compact">
              <strong>전체 건수</strong>
              <span>{productLoading ? '불러오는 중...' : `${productCount}건`}</span>
            </div>
            <div className="summary-card compact">
              <strong>검색된 건수</strong>
              <span>{hasSearched ? `${searchTotalCount}건` : '-'}</span>
            </div>
            <div className="summary-card compact">
              <strong>응답 시간</strong>
              <span>{searchResponseTime !== null ? `${searchResponseTime} ms` : '-'}</span>
            </div>
          </div>
        </aside>
      </div>

      <section className="list-section">
        <div className="list-header-row">
          <h3>검색 결과</h3>
          <span className="result-meta">
            {searchLoading ? '검색 중...' : hasSearched ? `총 ${searchTotalCount}건` : '검색 전'}
          </span>
        </div>
        <ul className="result-list">
          {results.length === 0 ? (
            <li className="empty">검색 결과가 없습니다.</li>
          ) : (
            results.map((item, index) => (
              <li key={item.id ?? item.productId ?? index}>
                <strong>{item.name ?? item.title ?? `결과 ${index + 1}`}</strong>
                <p>{item.description ?? item.summary ?? '설명 없음'}</p>
                {item.price && <span>₩ {Number(item.price).toLocaleString()}</span>}
              </li>
            ))
          )}
        </ul>
      </section>

      <section className="list-section">
        <div className="list-header-row">
          <h3>전체 상품 목록</h3>
          <div className="pagination-box">
            <button type="button" className="secondary page-button" onClick={onPrevPage} disabled={productLoading || currentPage <= 0}>
              이전
            </button>
            <span>{currentPage + 1} / {Math.max(totalPages, 1)} 페이지</span>
            <button type="button" className="secondary page-button" onClick={onNextPage} disabled={productLoading || currentPage >= totalPages - 1}>
              다음
            </button>
          </div>
        </div>
        <ul className="result-list">
          {products.length === 0 ? (
            <li className="empty">등록된 상품이 없습니다.</li>
          ) : (
            products.map((item, index) => (
              <li key={item.id ?? item.productId ?? `product-${index}`}>
                <strong>{item.name ?? item.title ?? `상품 ${index + 1}`}</strong>
                <p>{item.description ?? item.summary ?? '설명 없음'}</p>
                {item.price && <span>₩ {Number(item.price).toLocaleString()}</span>}
              </li>
            ))
          )}
        </ul>
      </section>
    </article>
  )
}

export default SearchPanel
