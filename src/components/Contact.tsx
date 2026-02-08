import { Section } from './Section'

/**
 * 联系方式：邮箱、GitHub、社交媒体链接
 */
const links = [
  { label: '邮箱', href: 'mailto:hello@example.com', icon: '✉️' },
  { label: 'GitHub', href: 'https://github.com', icon: '⌘', external: true },
  { label: 'Twitter', href: 'https://twitter.com', icon: '𝕏', external: true },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'in', external: true },
]

export function Contact() {
  return (
    <Section id="contact" className="py-20 px-4 sm:px-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-10">
        <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
          联系方式
        </span>
      </h2>
      <div className="flex flex-wrap gap-4">
        {links.map((item) => (
          <a
            key={item.href}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 text-white/90 hover:bg-cyan-500/20 hover:text-white border border-white/10 hover:border-cyan-500/50 transition-all"
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </div>
    </Section>
  )
}
