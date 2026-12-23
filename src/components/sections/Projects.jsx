import { useRef, useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { X, FolderSearch } from 'lucide-react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from 'motion/react'
import { buttonStyles } from '@/components/ui/buttonStyles'
import ChipList from '@/components/ui/ChipList'
import IconHeading from '@/components/ui/IconHeading'
import Section from '@/components/ui/Section'
import SectionTag from '@/components/ui/SectionTag'
import { featured, index } from '@/data/projects'
import { useMagnetic } from '@/hooks/useMagnetic'

const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const staggerItem = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 100, damping: 15 },
  },
}

function ProjectLink({ href, children, size = 'md', magnetic = true }) {
  const magneticRef = useMagnetic(0.25)
  return (
    <a
      ref={magnetic ? magneticRef : undefined}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonStyles({ tone: 'outline', size })}
    >
      {children}
    </a>
  )
}

function FeaturedProject({ p }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 92%', 'start 68%'],
  })

  const x = useTransform(scrollYProgress, [0, 1], [-40, 0])
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <li>
      {/* Carte au même fond que les autres sections : chaque projet forme un
          bloc distinct. L'image occupe toute sa colonne jusqu'aux bords de la
          carte, sans cadre. Sur grand écran, le texte est toujours à gauche et
          l'image à droite : le regard retrouve le titre au même endroit d'un
          projet à l'autre. Sur mobile, l'image reste au-dessus du texte. */}
      <motion.article
        ref={ref}
        style={{ x, opacity }}
        className="border-rule-soft bg-card grid grid-cols-1 overflow-hidden border lg:grid-cols-2"
      >
        <div className="relative h-60 sm:h-72 lg:order-2 lg:h-auto lg:min-h-80">
          {/* Calée en haut à gauche : les captures y portent le logo et la
              navigation, le rognage d'object-cover tombe donc à droite et en bas */}
          <img
            src={p.img}
            alt={p.name}
            width={800}
            height={533}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-top-left brightness-75 grayscale-40"
          />
          <div className="from-page/60 absolute inset-0 bg-linear-to-t/srgb to-transparent to-50%" />
        </div>
        <div className="flex flex-col justify-center p-6 md:p-10 lg:order-1 lg:px-12 lg:py-7">
          <p className="mono text-accent mb-3.5">
            <time dateTime={p.year}>{p.year}</time> · {p.kind}
          </p>
          <h3 className="serif text-project text-ink">{p.name}</h3>
          <p className="text-prose leading-text text-mute mt-6 text-justify max-md:hyphens-auto">
            {p.desc}
          </p>
          <ChipList
            items={p.stack}
            tone="deep"
            size="sm"
            label="Technologies utilisées"
            className="mt-6"
          />
          <div className="mt-8 flex flex-wrap gap-4">
            <ProjectLink href={p.url}>{p.linkLabel} &rarr;</ProjectLink>
            {p.github && (
              <ProjectLink href={p.github}>GitHub &rarr;</ProjectLink>
            )}
          </div>
        </div>
      </motion.article>
    </li>
  )
}

function IndexCard({ p, onSelect, isSelected }) {
  const cardRef = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springCfg = { stiffness: 300, damping: 20 }
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [10, -10]),
    springCfg,
  )
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-10, 10]),
    springCfg,
  )
  const scale = useSpring(1, springCfg)

  const handleMouseMove = (e) => {
    if (window.innerWidth < 768) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
    scale.set(1.03)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    scale.set(1)
  }

  return (
    <motion.li
      variants={staggerItem}
      className={`relative perspective-midrange ${isSelected ? 'z-(--z-lifted)' : ''}`}
    >
      <motion.article
        ref={cardRef}
        layoutId={`project-${p.name}-${p.kind}`}
        className="group relative cursor-pointer overflow-hidden will-change-transform transform-3d"
        style={{ rotateX, rotateY, scale }}
        onClick={(e) => {
          if (e.target.closest('a')) return
          onSelect(p)
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        transition={{ type: 'spring', stiffness: 200, damping: 30 }}
      >
        <div className="inset-ring-rule pointer-events-none absolute inset-0 z-20 inset-ring" />
        <div className="relative aspect-3/2">
          <img
            src={p.img}
            alt={p.name}
            width={800}
            height={533}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover brightness-75 grayscale-40 transition-all duration-500 group-hover:brightness-100 group-hover:grayscale-0"
          />
        </div>

        {/* Overlay au hover */}
        <div className="bg-panel/92 absolute inset-0 flex flex-col p-3.5 opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100">
          <h4 className="serif text-project-card text-ink">{p.name}</h4>
          <p className="mono-sm text-accent mt-1">
            {p.kind} &middot; <time dateTime={p.year}>{p.year}</time>
          </p>

          <p className="text-fine text-mute max-xs:line-clamp-2 mt-2 line-clamp-4 shrink-0 text-justify max-md:hyphens-auto">
            {p.desc}
          </p>

          <ChipList
            items={p.stack}
            tone="deep"
            size="xs"
            label="Technologies utilisées"
            className="mt-2"
          />

          <div className="border-rule mt-auto flex flex-wrap gap-2 border-t pt-2">
            {p.url && (
              <ProjectLink href={p.url} size="sm" magnetic={false}>
                Voir &rarr;
              </ProjectLink>
            )}
            {p.github && (
              <ProjectLink href={p.github} size="sm" magnetic={false}>
                GitHub &rarr;
              </ProjectLink>
            )}
            {p.extra && (
              <ProjectLink href={p.extra.url} size="sm" magnetic={false}>
                {p.extra.title} &rarr;
              </ProjectLink>
            )}
          </div>
        </div>
      </motion.article>
    </motion.li>
  )
}

function ProjectModal({ project, onClose }) {
  const modalRef = useRef(null)

  useEffect(() => {
    modalRef.current?.focus()
  }, [])

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose()
    },
    [onClose],
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  return createPortal(
    <>
      <motion.div
        className="fixed inset-0 z-(--z-dialog) flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs md:p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          ref={modalRef}
          layoutId={`project-${project.name}-${project.kind}`}
          className="max-h-dialog-tall bg-panel/98 relative w-full max-w-3xl overflow-y-auto outline-none"
          role="dialog"
          aria-modal="true"
          aria-label={project.name}
          tabIndex={-1}
          onClick={(e) => e.stopPropagation()}
          transition={{ type: 'spring', stiffness: 200, damping: 30 }}
        >
          <button
            onClick={onClose}
            className="text-ink absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 transition-colors"
            aria-label="Fermer"
          >
            <X className="h-5 w-5" />
          </button>

          <ModalImage src={project.img} alt={project.name} />

          <div className="flex flex-col gap-4 p-5 md:p-6">
            <div>
              <p className="mono-sm text-accent mb-2">
                {project.kind} &middot;{' '}
                <time dateTime={project.year}>{project.year}</time>
              </p>
              <h3 className="serif text-project-dialog text-ink">
                {project.name}
              </h3>
            </div>

            <p className="text-desc text-mute">{project.desc}</p>

            <ChipList
              items={project.stack}
              tone="deep"
              size="lg"
              label="Technologies utilisées"
            />

            <div className="border-rule flex flex-wrap gap-4 border-t pt-4">
              {project.url && (
                <ProjectLink href={project.url}>
                  Voir le projet &rarr;
                </ProjectLink>
              )}
              {project.github && (
                <ProjectLink href={project.github}>GitHub &rarr;</ProjectLink>
              )}
              {project.extra && (
                <ProjectLink href={project.extra.url}>
                  {project.extra.title} &rarr;
                </ProjectLink>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </>,
    document.body,
  )
}

function ModalImage({ src, alt }) {
  return (
    <div className="relative aspect-2/1 shrink-0 overflow-hidden">
      <img
        src={src}
        alt={alt}
        width={800}
        height={400}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="from-page absolute inset-0 bg-linear-to-t/srgb to-transparent to-50%" />
    </div>
  )
}

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null)
  const [boostedProject, setBoostedProject] = useState(null)

  const handleSelect = (p) => {
    setBoostedProject(p)
    setSelectedProject(p)
  }

  const handleClose = () => {
    setSelectedProject(null)
  }

  return (
    <Section id="realisations" label="Réalisations">
      <SectionTag
        eyebrow="Réalisations"
        title="Projets livrés,"
        accent="résultats concrets"
        lead="Du site vitrine à la plateforme en production."
      />

      {/* Featured */}
      <ol className="flex flex-col gap-8">
        {featured.map((p) => (
          <FeaturedProject key={p.n} p={p} />
        ))}
      </ol>

      {/* Index — grille compacte */}
      <div className="mt-24">
        <IconHeading id="autres-projets" icon={FolderSearch} className="mb-8">
          Autres projets
        </IconHeading>
        <motion.ul
          aria-labelledby="autres-projets"
          className="pair:grid-cols-2 trio:grid-cols-3 quad:grid-cols-4 grid grid-cols-1 gap-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {index.map((p) => (
            <IndexCard
              key={`${p.name}-${p.kind}`}
              p={p}
              onSelect={handleSelect}
              isSelected={
                boostedProject?.name === p.name &&
                boostedProject?.kind === p.kind
              }
            />
          ))}
        </motion.ul>
      </div>

      <AnimatePresence onExitComplete={() => setBoostedProject(null)}>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={handleClose} />
        )}
      </AnimatePresence>
    </Section>
  )
}
