import { useRef, useEffect, useCallback } from 'react'
import Reveal from '@/components/animations/Reveal'
import TextReveal from '@/components/animations/TextReveal'
import AnimatedNumber from '@/components/animations/AnimatedNumber'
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
          turbulenceRef.current.setAttribute('baseFrequency', `${freq} ${freq * 1.4}`)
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
      className="relative min-h-screen md:h-screen flex flex-col px-6 md:px-16 mx-auto"
      style={{
        maxWidth: '1600px',
        paddingTop: 'clamp(88px, 9vh, 150px)',
        paddingBottom: 'clamp(24px, 3vh, 48px)',
        marginBottom: 'clamp(110px, 14vh, 200px)',
      }}
    >
      {/* Main — name + video side by side */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-[1fr_auto] items-center"
        style={{ gap: 'clamp(16px, 2vh, 64px)' }}>
        {/* Left — name + text */}
        <div className="text-left">
          {/* Le métier et la zone d'intervention font partie du h1 : le titre de
              niveau 1 porte ainsi les mots-clés SEO, sans changer le rendu. */}
          <h1
            className="serif ed-shimmer-once"
            style={{
              fontSize: 'clamp(62px, 9vw, 150px)',
              lineHeight: 0.92,
              fontWeight: 300,
              letterSpacing: '-0.04em',
              color: 'var(--ink)',
            }}
          >
            <Reveal
              as="span"
              delay={200}
              className="mono mb-8 block"
              style={{
                color: 'var(--accent)',
                fontSize: '15px',
                fontWeight: 400,
                lineHeight: 1.5,
                letterSpacing: '0.18em',
              }}
            >
              {PERSONAL_INFO.title}
              <br className="md:hidden" />
              <span className="hidden md:inline" style={{ color: 'var(--faint)' }}> · </span>
              <span style={{ color: 'var(--faint)' }}>{PERSONAL_INFO.location}</span>
            </Reveal>
            <TextReveal>
              Christophe
              <br />
              <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>Thévenet</span>
            </TextReveal>
          </h1>

          {/* Standfirst */}
          <Reveal delay={700}>
            <p
              className="serif"
              style={{
                marginTop: 'clamp(8px, 1.2vh, 24px)',
                fontSize: 'clamp(18px, 1.5vw, 22px)',
                lineHeight: 1.5,
                color: 'var(--ink-2)',
                maxWidth: '780px',
                textAlign: 'justify',
                fontWeight: 300,
                letterSpacing: '-0.005em',
              }}
            >
              Six ans à concevoir des applications web full-stack et des sites professionnels.
              J&apos;interviens sur deux fronts&nbsp;: développement d&apos;applications sur mesure
              en Symfony et React, et création de sites vitrine et e-commerce adaptés
              aux artisans, commerçants et associations.
            </p>
          </Reveal>

          {/* CTAs */}
          <Reveal delay={900}>
            <div className="flex flex-col sm:flex-row gap-3 items-start"
              style={{ marginTop: 'clamp(16px, 2vh, 40px)' }}>
              <a
                ref={ctaPrimaryRef}
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="ed-cta-primary mono inline-block px-6 py-3.5 transition-colors duration-200"
              >
                Démarrer un projet →
              </a>
              <a
                ref={ctaSecondaryRef}
                href="#realisations"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('realisations')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="ed-cta-secondary mono inline-block px-6 py-3.5 transition-colors duration-200"
              >
                Voir mes réalisations →
              </a>
            </div>
          </Reveal>
        </div>

        {/* Video block */}
        <Reveal delay={600} className="hidden md:block self-center relative z-2">
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              opacity: { duration: 1.0, delay: 0.6, ease: 'easeOut' },
              scale: { duration: 1.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] },
            }}
          >
            <TeaserVideo sizing="w-70 md:w-80 lg:w-95 xl:w-115" distorted showTech />
          </motion.div>
        </Reveal>

      </div>

      {/* Mobile video block */}
      <Reveal delay={600} className="md:hidden mt-10 mb-8">
        <TeaserVideo sizing="w-full max-w-80 mx-auto" />
      </Reveal>

      {/* Bottom stats row */}
      <Reveal delay={1100} className="md:mt-auto">
        {/* Liste de définitions : le libellé (dt) précède la valeur (dd) dans le
            DOM, l'ordre visuel est inversé via flex-col-reverse. justify-end cale les
            chiffres en haut, même quand un libellé passe sur deux lignes. */}
        <dl
          className="pt-4 grid grid-cols-2 md:grid-cols-4 gap-6"
          style={{ borderTop: '1px solid var(--rule)' }}
        >
          {HERO_STATS.map((s, i) => (
            <Reveal
              key={s.l}
              delay={1200 + i * 100}
              className="py-1 flex flex-col-reverse justify-end"
              style={{
                borderLeft: i % 2 === 0 ? 'none' : '1px solid var(--rule-soft)',
                paddingLeft: i % 2 === 0 ? 0 : '24px',
              }}
            >
              <dt className="mono-sm mt-2.5" style={{ color: 'var(--mute)' }}>
                {s.href ? (
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                    {s.l} ↗
                  </a>
                ) : (
                  s.l
                )}
              </dt>
              <dd
                className="serif text-[clamp(32px,10.5vw,48px)] md:text-[36px] lg:text-[48px]"
                style={{
                  fontWeight: 350,
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                  color: 'var(--ink)',
                }}
              >
                <AnimatedNumber n={s.n} duration={2000} delay={1400 + i * 100} suffix={s.suffix} />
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
