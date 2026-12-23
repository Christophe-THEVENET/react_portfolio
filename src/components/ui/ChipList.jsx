import { cva } from 'class-variance-authority'

const listStyles = cva('flex flex-wrap', {
  variants: {
    size: { xs: 'gap-1', sm: 'gap-1.5', md: 'gap-1.5', lg: 'gap-2' },
  },
})

const chipStyles = cva('mono-sm', {
  variants: {
    tone: {
      accent: 'border border-accent/20 bg-accent/10 text-accent',
      outline: 'border border-rule text-mute',
      deep: 'bg-accent-deep/12 text-accent-deep',
    },
    size: {
      xs: 'px-1.5 py-0.5 text-micro',
      sm: 'px-2.5 py-1',
      md: 'px-3 py-1.5',
      lg: 'px-3 py-1.5',
    },
  },
})

// Liste d'étiquettes (technologies, prestations incluses). className : placement seul.
export default function ChipList({
  items,
  tone,
  size = 'md',
  label,
  className,
}) {
  return (
    <ul aria-label={label} className={listStyles({ size, className })}>
      {items.map((item) => (
        <li key={item} className={chipStyles({ tone, size })}>
          {item}
        </li>
      ))}
    </ul>
  )
}
