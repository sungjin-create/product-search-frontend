function LoginForm({ credentials, loginLoading, onChange, onSubmit, onSwitchMode }) {
  return (
    <article className="panel panel-single">
      <div className="auth-switch">
        <button type="button" className="tab-button active" disabled>
          로그인
        </button>
        <button type="button" className="tab-button secondary-tab" onClick={() => onSwitchMode('signup')}>
          회원가입
        </button>
      </div>

      <div className="panel-header">
        <h2>로그인</h2>
        <span className="status">JWT</span>
      </div>

      <form className="form" onSubmit={onSubmit}>
        <label>
          아이디
          <input
            name="username"
            value={credentials.username}
            onChange={onChange}
            placeholder="admin"
            required
          />
        </label>

        <label>
          비밀번호
          <input
            type="password"
            name="password"
            value={credentials.password}
            onChange={onChange}
            placeholder="password"
            required
          />
        </label>

        <div className="button-row">
          <button type="submit" disabled={loginLoading}>
            {loginLoading ? '로그인 중...' : '로그인'}
          </button>
        </div>
      </form>
    </article>
  )
}

export default LoginForm
