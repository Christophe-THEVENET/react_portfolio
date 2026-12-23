import Reveal from '@/components/animations/Reveal'
import TextReveal from '@/components/animations/TextReveal'

// En-tête de section : sur-titre, titre en deux lignes (la seconde en accent) et chapô
export default function SectionTag({ num = '', eyebrow, title, accent, lead }) {
  return (
    <header className="mb-12 md:mb-18">
      <Reveal>
        <div className="mono text-accent mb-6 flex items-center gap-3.5">
          <span className="text-mute">{num}</span>
          <Reveal mode="line" delay={150}>
            <span className="bg-accent block h-px w-8" />
          </Reveal>
          <span>{eyebrow}</span>
        </div>
      </Reveal>

      <h2 className="serif max-w-title text-section text-ink">
        <TextReveal>
          {title}
          <br />
          <span className="text-accent italic">{accent}</span>
        </TextReveal>
      </h2>

      {lead && (
        <Reveal delay={250}>
          <p className="serif max-w-lead text-lead text-ink-2 mt-8 italic">
            {lead}
          </p>
        </Reveal>
      )}
    </header>
  )
}
