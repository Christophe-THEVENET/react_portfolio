import { motion } from 'motion/react'
import { useMagnetic } from '@/hooks/useMagnetic'

/**
 * Bouton réseau social, inspiré des CTA du hero : léger effet magnétique
 * (le bouton suit le curseur) + passage de la bordure et de l'icône en accent
 * au survol et au focus clavier. Pas de rebond.
 */
export default function SocialLink({ social, index }) {
  const Icon = social.icon
  const magneticRef = useMagnetic(0.3)

  return (
    <motion.li
      className="flex-1 basis-0 sm:flex-none"
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.08, ease: 'easeOut' }}
    >
      {/* Sur mobile : largeur fluide, les boutons remplissent la ligne à parts égales */}
      <a
        ref={magneticRef}
        href={social.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={social.name}
        className="group/social border-rule hover:border-accent focus-visible:border-accent flex h-11 w-full items-center justify-center border transition-colors duration-200 sm:h-10 sm:w-22"
      >
        <Icon className="text-ink-2/72 group-hover/social:text-accent group-focus-visible/social:text-accent h-6 w-6 transition-colors duration-300" />
      </a>
    </motion.li>
  )
}
