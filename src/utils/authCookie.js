const TOKEN_COOKIE_NAME = 'accessToken'
const AUTH_STATE_COOKIE_NAME = 'isAuthenticated'
const ONE_DAY_IN_SECONDS = 60 * 60 * 24

function getCookieValue(name) {
  const cookie = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${name}=`))

  return cookie ? decodeURIComponent(cookie.split('=').slice(1).join('=')) : ''
}

function buildCookie(name, value, maxAge) {
  const secure = window.location.protocol === 'https:' ? '; secure' : ''
  return `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; samesite=lax${secure}`
}

export function setAuthToken(token) {
  document.cookie = buildCookie(TOKEN_COOKIE_NAME, token, ONE_DAY_IN_SECONDS)
}

export function getAuthToken() {
  return getCookieValue(TOKEN_COOKIE_NAME)
}

export function clearAuthToken() {
  document.cookie = buildCookie(TOKEN_COOKIE_NAME, '', 0)
}

export function setAuthState(value) {
  document.cookie = buildCookie(AUTH_STATE_COOKIE_NAME, value ? 'true' : 'false', ONE_DAY_IN_SECONDS)
}

export function getAuthState() {
  return getCookieValue(AUTH_STATE_COOKIE_NAME) === 'true'
}

export function clearAuthState() {
  document.cookie = buildCookie(AUTH_STATE_COOKIE_NAME, '', 0)
}
