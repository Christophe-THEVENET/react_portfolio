import { useEffect, useRef } from 'react'
import { CircleCheck } from 'lucide-react'
import { buttonStyles } from '@/components/ui/buttonStyles'

// Confirmation d'envoi, posée sur toute la carte du formulaire. Elle reste jusqu'à ce que le visiteur la quitte, et se
// place sous ses yeux : après les images de Google, la page a pu bouger et son regard n'est plus sur le bouton.
export default function FormSent({ onRestart }) {
  const ref = useRef(null)

  useEffect(() => {
    ref.current.focus({ preventScroll: true })
    ref.current.scrollIntoView({ block: 'center' })
  }, [])

  return (
    <div className="border-rule-soft bg-card absolute inset-0 flex flex-col items-center justify-center gap-8 border p-8 text-center">
      <div
        ref={ref}
        role="status"
        tabIndex={-1}
        className="flex flex-col items-center gap-4 outline-none"
      >
        <CircleCheck className="text-accent h-14 w-14" aria-hidden="true" />
        <p className="serif text-price text-ink">Message envoyé</p>
        <p className="text-ink-2 text-base">
          Merci, je l&apos;ai bien reçu. Je vous réponds sous 24&nbsp;h ouvrées.
        </p>
      </div>
      <button
        type="button"
        onClick={onRestart}
        className={buttonStyles({ tone: 'outline', size: 'md' })}
      >
        Écrire un autre message
      </button>
    </div>
  )
}
