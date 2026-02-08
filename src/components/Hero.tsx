/**
 * 首页 Hero：大标题 + 简介 + 头像
 *
 * 后续修改文案：只改下面常量即可，保存后页面会自动刷新。
 * 修改头像：替换 public/avatar.png 为你的图片（建议正方形，如 400×400），或改 HERO_AVATAR 为图片地址。
 */
const HERO_NAME = '张子璇'
const HERO_GREETING = '你好，我是'
const HERO_DESCRIPTION = '从事互联网运营工作，目前正在学习AI相关知识。'
const HERO_AVATAR = '/avatar.png'

export function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-12 px-4 sm:px-6 pt-20 pb-16 max-w-4xl mx-auto"
    >
      <div className="flex-1 text-center md:text-left animate-fade-in-up">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
          {HERO_GREETING}
          <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
            {HERO_NAME}
          </span>
        </h1>
        <p className="mt-6 text-lg text-white/80 max-w-xl">
          {HERO_DESCRIPTION}
        </p>
      </div>
      <div className="flex-shrink-0 animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <img
          src={HERO_AVATAR}
          alt="头像"
          className="w-48 h-48 sm:w-56 sm:h-56 rounded-full object-cover ring-4 ring-white/10 shadow-xl"
          loading="eager"
        />
      </div>
    </section>
  )
}
