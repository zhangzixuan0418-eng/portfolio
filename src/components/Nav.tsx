import { useState } from 'react'

/**
 * 顶部导航：锚点链接，移动端折叠菜单
 */
const navItems = [
  { label: '首页', href: '#hero' },
  { label: '关于我', href: '#about' },
  { label: '项目', href: '#projects' },
  { label: '联系', href: '#contact' },
]

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-bg/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        <a href="#hero" className="text-white font-semibold">
          作品集
        </a>
        {/* 桌面端导航 */}
        <ul className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-white/80 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        {/* 移动端菜单按钮 */}
        <button
          type="button"
          className="md:hidden p-2 text-white"
          onClick={() => setOpen((o) => !o)}
          aria-label="切换菜单"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      {/* 移动端下拉菜单 */}
      {open && (
        <ul className="md:hidden border-t border-white/5 py-4 px-4 flex flex-col gap-4 bg-dark-bg">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="block text-white/80 hover:text-white transition-colors"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
