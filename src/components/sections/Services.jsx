import { useRef } from 'react'
import SectionTag from '@/components/ui/SectionTag'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { offers, maintenance, etapes } from '@/data/services'

// Apparition liée au défilement : chaque bloc suit sa propre position à l'écran,
// pour que ceux du bas ne soient pas déjà révélés avant d'être visibles
const useScrollReveal = (from, delay = 0) => {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 95%', 'start 60%'],
  })
  const range = [delay, delay + 0.75]
  const offset = useTransform(scrollYProgress, range, [reduce ? 0 : from, 0])
  const opacity = useTransform(scrollYProgress, range, [0, 1])
  return { ref, offset, opacity }
}

const ServiceCard = ({ offer, index }) => {
  // Colonne de gauche depuis la gauche, colonne de droite depuis la droite, en léger décalé
  const isRight = index % 2 === 1
  const { ref, offset: x, opacity } = useScrollReveal(isRight ? 30 : -30, isRight ? 0.2 : 0)

  return (
    // Sous-grille : chaque rubrique (titre, tarifs, description, inclus, aussi)
    // occupe la même ligne que celle de la carte voisine, quel que soit le texte
    <motion.li
      ref={ref}
      style={{ x, opacity }}
      className="min-[910px]:row-span-5 min-[910px]:grid min-[910px]:grid-rows-subgrid min-[910px]:gap-y-0"
    >
      <article
        className="flex flex-col p-7 min-[910px]:row-span-5 min-[910px]:grid min-[910px]:grid-rows-subgrid min-[910px]:gap-y-0"
        style={{
          border: '1px solid var(--rule-soft)',
          background: 'var(--bg-card)',
        }}
      >
        <div className="flex items-baseline justify-between gap-4">
          <h3
            className="serif italic"
            style={{
              fontSize: '26px',
              color: 'var(--ink)',
              lineHeight: 1.25,
              letterSpacing: '-0.01em',
              fontWeight: 350,
            }}
          >
            {offer.lead}
          </h3>
          <div className="mono" style={{ color: 'var(--accent)' }}>
            {offer.label}
          </div>
        </div>

        <div>
          <dl className="mt-5 mb-5 flex flex-col gap-2">
            {offer.tiers.map((tier) => (
              <div
                key={tier.name}
                className="flex items-baseline justify-between gap-4"
                aria-hidden={tier.placeholder ? 'true' : undefined}
                style={tier.placeholder ? { visibility: 'hidden' } : undefined}
              >
                <dt className="mono-sm" style={{ color: 'var(--mute)' }}>{tier.name}</dt>
                <dd
                  className="serif text-right"
                  style={{
                    fontSize: '28px',
                    fontWeight: 300,
                    letterSpacing: '-0.02em',
                    color: 'var(--ink)',
                  }}
                >
                  {tier.price}
                </dd>
              </div>
            ))}
          </dl>

          {offer.note && (
            <p className="mono-sm -mt-2 mb-5" style={{ color: 'var(--faint)' }}>
              {offer.note}
            </p>
          )}
        </div>

        <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--mute)', textAlign: 'justify' }}>
          {offer.desc}
        </p>

        <div>
          <p className="mono-sm mt-6 mb-3" style={{ color: 'var(--mute)' }}>
            <span aria-hidden="true">⊹ </span>Inclus
          </p>
          <ul className="flex flex-wrap gap-1.5 mb-6">
            {offer.included.map((item) => (
              <li
                key={item}
                className="mono-sm px-3 py-1.5"
                style={{
                  background: 'rgba(71,179,177,0.10)',
                  color: 'var(--accent)',
                  border: '1px solid rgba(71,179,177,0.2)',
                }}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mono-sm mb-3" style={{ color: 'var(--mute)' }}>
            <span aria-hidden="true">⊹ </span>&amp; aussi
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {offer.also.map((item) => (
              <li
                key={item}
                className="mono-sm px-3 py-1.5"
                style={{
                  color: 'var(--mute)',
                  border: '1px solid var(--rule)',
                }}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </motion.li>
  )
}

// Frise des étapes : pastilles numérotées reliées par un trait, révélées une à une.
// De gauche à droite sur écran large, de haut en bas sur mobile.
const Frise = () => {
  const reduce = useReducedMotion()
  const step = reduce ? 0 : 0.25
  const duration = reduce ? 0 : 0.35
  return (
    <motion.ol
      aria-label="Les étapes d'un projet, dans l'ordre"
      className="mb-16 flex flex-col min-[910px]:grid min-[910px]:grid-cols-7"
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
    >
      {etapes.map((e, i) => (
        <li
          key={e}
          className="relative flex items-center gap-4 pb-8 last:pb-0 min-[910px]:flex-col min-[910px]:gap-3 min-[910px]:pb-0"
        >
          <motion.span
            aria-hidden="true"
            className="mono flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
            style={{ border: '1px solid var(--accent)', color: 'var(--accent)', background: 'var(--bg-card)' }}
            variants={{
              hidden: { opacity: 0, scale: 0.6 },
              show: { opacity: 1, scale: 1, transition: { delay: i * step, duration } },
            }}
          >
            {i + 1}
          </motion.span>
          <motion.span
            className="mono-sm min-[910px]:px-1 min-[910px]:text-center"
            style={{ color: 'var(--ink)' }}
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { delay: i * step, duration } },
            }}
          >
            {e}
          </motion.span>

          {/* Trait vers l'étape suivante */}
          {i < etapes.length - 1 && (
            <motion.span
              aria-hidden="true"
              className="absolute top-9 bottom-1 left-2 flex w-4 flex-col items-center min-[910px]:top-2 min-[910px]:right-[calc(-50%+1.25rem)] min-[910px]:bottom-auto min-[910px]:left-[calc(50%+1.25rem)] min-[910px]:h-4 min-[910px]:w-auto min-[910px]:flex-row"
              style={{ color: 'var(--accent)' }}
              variants={{
                hidden: { opacity: 0 },
                show: { opacity: 1, transition: { delay: (i + 0.5) * step, duration } },
              }}
            >
              <span className="w-px flex-1 bg-current opacity-50 min-[910px]:h-px min-[910px]:w-auto" />
            </motion.span>
          )}
        </li>
      ))}
    </motion.ol>
  )
}

// Bandeau maintenance, sous les quatre formules, sur toute la largeur
const Maintenance = () => {
  const { ref, offset: y, opacity } = useScrollReveal(30)

  return (
    <motion.aside
      ref={ref}
      aria-labelledby="maintenance-titre"
      className="mt-6 flex flex-col gap-5 p-7 min-[910px]:flex-row min-[910px]:items-center min-[910px]:gap-12 min-[1150px]:gap-28 min-[1280px]:gap-36"
      style={{ y, opacity, border: '1px solid var(--rule-soft)', background: 'var(--bg-card)' }}
    >
      <div className="shrink-0">
        <h3
          id="maintenance-titre"
          className="serif italic"
          style={{ fontSize: '26px', color: 'var(--ink)', lineHeight: 1.25, fontWeight: 350 }}
        >
          {maintenance.title}
        </h3>
        <p
          className="serif mt-2"
          style={{ fontSize: '28px', lineHeight: 1.1, fontWeight: 300, letterSpacing: '-0.02em', color: 'var(--ink)' }}
        >
          {maintenance.price}
        </p>
      </div>
      <ul className="grid flex-1 grid-cols-1 gap-x-4 gap-y-2 min-[910px]:grid-cols-[auto_auto] min-[1280px]:grid-cols-[auto_auto_auto]">
        {maintenance.items.map((item) => (
          <li key={item} style={{ fontSize: '15px', lineHeight: 1.6, color: 'var(--mute)' }}>
            <span aria-hidden="true" style={{ color: 'var(--accent)' }}>⊹ </span>
            {item}
          </li>
        ))}
      </ul>
    </motion.aside>
  )
}

export const Services = () => {
  return (
    <section
      id="prestations"
      aria-label="Prestations"
      className="relative mx-auto px-6 md:px-16"
      style={{ paddingTop: 'clamp(88px, 11vh, 144px)', paddingBottom: 'clamp(88px, 11vh, 144px)', maxWidth: '1600px' }}
    >
      <SectionTag
        num=""
        eyebrow="Prestations"
        title={
          <>
             A chaque besoin,
            <br />
            <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>
              sa formule
            </span>
          </>
        }
        lead="Deux axes : renforcer vos équipes tech, ou construire votre présence en ligne."
      />

      <Frise />

      <ul className="grid grid-cols-1 min-[910px]:grid-cols-2 gap-6">
        {offers.map((o, i) => (
          <ServiceCard
            key={o.label}
            offer={o}
            index={i}
          />
        ))}
      </ul>

      <Maintenance />
    </section>
  )
}
