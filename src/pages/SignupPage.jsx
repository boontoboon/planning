import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { signup, getAuthErrorMessage } from '../firebase/auth'
import './AuthPage.css'

export default function SignupPage() {
  const { user } = useAuth()
  const [displayName, setDisplayName] = useState('')
  const [email,       setEmail]       = useState('')
  const [password,    setPassword]    = useState('')
  const [confirm,     setConfirm]     = useState('')
  const [error,       setError]       = useState('')
  const [loading,     setLoading]     = useState(false)

  if (user) return <Navigate to="/" replace />

  async function handleSubmit(e) {
    e.preventDefault()
    if (!displayName || !email || !password || !confirm) {
      setError('모든 항목을 입력해주세요.'); return
    }
    if (password !== confirm) {
      setError('비밀번호가 일치하지 않습니다.'); return
    }
    if (password.length < 6) {
      setError('비밀번호는 6자 이상이어야 합니다.'); return
    }
    setError('')
    setLoading(true)
    try {
      await signup(email, password, displayName)
    } catch (err) {
      setError(getAuthErrorMessage(err.code))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo-wrap">
          <span className="auth-logo">CRAFTDEX</span>
          <span className="auth-logo-sub">조합법 사전</span>
        </div>

        <h1 className="auth-title">회원가입</h1>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label className="auth-label">닉네임</label>
            <input
              className="auth-input"
              type="text"
              placeholder="사용할 닉네임"
              value={displayName}
              onChange={e => setDisplayName(e.target.value)}
              autoComplete="nickname"
            />
          </div>

          <div className="auth-field">
            <label className="auth-label">이메일</label>
            <input
              className="auth-input"
              type="email"
              placeholder="example@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="auth-field">
            <label className="auth-label">비밀번호</label>
            <input
              className="auth-input"
              type="password"
              placeholder="6자 이상"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete="new-password"
            />
          </div>

          <div className="auth-field">
            <label className="auth-label">비밀번호 확인</label>
            <input
              className={`auth-input ${confirm && confirm !== password ? 'auth-input--error' : ''}`}
              type="password"
              placeholder="비밀번호 재입력"
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
              autoComplete="new-password"
            />
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button className="auth-btn" type="submit" disabled={loading}>
            {loading ? '가입 중...' : '회원가입'}
          </button>
        </form>

        <p className="auth-switch">
          이미 계정이 있으신가요?{' '}
          <Link className="auth-switch-btn" to="/login">로그인</Link>
        </p>
      </div>
    </div>
  )
}
