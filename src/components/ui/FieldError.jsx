import { cva } from 'class-variance-authority'

const errorStyles = cva('mono-sm mt-1.5 min-h-4.5 text-danger/80', {
  variants: { shown: { true: 'visible', false: 'invisible' } },
})

// Message d'erreur sous un champ : sa place est gardée quand il est vide, rien ne bouge à son apparition
export default function FieldError({ id, children }) {
  return (
    <div
      id={id}
      role="alert"
      className={errorStyles({ shown: Boolean(children) })}
    >
      {children || '\u00A0'}
    </div>
  )
}
