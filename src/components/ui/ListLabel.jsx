import { cva } from 'class-variance-authority'

const labelStyles = cva('mono-sm text-mute')

// Petit intitulé étoilé au-dessus d'une liste d'étiquettes. className : placement seul.
export default function ListLabel({ className, children }) {
  return (
    <p className={labelStyles({ className })}>
      <span aria-hidden="true">⊹ </span>
      {children}
    </p>
  )
}
