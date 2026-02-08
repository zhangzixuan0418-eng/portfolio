import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'

/**
 * 个人作品集根组件
 * 结构：导航 + 首页 + 关于我 + 项目展示 + 联系方式
 */
function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-white">
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <footer className="py-8 px-4 text-center text-white/50 text-sm border-t border-white/5">
        © {new Date().getFullYear()} 个人作品集
      </footer>
    </div>
  )
}

export default App
