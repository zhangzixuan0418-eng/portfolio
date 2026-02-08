import { useInView } from '../hooks/useInView'

interface SectionProps {
  id: string
  children: React.ReactNode
  className?: string
}

/**
 * 可复用的区块容器：进入视口时触发淡入上移动画
 */
export function Section({ id, children, className = '' }: SectionProps) {
  const { ref, inView } = useInView()

  return (
    <section
      id={id}
      ref={ref}
      className={`scroll-mt-20 transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </section>
  )
}
