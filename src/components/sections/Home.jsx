import { useRef, useEffect, useCallback } from 'react'
import Reveal from '@/components/animations/Reveal'
import TextReveal from '@/components/animations/TextReveal'
import AnimatedNumber from '@/components/animations/AnimatedNumber'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { TeaserVideo } from '@/components/ui/TeaserVideo'
import { useMagnetic } from '@/hooks/useMagnetic'
import { motion } from 'motion/react'
import { HERO_STATS, PERSONAL_INFO } from '@/utils/constants'

export const Home = () => {
  const ctaPrimaryRef = useMagnetic(0.18)
  const ctaSecondaryRef = useMagnetic(0.18)
  const turbulenceRef = useRef(null)
  const displacementRef = useRef(null)

  const animateLiquid = useCallback(() => {
    const startDelay = 700
    const duration = 1900
    const startFreq = 0.02
    const startScale = 120

    const timeout = setTimeout(() => {
      const start = performance.now()
      const step = (now) => {
        const elapsed = now - start
        const progress = Math.min(elapsed / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 4)

        const freq = startFreq * (1 - eased)
        const scale = startScale * (1 - eased)

        if (turbulenceRef.current) {
          turbulenceRef.current.setAttribute(
            'baseFrequency',
            `${freq} ${freq * 1.4}`,
          )
        }
        if (displacementRef.current) {
          displacementRef.current.setAttribute('scale', scale)
        }

        if (progress < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }, startDelay)

    return () => clearTimeout(timeout)
  }, [])

  useEffect(() => {
    return animateLiquid()
  }, [animateLiquid])

  return (
    <section
      id="home"
      aria-label="Accueil"
      className="mb-hero-after max-w-page pt-hero-top pb-hero-bottom relative mx-auto flex min-h-screen flex-col px-6 md:h-screen md:px-16"
    >
      {/* Main — name + video side by side */}
      <div className="gap-hero-gap md:grid-cols-hero grid flex-1 grid-cols-1 items-center">
        {/* Left — name + text */}
        <div className="text-left">
          {/* Le métier et la zone d'intervention font partie du h1 : le titre de
              niveau 1 porte ainsi les mots-clés SEO, sans changer le rendu. */}
          <h1 className="serif animate-shimmer-once text-hero text-ink motion-reduce:animate-none">
            <Reveal
              as="span"
              delay={200}
              className="mono text-desc text-accent mb-8 block leading-normal font-normal"
            >
              {PERSONAL_INFO.title}
              <br className="md:hidden" />
              <span className="text-faint hidden md:inline"> · </span>
              <span className="text-faint">{PERSONAL_INFO.location}</span>
            </Reveal>
            <TextReveal>
              Christophe
              <br />
              <span className="text-accent italic">Thévenet</span>
            </TextReveal>
          </h1>

          {/* Standfirst */}
          <Reveal delay={700}>
            <p className="serif mt-hero-text max-w-standfirst text-standfirst text-ink-2 text-justify">
              Six ans à concevoir des applications web full-stack et des sites
              professionnels. J&apos;interviens sur deux fronts&nbsp;:
              développement d&apos;applications sur mesure en Symfony et React,
              et création de sites vitrine et e-commerce adaptés aux artisans,
              commerçants et associations.
            </p>
          </Reveal>

          {/* CTAs */}
          <Reveal delay={900}>
            <div className="mt-hero-actions flex flex-col items-start gap-3 sm:flex-row">
              <a
                ref={ctaPrimaryRef}
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document
                    .getElementById('contact')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }}
                className={buttonStyles({ tone: 'primary', size: 'hero' })}
              >
                Démarrer un projet →
              </a>
              <a
                ref={ctaSecondaryRef}
                href="#realisations"
                onClick={(e) => {
                  e.preventDefault()
                  document
                    .getElementById('realisations')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }}
                className={buttonStyles({ tone: 'outline', size: 'hero' })}
              >
                Voir mes réalisations →
              </a>
            </div>
          </Reveal>
        </div>

        {/* Video block */}
        <Reveal
          delay={600}
          className="relative z-2 hidden self-center md:block"
        >
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              opacity: { duration: 1.0, delay: 0.6, ease: 'easeOut' },
              scale: { duration: 1.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] },
            }}
          >
            <TeaserVideo
              sizing="w-70 md:w-80 lg:w-95 xl:w-115"
              distorted
              showTech
            />
          </motion.div>
        </Reveal>
      </div>

      {/* Mobile video block */}
      <Reveal delay={600} className="mt-10 mb-8 md:hidden">
        <TeaserVideo sizing="w-full max-w-80 mx-auto" />
      </Reveal>

      {/* Bottom stats row */}
      <Reveal delay={1100} className="md:mt-auto">
        {/* Liste de définitions : le libellé (dt) précède la valeur (dd) dans le
            DOM, l'ordre visuel est inversé via flex-col-reverse. justify-end cale les
            chiffres en haut, même quand un libellé passe sur deux lignes. */}
        <dl className="border-rule grid grid-cols-2 gap-6 border-t pt-4 md:grid-cols-4">
          {HERO_STATS.map((s, i) => (
            <Reveal
              key={s.l}
              delay={1200 + i * 100}
              className="even:border-rule-soft flex flex-col-reverse justify-end py-1 even:border-l even:pl-6"
            >
              <dt className="mono-sm text-mute mt-2.5">
                {s.href ? (
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-4 hover:underline"
                  >
                    {s.l} ↗
                  </a>
                ) : (
                  s.l
                )}
              </dt>
              <dd className="serif text-stat text-ink md:text-stat-md lg:text-stat-lg">
                <AnimatedNumber
                  n={s.n}
                  duration={2000}
                  delay={1400 + i * 100}
                  suffix={s.suffix}
                />
              </dd>
            </Reveal>
          ))}
        </dl>
      </Reveal>

      {/* Liquid distortion SVG filter */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="liquid-distortion">
            <feTurbulence
              ref={turbulenceRef}
              type="fractalNoise"
              baseFrequency="0.02 0.028"
              numOctaves="3"
              seed="2"
              result="turbulence"
            />
            <feDisplacementMap
              ref={displacementRef}
              in="SourceGraphic"
              in2="turbulence"
              scale="120"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
    </section>
  )
}
