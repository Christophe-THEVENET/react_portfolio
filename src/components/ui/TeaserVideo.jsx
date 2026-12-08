import { useState, useRef, useCallback } from 'react'
import { Play } from 'lucide-react'
import { SiReact, SiSymfony, SiWordpress } from 'react-icons/si'
import { PiFileSqlLight } from 'react-icons/pi'
import { motion, AnimatePresence } from 'motion/react'
import Reveal from '@/components/animations/Reveal'
import { useMagnetic } from '@/hooks/useMagnetic'

const TECH = [
  { Icon: SiSymfony, name: 'Symfony' },
  { Icon: SiReact, name: 'React' },
  { Icon: PiFileSqlLight, name: 'SQL' },
  { Icon: SiWordpress, name: 'WordPress' },
]

// Bloc vidéo du héros, partagé entre desktop et mobile. L'état de lecture est
// porté par React : l'ancienne version mobile masquait le bouton en manipulant
// le DOM (style.display), que React ignorait au re-render suivant.
export const TeaserVideo = ({ sizing = '', distorted = false, showTech = false }) => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const videoRef = useRef(null)
  const playBtnRef = useMagnetic(0.3)

  const startVideo = useCallback(() => {
    setIsTransitioning(true)
    setTimeout(() => {
      videoRef.current?.play()
      setIsVideoPlaying(true)
      setTimeout(() => setIsTransitioning(false), 300)
    }, 300)
  }, [])

  const handleEnded = useCallback(() => {
    setIsTransitioning(true)
    setTimeout(() => {
      videoRef.current?.load()
      setIsVideoPlaying(false)
      setTimeout(() => setIsTransitioning(false), 300)
    }, 300)
  }, [])

  return (
    <div className={`relative aspect-4/5 ${sizing}`}>
      <div className="absolute inset-0 overflow-hidden">
        <div className="rotating-border animate-spin-slow absolute inset-[-50%]" />
      </div>
      <div
        className="absolute inset-0.5 overflow-hidden bg-black"
        style={distorted ? { filter: 'url(#liquid-distortion)' } : undefined}
      >
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          preload="none"
          poster="/avatar.webp"
          playsInline
          controls={isVideoPlaying}
          src="/teaser.mp4"
          onEnded={handleEnded}
        />

        <AnimatePresence>
          {isTransitioning && (
            <motion.div
              className="pointer-events-none absolute inset-0 z-10 bg-black"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            />
          )}
        </AnimatePresence>
      </div>

      {!isVideoPlaying && (
        <motion.button
          className="group absolute inset-0 z-10 flex cursor-pointer items-center justify-center"
          type="button"
          aria-label="Lancer la vidéo de présentation"
          onClick={startVideo}
          initial={{ opacity: 1 }}
          animate={{ opacity: isTransitioning ? 0 : 1 }}
          transition={{ duration: 0.5 }}
        >
          <span ref={playBtnRef}>
            <motion.span
              className="flex items-center justify-center px-6 py-3 border border-white/40"
              whileHover={{ borderColor: 'rgba(255,255,255,0.9)' }}
              animate={{ boxShadow: ['0 0 0px rgba(255,255,255,0)', '0 0 12px rgba(255,255,255,0.3)', '0 0 0px rgba(255,255,255,0)'] }}
              transition={{ boxShadow: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' } }}
            >
              <Play className="h-4 w-4 fill-white/50 text-white/50 transition-colors duration-200 group-hover:fill-white/90 group-hover:text-white/90" />
            </motion.span>
          </span>
        </motion.button>
      )}

      {!isVideoPlaying && showTech && (
        <div className="absolute bottom-6 left-6 z-20">
          <Reveal delay={800}>
            <ul aria-label="Technologies principales" className="flex items-center gap-3">
              {TECH.map((tech) => {
                const TechIcon = tech.Icon
                return (
                  <li
                    key={tech.name}
                    className="flex h-5 w-5 items-center justify-center"
                  >
                    <TechIcon
                      role="img"
                      aria-label={tech.name}
                      className="h-full w-full text-white/80"
                    />
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>
      )}
    </div>
  )
}