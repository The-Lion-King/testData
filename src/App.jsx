import { useState } from 'react'
import data1 from './assets/image/data1.jpg'
import data2 from './assets/image/data2.jpg'
import data3 from './assets/image/data3.jpg'
import './App.css'

function App() {
  const [formData, setFormData] = useState({ account: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState({ account: '', password: '' })
  const [authError, setAuthError] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [slideIndex, setSlideIndex] = useState(0)

  const slides = [
    { src: data1, title: '数据看板 01' },
    { src: data2, title: '数据看板 02' },
    { src: data3, title: '数据看板 03' },
  ]

  const validate = () => {
    const nextErrors = { account: '', password: '' }
    const accountValue = formData.account.trim()

    if (!accountValue) {
      nextErrors.account = '请输入账号'
    }

    if (!formData.password) {
      nextErrors.password = '请输入密码'
    } else if (formData.password.length < 6) {
      nextErrors.password = '密码至少 6 位'
    }

    setErrors(nextErrors)
    return !nextErrors.account && !nextErrors.password
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    setAuthError('')

    setErrors((prev) => ({
      ...prev,
      [name]: '',
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 900))

    if (formData.account !== 'admin' || formData.password !== '123456') {
      setAuthError('账号或密码错误')
      setIsSubmitting(false)
      return
    }

    setAuthError('')
    setIsLoggedIn(true)
    setIsSubmitting(false)
  }

  const goPrev = () => {
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goNext = () => {
    setSlideIndex((prev) => (prev + 1) % slides.length)
  }

  if (isLoggedIn) {
    return (
      <main className="detail-page">
        <section
          className="carousel"
          role="region"
          aria-label="详情轮播图"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'ArrowUp') {
              event.preventDefault()
              goPrev()
            }
            if (event.key === 'ArrowDown') {
              event.preventDefault()
              goNext()
            }
          }}
          onWheel={(event) => {
            if (event.deltaY > 0) goNext()
            if (event.deltaY < 0) goPrev()
          }}
        >
          <div
            className="carousel-track"
            style={{ transform: `translateY(-${slideIndex * 100}%)` }}
          >
            {slides.map((slide) => (
              <article className="carousel-slide" key={slide.src}>
                <img src={slide.src} alt={slide.title} />
              </article>
            ))}
          </div>

          <div className="carousel-controls" aria-hidden="true">
            <button className="nav-btn" type="button" onClick={goPrev}>
              上一张
            </button>
            <button className="nav-btn" type="button" onClick={goNext}>
              下一张
            </button>
          </div>

          <div className="carousel-dots">
            {slides.map((slide, index) => (
              <button
                key={slide.src}
                className={`dot${slideIndex === index ? ' active' : ''}`}
                type="button"
                onClick={() => setSlideIndex(index)}
                aria-label={`切换到第 ${index + 1} 张`}
                aria-current={slideIndex === index}
              />
            ))}
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="login-page">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <section className="login-shell" aria-labelledby="login-title">
        <aside className="brand-panel">
          <p className="brand-chip">Secure Access</p>
          <h1 id="login-title">欢迎回来</h1>
          <p className="brand-copy">
            登录你的控制台
          </p>
        </aside>

        <div className="form-panel">
          <h2>账号登录</h2>
          <p className="form-subtitle">请使用账号密码登录</p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="account">账号</label>
              <input
                id="account"
                name="account"
                type="text"
                autoComplete="username"
                placeholder="请输入账号"
                value={formData.account}
                onChange={handleChange}
                aria-invalid={Boolean(errors.account)}
                aria-describedby={errors.account ? 'account-error' : undefined}
                required
              />
              {errors.account && (
                <p className="field-error" id="account-error" role="alert">
                  {errors.account}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="password">密码</label>
              <div className="password-wrap">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="请输入密码"
                  value={formData.password}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? 'password-error' : undefined}
                  required
                />
                <button
                  type="button"
                  className="ghost-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? '隐藏密码' : '显示密码'}
                >
                  {showPassword ? '隐藏' : '显示'}
                </button>
              </div>
              {errors.password && (
                <p className="field-error" id="password-error" role="alert">
                  {errors.password}
                </p>
              )}
            </div>

            {authError && (
              <p className="field-error" role="alert">
                {authError}
              </p>
            )}

            <button className="submit-btn" type="submit" disabled={isSubmitting}>
              {isSubmitting ? '登录中...' : '登录'}
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}

export default App
