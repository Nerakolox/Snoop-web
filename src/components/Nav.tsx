import { useEffect, useRef, useState } from 'react'
import { Moon, Sun } from '@phosphor-icons/react'

type Theme = 'light' | 'dark'

function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function Nav() {
  const ref = useRef<HTMLElement>(null)
  const [theme, setTheme] = useState<Theme>(currentTheme)

  useEffect(() => {
    // 用哨兵 + IntersectionObserver 切换滚动态，避免监听 scroll 事件
    const sentinel = document.getElementById('nav-sentinel')
    if (!sentinel || !ref.current) return
    const nav = ref.current
    const io = new IntersectionObserver(([entry]) => {
      nav.classList.toggle('is-scrolled', !entry.isIntersecting)
    })
    io.observe(sentinel)
    return () => io.disconnect()
  }, [])

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('snoop-theme', next)
    } catch {
      // 隐私模式下写不进去就算了
    }
    setTheme(next)
  }

  return (
    <header className="nav" ref={ref}>
      <div className="container nav-inner">
        <a className="nav-brand" href="#top">
          <img src="/icon.svg" alt="" />
          Snoop
        </a>
        <div className="nav-actions">
          <nav className="nav-links">
            <a href="#showcase">界面</a>
            <a href="#features">功能</a>
            <a href="#privacy">隐私</a>
            <a href="#faq">常见问题</a>
          </nav>
          <button
            className="nav-theme"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
            title={theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
          >
            {theme === 'dark' ? <Sun size={18} weight="duotone" /> : <Moon size={18} weight="duotone" />}
          </button>
        </div>
      </div>
    </header>
  )
}
