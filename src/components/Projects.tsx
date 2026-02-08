import { projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { Section } from './Section'

/**
 * 项目展示区块：项目卡片列表
 */
export function Projects() {
  return (
    <Section id="projects" className="py-20 px-4 sm:px-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-10">
        <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
          项目展示
        </span>
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            animationDelay={index * 0.1}
          />
        ))}
      </div>
    </Section>
  )
}
