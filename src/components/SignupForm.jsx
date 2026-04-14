function SignupForm({ signupForm, signupLoading, onChange, onSubmit, onSwitchMode }) {
  return (
    <article className="panel panel-single">
      <div className="auth-switch">
        <button type="button" className="tab-button secondary-tab" onClick={() => onSwitchMode('login')}>
          로그인
        </button>
        <button type="button" className="tab-button active" disabled>
          회원가입
        </button>
      </div>

      <div className="panel-header">
        <h2>회원가입</h2>
        <span className="status">New User</span>
      </div>

      <form className="form" onSubmit={onSubmit}>
        <label>
          아이디
          <input
            name="username"
            value={signupForm.username}
            onChange={onChange}
            placeholder="new-user"
            required
          />
        </label>

        <label>
          이메일
          <input
            type="email"
            name="email"
            value={signupForm.email}
            onChange={onChange}
            placeholder="user@example.com"
            required
          />
        </label>

        <label>
          비밀번호
          <input
            type="password"
            name="password"
            value={signupForm.password}
            onChange={onChange}
            placeholder="비밀번호 입력"
            required
          />
        </label>

        <label>
          비밀번호 확인
          <input
            type="password"
            name="confirmPassword"
            value={signupForm.confirmPassword}
            onChange={onChange}
            placeholder="비밀번호 다시 입력"
            required
          />
        </label>

        <div className="button-row">
          <button type="submit" disabled={signupLoading}>
            {signupLoading ? '가입 중...' : '회원가입'}
          </button>
        </div>
      </form>
    </article>
  )
}

export default SignupForm
