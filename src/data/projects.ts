/**
 * 项目展示数据
 * 每个项目包含：名称、截图、简短描述、技术栈、链接
 */
export interface Project {
  id: string
  name: string
  image: string
  description: string
  techStack: string[]
  link: string
}

export const projects: Project[] = [
  {
    id: '1',
    name: '垂类作者运营',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
    description: '作者培养与成长、垂类showcase打造、S+级品牌活动',
    techStack: ['动画垂类', '虚拟偶像', ],
    link: 'https://github.com',
  },
  {
    id: '2',
    name: '平台能力建设',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop',
    description: '内容供给体系、创作者管理平台。',
    techStack: ['自动化内容引入工具', '0-1后台能力建设',],
    link: 'https://github.com',
  },
  {
    id: '3',
    name: '作者生态策略',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop',
    description: '聚焦生态治理领域，提升平台作者服务与体验',
    techStack: ['生态规则策略', '作者教育'],
    link: 'https://github.com',
  },
]
