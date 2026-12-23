import { useRef } from 'react'
import Reveal from '@/components/animations/Reveal'
import IconHeading from '@/components/ui/IconHeading'
import Section from '@/components/ui/Section'
import SectionTag from '@/components/ui/SectionTag'
import { ExternalLink, Share2, GraduationCap } from 'lucide-react'
import { motion, useScroll, useTransform } from 'motion/react'
import { SOCIAL_LINKS } from '@/utils/constants'
import SocialLink from '@/components/ui/SocialLink'
import { diplomes } from '@/data/diplomes'

function DiplomeItem({ d, i, scrollYProgress }) {
  const total = diplomes.length
  const start = (i / total) * 0.5
  const end = Math.min(start + 0.45, 1)
  const x = useTransform(scrollYProgress, [start, end], [35, 0])
  const opacity = useTransform(scrollYProgress, [start, end], [0, 1])

  return (
    <motion.li style={{ x, opacity }}>
      {i > 0 && <div className="bg-rule mx-3 my-1 h-px" />}
      <div className="grid-cols-degree grid items-center gap-4 px-3 py-4">
        <div className="bg-accent/6 flex flex-col items-center gap-1 rounded-lg py-1 font-mono tabular-nums">
          <time
            dateTime={d.year}
            className="text-code text-accent tracking-wider"
          >
            {d.year}
          </time>
        </div>
        <div>
          <h4 className="serif text-item text-ink">{d.t}</h4>
          <p className="mono-sm text-mute mt-1">{d.sub}</p>
        </div>
        <motion.a
          href={d.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group/tooltip text-faint relative flex h-5 w-5 items-center justify-center"
          whileHover={{ scale: 1.3 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        >
          <ExternalLink className="h-full w-full" />
          <span className="mono-sm border-accent bg-page/88 text-accent pointer-events-none absolute -top-9 right-0 border px-2.5 py-1.5 whitespace-nowrap opacity-0 backdrop-blur-md transition-all duration-200 group-hover/tooltip:opacity-100 group-focus-visible/tooltip:opacity-100">
            {d.label}
            {/* Pointe de la bulle */}
            <span className="border-t-accent absolute right-2 -bottom-1.25 h-0 w-0 border-x-5 border-t-5 border-x-transparent" />
          </span>
        </motion.a>
      </div>
    </motion.li>
  )
}

export const About = () => {
  const diplomesRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: diplomesRef,
    offset: ['start 82%', 'start 48%'],
  })

  return (
    <Section id="a-propos" label="À propos">
      <SectionTag
        eyebrow="À propos"
        title="Je construis,"
        accent="vous grandissez"
        lead="Mon parcours, ma méthode, en quelques lignes."
      />

      <div className="lg:grid-cols-about grid grid-cols-1 gap-12 lg:gap-24">
        <div>
          <Reveal>
            <p className="max-w-text text-prose-lg text-ink-2 text-justify">
              Issu d'une famille d'artisans, je suis devenu développeur il y a
              six ans après avoir suivi le web depuis ses débuts. Je travaille
              aujourd'hui en freelance autour de deux axes complémentaires.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <p className="max-w-text text-prose text-mute mt-5 text-justify">
              D'un côté, des{' '}
              <strong className="text-ink">missions techniques</strong> en{' '}
              <span className="text-accent">Symfony</span> et{' '}
              <span className="text-accent">React</span> pour renforcer des
              équipes ou lancer des projets. Architecture d'API, refactoring,
              debug complexe, mise en production. De l'autre, des{' '}
              <strong className="text-ink">sites vitrines et e-commerce</strong>{' '}
              sur mesure, en Symfony, pour les TPE, commerçants et associations.
              Design moderne, référencement local, formation au back-office
              incluse.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <p className="max-w-text text-prose text-mute mt-5 text-justify">
              Dans les deux cas, la même approche héritée : fabrication
              minutieuse, solutions durables, attention aux détails. Assisté par
              l'IA pour gagner en vélocité sans rogner sur la qualité.
            </p>
          </Reveal>
        </div>

        {/* Diplômes */}
        <aside ref={diplomesRef} aria-labelledby="a-propos-formations">
          <Reveal>
            <IconHeading
              id="a-propos-formations"
              icon={GraduationCap}
              className="mb-7"
            >
              Formations
            </IconHeading>
          </Reveal>
          <ol className="flex flex-col">
            {diplomes.map((d, i) => (
              <DiplomeItem
                key={d.year}
                d={d}
                i={i}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </ol>
        </aside>
      </div>

      {/* Pull-quote + Réseaux */}
      <div className="mt-20 flex flex-col items-stretch justify-between gap-8 lg:flex-row lg:items-end">
        <Reveal delay={400}>
          <figure className="border-accent border-l pl-8">
            <blockquote>
              <p className="serif text-quote text-ink italic">
                Je fabrique un site internet comme on fabrique un meuble.
              </p>
            </blockquote>
            <figcaption className="mono-sm text-mute mt-4">
              — Philosophie
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={500} className="w-full lg:w-auto">
          <div className="flex flex-col gap-4">
            <IconHeading
              id="a-propos-reseaux"
              icon={Share2}
              small
              className="justify-end"
            >
              Réseaux
            </IconHeading>
            <ul
              aria-labelledby="a-propos-reseaux"
              className="flex flex-wrap items-end justify-end gap-3"
            >
              {SOCIAL_LINKS.map((social, index) => (
                <SocialLink key={social.name} social={social} index={index} />
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
