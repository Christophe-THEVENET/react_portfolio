import { cva } from 'class-variance-authority'

// Champ de saisie : l'erreur se lit sur aria-invalid, le focus passe devant elle
export const fieldStyles = cva(
  'w-full border border-transparent bg-black/30 px-4 font-mono text-code text-ink transition-colors duration-150 ease-soft focus:border-accent focus:outline-none aria-invalid:border-danger/55 aria-invalid:focus:border-accent',
  {
    variants: {
      multiline: {
        true: 'min-h-35 resize-none py-3.5 leading-field',
        false: 'py-3',
      },
    },
    defaultVariants: { multiline: false },
  },
)
