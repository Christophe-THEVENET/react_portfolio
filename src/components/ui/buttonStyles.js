import { cva } from 'class-variance-authority'

// Boutons et liens-boutons du site : un ton (couleurs) et une taille
export const buttonStyles = cva(
  'cursor-pointer transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      tone: {
        primary: 'bg-accent text-page hover:bg-ink focus-visible:bg-ink',
        outline:
          'border border-rule text-ink hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent',
        quiet:
          'border border-rule text-ink-2 hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent',
      },
      size: {
        hero: 'mono inline-block px-6 py-3.5',
        submit: 'mono px-7 py-4',
        md: 'mono inline-flex items-center gap-2 px-5 py-2.5',
        sm: 'mono-sm inline-flex items-center gap-1.5 px-2.5 py-1.5',
        dialog: 'mono-sm px-5 py-2',
        note: 'mono-sm px-4 py-2',
      },
    },
  },
)
