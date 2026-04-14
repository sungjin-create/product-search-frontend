import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  createDummyProducts,
  getProducts,
  loginUser,
  logoutUser,
  registerUser,
  searchProducts,
} from './api'
import AppHeader from './components/AppHeader'
import LoginForm from './components/LoginForm'
import SignupForm from './components/SignupForm'
import SearchPanel from './components/SearchPanel'
import { clearAuthToken } from './utils/authCookie'
import './App.css'

const initialCredentials = {
  username: '',
  password: '',
}

const initialSignupForm = {
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
}

function normalizeProducts(data) {
  const payload = data?.data ?? data

  if (Array.isArray(payload)) {
    return {
      items: payload,
      totalElements: payload.length,
      totalPages: 1,
      pageNumber: 0,
    }
  }

  if (Array.isArray(payload?.content)) {
    return {
      items: payload.content,
      totalElements: payload.totalElements ?? payload.content.length,
      totalPages: payload.totalPages ?? 1,
      pageNumber: payload.page ?? payload.number ?? 0,
    }
  }

  if (Array.isArray(payload?.items)) {
    return {
      items: payload.items,
      totalElements: payload.totalElements ?? payload.items.length,
      totalPages: payload.totalPages ?? 1,
      pageNumber: payload.page ?? payload.number ?? 0,
    }
  }

  return {
    items: [],
    totalElements: 0,
    totalPages: 1,
    pageNumber: 0,
  }
}

function App() {
  const [credentials, setCredentials] = useState(initialCredentials)
  const [signupForm, setSignupForm] = useState(initialSignupForm)
  const [loginLoading, setLoginLoading] = useState(false)
  const [signupLoading, setSignupLoading] = useState(false)
  const [searchLoading, setSearchLoading] = useState(false)
  const [logoutLoading, setLogoutLoading] = useState(false)
  const [productLoading, setProductLoading] = useState(false)
  const [dummyLoading, setDummyLoading] = useState(false)
  const [authChecking, setAuthChecking] = useState(true)
  const [message, setMessage] = useState('')
  const [query, setQuery] = useState('')
  const [dummyCount, setDummyCount] = useState(10)
  const [results, setResults] = useState([])
  const [products, setProducts] = useState([])
  const [searchMeta, setSearchMeta] = useState({
    totalCount: 0,
    responseTimeMs: null,
    hasSearched: false,
  })
  const [pageInfo, setPageInfo] = useState({
    pageNumber: 0,
    totalPages: 1,
    totalElements: 0,
    pageSize: 10,
  })
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [authMode, setAuthMode] = useState('login')

  const isLoggedIn = useMemo(() => isAuthenticated, [isAuthenticated])

  const handleInputChange = (event) => {
    const { name, value } = event.target
    setCredentials((prev) => ({ ...prev, [name]: value }))
  }

  const handleSignupInputChange = (event) => {
    const { name, value } = event.target
    setSignupForm((prev) => ({ ...prev, [name]: value }))
  }

  const loadProducts = useCallback(async ({ page = 0, silent = false } = {}) => {
    setProductLoading(true)

    try {
      const data = await getProducts(page, pageInfo.pageSize)
      const normalized = normalizeProducts(data)
      setProducts(normalized.items)
      setPageInfo((prev) => ({
        ...prev,
        pageNumber: normalized.pageNumber,
        totalPages: normalized.totalPages,
        totalElements: normalized.totalElements,
      }))
      setIsAuthenticated(true)
      return normalized.items
    } catch (error) {
      setProducts([])
      setIsAuthenticated(false)

      if (!silent) {
        setMessage(error.message || '상품 목록을 불러오지 못했습니다.')
      }

      throw error
    } finally {
      setProductLoading(false)
    }
  }, [])

  const handleLogin = async (event) => {
    event.preventDefault()
    setLoginLoading(true)
    setMessage('')

    try {
      await loginUser(credentials)
      setResults([])
      setQuery('')
      setSearchMeta({
        totalCount: 0,
        responseTimeMs: null,
        hasSearched: false,
      })
      await loadProducts({ page: 0, silent: true })
      setIsAuthenticated(true)
      setMessage('로그인에 성공했습니다. 상품 목록을 불러왔습니다.')
      setCredentials(initialCredentials)
    } catch (error) {
      setMessage(error.message || '로그인에 실패했습니다.')
    } finally {
      setLoginLoading(false)
    }
  }

  const handleSignup = async (event) => {
    event.preventDefault()
    setSignupLoading(true)
    setMessage('')

    try {
      if (signupForm.password !== signupForm.confirmPassword) {
        throw new Error('비밀번호가 일치하지 않습니다.')
      }

      await registerUser({
        username: signupForm.username,
        email: signupForm.email,
        password: signupForm.password,
      })

      setCredentials({ username: signupForm.username, password: '' })
      setSignupForm(initialSignupForm)
      setAuthMode('login')
      setMessage('회원가입이 완료되었습니다. 로그인해 주세요.')
    } catch (error) {
      setMessage(error.message || '회원가입에 실패했습니다.')
    } finally {
      setSignupLoading(false)
    }
  }

  const handleSearch = async (event) => {
    event.preventDefault()
    setSearchLoading(true)
    setMessage('')
    const startedAt = performance.now()

    try {
      const data = await searchProducts(query)
      const normalized = normalizeProducts(data)
      const responseTimeMs = Math.round(performance.now() - startedAt)

      setResults(normalized.items)
      setSearchMeta({
        totalCount: normalized.totalElements ?? normalized.items.length,
        responseTimeMs,
        hasSearched: true,
      })
      setMessage(`검색 결과 총 ${normalized.totalElements ?? normalized.items.length}건을 불러왔습니다.`)
    } catch (error) {
      setResults([])
      setSearchMeta({
        totalCount: 0,
        responseTimeMs: null,
        hasSearched: false,
      })
      setMessage(error.message || '검색 요청에 실패했습니다.')
    } finally {
      setSearchLoading(false)
    }
  }

  const handleCreateDummyProducts = async () => {
    setDummyLoading(true)
    setMessage('')

    try {
      await createDummyProducts(Number(dummyCount))
      await loadProducts({ page: 0, silent: true })
      setMessage(`${dummyCount}개의 상품 더미데이터를 생성했습니다.`)
    } catch (error) {
      setMessage(error.message || '더미데이터 생성에 실패했습니다.')
    } finally {
      setDummyLoading(false)
    }
  }

  const handleLogout = async () => {
    setLogoutLoading(true)

    try {
      await logoutUser()
    } catch {
      // 백엔드 로그아웃 엔드포인트가 없어도 프론트 상태는 정리합니다.
    } finally {
      clearAuthToken()
      setIsAuthenticated(false)
      setResults([])
      setProducts([])
      setSearchMeta({
        totalCount: 0,
        responseTimeMs: null,
        hasSearched: false,
      })
      setPageInfo({
        pageNumber: 0,
        totalPages: 1,
        totalElements: 0,
        pageSize: 10,
      })
      setMessage('로그아웃되었습니다.')
      setLogoutLoading(false)
    }
  }

  useEffect(() => {
    const restoreSession = async () => {
      try {
        await loadProducts({ silent: true })
      } catch {
        setIsAuthenticated(false)
      } finally {
        setAuthChecking(false)
      }
    }

    restoreSession()
  }, [loadProducts])

  if (authChecking) {
    return (
      <main className="app-shell">
        <AppHeader />
        <p className="message-box">로그인 상태를 확인하는 중입니다.</p>
      </main>
    )
  }

  return (
    <main className="app-shell">
      <AppHeader />

      <section className={`panel-grid ${isLoggedIn ? 'authenticated' : 'guest'}`}>
        {!isLoggedIn ? (
          authMode === 'login' ? (
            <LoginForm
              credentials={credentials}
              loginLoading={loginLoading}
              onChange={handleInputChange}
              onSubmit={handleLogin}
              onSwitchMode={setAuthMode}
            />
          ) : (
            <SignupForm
              signupForm={signupForm}
              signupLoading={signupLoading}
              onChange={handleSignupInputChange}
              onSubmit={handleSignup}
              onSwitchMode={setAuthMode}
            />
          )
        ) : (
          <>
            <SearchPanel
              query={query}
              setQuery={setQuery}
              results={results}
              products={products}
              dummyCount={dummyCount}
              setDummyCount={setDummyCount}
              productCount={pageInfo.totalElements}
              searchTotalCount={searchMeta.totalCount}
              searchResponseTime={searchMeta.responseTimeMs}
              hasSearched={searchMeta.hasSearched}
              currentPage={pageInfo.pageNumber}
              totalPages={pageInfo.totalPages}
              searchLoading={searchLoading}
              logoutLoading={logoutLoading}
              productLoading={productLoading}
              dummyLoading={dummyLoading}
              onSubmit={handleSearch}
              onCreateDummy={handleCreateDummyProducts}
              onRefreshProducts={() => loadProducts({ page: pageInfo.pageNumber })}
              onPrevPage={() => loadProducts({ page: Math.max(0, pageInfo.pageNumber - 1) })}
              onNextPage={() => loadProducts({ page: Math.min(pageInfo.totalPages - 1, pageInfo.pageNumber + 1) })}
              onLogout={handleLogout}
            />
          </>
        )}
      </section>

      {message && <p className="message-box">{message}</p>}
    </main>
  )
}

export default App
