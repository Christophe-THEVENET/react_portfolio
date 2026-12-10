import { useState, useRef, useEffect, lazy, Suspense } from 'react'
import CursorGlow from '@/components/animations/CursorGlow'

// Fond décoratif : si son fichier ne se charge pas (réseau, onglet ouvert
// avant un déploiement), on n'affiche rien au lieu de démonter toute la page
const ParticleField = lazy(() =>
  import('@/components/backgrounds/ParticleField').catch(() => ({ default: () => null })),
)
import { Navbar } from '@/components/layout/Navbar'
import { Home } from '@/components/sections/Home'
import { About } from '@/components/sections/About'
import { Skills } from '@/components/sections/Skills'
import { Projects } from '@/components/sections/Projects'
import { Services } from '@/components/sections/Services'
import { Contact } from '@/components/sections/Contact'
import { Footer } from '@/components/layout/Footer'
import bgImage from '@/assets/img/general/background.webp'

function App() {
  const overlayRef = useRef(null)
  const [showParticles, setShowParticles] = useState(false)

  useEffect(() => {
    history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  // Les particules attendent la fin de l'intro du héros (lettres, chiffres
  // animés : ~3,7 s). Three.js pèse ~470 Ko à compiler, plus la création du
  // contexte WebGL et des shaders : à la première visite (ou en navigation
  // privée, sans cache de code ni de shaders) ce travail figeait les animations
  // en cours. On attend ensuite un moment creux du thread principal.
  useEffect(() => {
    let idleId
    const timer = setTimeout(() => {
      if ('requestIdleCallback' in window) {
        idleId = requestIdleCallback(() => setShowParticles(true), { timeout: 1000 })
      } else {
        setShowParticles(true)
      }
    }, 3800)
    return () => {
      clearTimeout(timer)
      if (idleId) cancelIdleCallback(idleId)
    }
  }, [])

  useEffect(() => {
    // Le seuil est mesuré une fois puis recalculé au resize/chargement : le
    // relire à chaque evento scroll forçait un layout synchrone, et le state
    // re-renderait tout l'arbre pendant la traversée du héros. L'opacité est
    // posée directement sur l'overlay. L'assombrissement se termine un peu
    // avant l'entrée dans « À propos ».
    const measure = () => {
      const about = document.getElementById('a-propos')
      return (about ? about.offsetTop : window.innerHeight) * 0.7
    }
    let end = measure()
    const apply = () => {
      if (!overlayRef.current) return
      const progress = end > 0 ? Math.min(window.scrollY / end, 1) : 0
      overlayRef.current.style.opacity = String(0.78 + progress * 0.15)
    }
    const remeasure = () => {
      end = measure()
      apply()
    }
    apply()
    window.addEventListener('scroll', apply, { passive: true })
    window.addEventListener('resize', remeasure, { passive: true })
    if (document.readyState === 'complete') remeasure()
    else window.addEventListener('load', remeasure, { passive: true })
    return () => {
      window.removeEventListener('scroll', apply)
      window.removeEventListener('resize', remeasure)
      window.removeEventListener('load', remeasure)
    }
  }, [])

  return (
    <>
      {/* Background image */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div
          ref={overlayRef}
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: 'var(--bg)',
            opacity: 0.78,
          }}
        />
      </div>
      <CursorGlow />
      {showParticles && (
        <Suspense fallback={null}>
          <ParticleField />
        </Suspense>
      )}
      <Navbar />
      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
