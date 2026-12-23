import { useState, useEffect, useRef } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import Reveal from '@/components/animations/Reveal'
import logoDigitob from '@/assets/img/general/logo_digitob.svg'
import { NAV_LINKS } from '@/utils/constants'

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [headerVisible, setHeaderVisible] = useState(true)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY
      setScrolled(currentY > 60)

      if (currentY > 100 && !menuOpen && window.innerWidth < 768) {
        setHeaderVisible(currentY < lastScrollY.current)
      } else {
        setHeaderVisible(true)
      }
      lastScrollY.current = currentY

      const sections = ['home', ...NAV_LINKS.map((l) => l.id)]
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top < 200) {
          setActive(sections[i])
          return
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [menuOpen])

  return (
    <header
      className={`ease-soft fixed inset-x-0 top-0 z-(--z-header) transition duration-300 ${headerVisible ? 'translate-y-0' : '-translate-y-full'} ${
        scrolled || menuOpen
          ? 'bg-header/82 shadow-header backdrop-blur-md backdrop-saturate-150'
          : 'bg-header/0'
      }`}
    >
      {/* Même conteneur que les sections : le fond du header reste pleine
          largeur, mais logo et navigation s'alignent sur la grille du contenu. */}
      <div className="max-w-page mx-auto flex items-center justify-between px-6 py-3 md:px-16">
        {/* Fondu seul, jamais le déplacement du mode reveal : le header est fixe,
            le voir glisser à l'arrivée serait faux. Délais courts, la
            navigation est ce qui permet de s'orienter. */}
        <Reveal
          as="a"
          mode="fade"
          delay={100}
          href="#home"
          aria-label="Retour en haut de page"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <img
            src={logoDigitob}
            alt="Digitob"
            width={38}
            height={38}
            className="h-9.5 w-auto transition-opacity duration-300 hover:opacity-80"
          />
        </Reveal>

        {/* Desktop nav */}
        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex gap-1">
            {NAV_LINKS.map((l, i) => (
              <Reveal as="li" key={l.id} mode="fade" delay={160 + i * 60}>
                <a
                  href={'#' + l.id}
                  aria-current={active === l.id ? 'true' : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    document
                      .getElementById(l.id)
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="mono text-ink-2 hover:text-accent focus-visible:text-accent aria-current:text-accent relative block rounded-lg px-3.5 py-2.5 transition-colors duration-150"
                >
                  {l.label}
                  {active === l.id && (
                    <span className="bg-accent absolute inset-x-3.5 bottom-1 h-px" />
                  )}
                </a>
              </Reveal>
            ))}
          </ul>
        </nav>

        {/* Mobile hamburger */}
        <Reveal
          as="button"
          mode="fade"
          delay={160}
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-ink p-2 md:hidden"
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Reveal>
      </div>

      {/* Mobile nav */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Menu mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="bg-page/95 overflow-hidden px-6 pb-6 backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a
                    href={'#' + l.id}
                    aria-current={active === l.id ? 'true' : undefined}
                    onClick={(e) => {
                      e.preventDefault()
                      setMenuOpen(false)
                      setTimeout(() => {
                        document
                          .getElementById(l.id)
                          ?.scrollIntoView({ behavior: 'smooth' })
                      }, 300)
                    }}
                    className="mono text-ink-2 aria-current:bg-accent/8 aria-current:text-accent block rounded-lg px-4 py-3 transition-colors duration-150"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
