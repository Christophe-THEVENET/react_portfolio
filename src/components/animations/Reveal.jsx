import { cva } from 'class-variance-authority'
import { useInView } from '@/hooks/useInView'

const revealStyles = cva('', {
  variants: {
    mode: { reveal: 'reveal', fade: 'reveal-fade', line: 'reveal-line' },
  },
})

export default function Reveal({
  children,
  delay = 0,
  mode = 'reveal',
  as: Tag = 'div',
  className,
  ...rest
}) {
  const [ref, inView] = useInView()

  return (
    <Tag
      ref={ref}
      data-state={inView ? 'in' : 'out'}
      className={revealStyles({ mode, className })}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
