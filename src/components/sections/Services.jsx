import { useRef } from 'react'
import ChipList from '@/components/ui/ChipList'
import ListLabel from '@/components/ui/ListLabel'
import Section from '@/components/ui/Section'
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
  const {
    ref,
    offset: x,
    opacity,
  } = useScrollReveal(isRight ? 30 : -30, isRight ? 0.2 : 0)

  return (
    // Sous-grille : chaque rubrique (titre, tarifs, description, inclus, aussi)
    // occupe la même ligne que celle de la carte voisine, quel que soit le texte
    <motion.li
      ref={ref}
      style={{ x, opacity }}
      className="duo:row-span-5 duo:grid duo:grid-rows-subgrid duo:gap-y-0"
    >
      <article className="border-rule-soft bg-card duo:row-span-5 duo:grid duo:grid-rows-subgrid duo:gap-y-0 flex flex-col border p-7">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="serif text-card-title text-ink italic">
            {offer.lead}
          </h3>
          <div className="mono text-accent">{offer.label}</div>
        </div>

        <div>
          <dl className="mt-5 mb-5 flex flex-col gap-2">
            {offer.tiers.map((tier) => (
              <div
                key={tier.name}
                className={`flex items-baseline justify-between gap-4 ${tier.placeholder ? 'invisible' : ''}`}
                aria-hidden={tier.placeholder ? 'true' : undefined}
              >
                <dt className="mono-sm text-mute">{tier.name}</dt>
                <dd className="serif text-price text-ink text-right">
                  {tier.price}
                </dd>
              </div>
            ))}
          </dl>

          {offer.note && (
            <p className="mono-sm text-faint -mt-2 mb-5">{offer.note}</p>
          )}
        </div>

        <p className="text-desc text-mute text-justify">{offer.desc}</p>

        <div>
          <ListLabel className="mt-6 mb-3">Inclus</ListLabel>
          <ChipList items={offer.included} tone="accent" className="mb-6" />
        </div>

        <div>
          <ListLabel className="mb-3">&amp; aussi</ListLabel>
          <ChipList items={offer.also} tone="outline" />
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
      className="duo:grid duo:grid-cols-7 mb-16 flex flex-col"
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
    >
      {etapes.map((e, i) => (
        <li
          key={e}
          className="duo:flex-col duo:gap-3 duo:pb-0 relative flex items-center gap-4 pb-8 last:pb-0"
        >
          <motion.span
            aria-hidden="true"
            className="mono border-accent bg-card text-accent flex h-8 w-8 shrink-0 items-center justify-center rounded-full border"
            variants={{
              hidden: { opacity: 0, scale: 0.6 },
              show: {
                opacity: 1,
                scale: 1,
                transition: { delay: i * step, duration },
              },
            }}
          >
            {i + 1}
          </motion.span>
          <motion.span
            className="mono-sm text-ink duo:px-1 duo:text-center"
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
              className="text-accent duo:top-2 duo:-right-1/2 duo:bottom-auto duo:left-1/2 duo:mx-5 duo:h-4 duo:w-auto duo:flex-row absolute top-9 bottom-1 left-2 flex w-4 flex-col items-center"
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { delay: (i + 0.5) * step, duration },
                },
              }}
            >
              <span className="duo:h-px duo:w-auto w-px flex-1 bg-current opacity-50" />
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
      className="border-rule-soft bg-card duo:flex-row duo:items-center duo:gap-12 trio:gap-28 mt-6 flex flex-col gap-5 border p-7 xl:gap-36"
      style={{ y, opacity }}
    >
      <div className="shrink-0">
        <h3
          id="maintenance-titre"
          className="serif text-card-title text-ink italic"
        >
          {maintenance.title}
        </h3>
        <p className="serif text-price leading-heading text-ink mt-2">
          {maintenance.price}
        </p>
      </div>
      <ul className="duo:grid-cols-fit-2 xl:grid-cols-fit-3 grid flex-1 grid-cols-1 gap-x-4 gap-y-2">
        {maintenance.items.map((item) => (
          <li key={item} className="text-desc leading-list text-mute">
            <span aria-hidden="true" className="text-accent">
              ⊹{' '}
            </span>
            {item}
          </li>
        ))}
      </ul>
    </motion.aside>
  )
}

export const Services = () => {
  return (
    <Section id="prestations" label="Prestations">
      <SectionTag
        eyebrow="Prestations"
        title="A chaque besoin,"
        accent="sa formule"
        lead="Deux axes : renforcer vos équipes tech, ou construire votre présence en ligne."
      />

      <Frise />

      <ul className="duo:grid-cols-2 grid grid-cols-1 gap-6">
        {offers.map((o, i) => (
          <ServiceCard key={o.label} offer={o} index={i} />
        ))}
      </ul>

      <Maintenance />
    </Section>
  )
}
