import { cva } from 'class-variance-authority'

const headingStyles = cva('mono flex items-center gap-2 text-mute')
const iconStyles = cva('', {
  variants: { small: { true: 'h-2.5 w-2.5', false: 'h-3.5 w-3.5' } },
})

// Titre de bloc précédé d'une icône (formations, réseaux, coordonnées…). className : placement seul.
export default function IconHeading({
  id,
  icon: Icon,
  small = false,
  className,
  children,
}) {
  return (
    <h3 id={id} className={headingStyles({ className })}>
      <Icon className={iconStyles({ small })} aria-hidden="true" />
      {children}
    </h3>
  )
}
