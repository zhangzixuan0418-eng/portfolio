import { skills } from '../data/skills'
import { Section } from './Section'

/**
 * 关于我：详细介绍 + 技能列表
 */
export function About() {
  return (
    <Section id="about" className="py-20 px-4 sm:px-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-8">
        <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
          关于我
        </span>
      </h2>
      <p className="text-white/85 leading-relaxed mb-10 max-w-2xl">
        我是一名运营，做过创作者运营，也做过平台策略运营，正在尝试AI产品的运营工作。
      </p>
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">技能</h3>
        <ul className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <li
              key={skill}
              className="px-4 py-2 rounded-full bg-white/10 text-white/90 text-sm border border-white/10 hover:border-cyan-500/50 transition-colors"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
