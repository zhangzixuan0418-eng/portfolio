import type { Project } from '../data/projects'

interface ProjectCardProps {
  project: Project
  /** 用于滚动动画的延迟（秒） */
  animationDelay?: number
}

/**
 * 可复用的项目卡片：名称、截图、描述、技术栈、链接
 * 图片使用懒加载
 */
export function ProjectCard({ project, animationDelay = 0 }: ProjectCardProps) {
  return (
    <article
      className="rounded-xl overflow-hidden bg-dark-surface border border-white/10 hover:border-cyan-500/30 transition-colors duration-300 group"
      style={{
        animation: 'fadeInUp 0.6s ease-out forwards',
        animationDelay: `${animationDelay}s`,
        opacity: 0,
      }}
    >
      <a href={project.link} target="_blank" rel="noopener noreferrer" className="block">
        <div className="aspect-video overflow-hidden">
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>
        <div className="p-5">
          <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
            {project.name}
          </h3>
          <p className="text-white/75 text-sm mb-4 line-clamp-2">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-xs px-2 py-1 rounded bg-white/10 text-white/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </a>
    </article>
  )
}
