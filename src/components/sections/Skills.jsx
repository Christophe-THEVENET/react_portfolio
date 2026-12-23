import { useRef } from 'react'
import ChipList from '@/components/ui/ChipList'
import ListLabel from '@/components/ui/ListLabel'
import Section from '@/components/ui/Section'
import SectionTag from '@/components/ui/SectionTag'
import { motion, useScroll, useTransform } from 'motion/react'
import { stacks } from '@/data/skills'

const SkillCard = ({ stack, scrollYProgress, direction, index }) => {
  const start = (index / stacks.length) * 0.4
  const end = Math.min(start + 0.55, 1)
  const transformX = useTransform(
    scrollYProgress,
    [start, end],
    [direction.from, 0],
  )
  const transformY = useTransform(
    scrollYProgress,
    [start, end],
    [direction.from, 0],
  )
  const opacity = useTransform(scrollYProgress, [start, end], [0, 1])
  const x = direction.axis === 'x' ? transformX : 0
  const y = direction.axis === 'y' ? transformY : 0

  return (
    <motion.li style={{ x, y, opacity }} className="h-full">
      <article className="border-rule-soft bg-card h-full border p-7">
        <div className="mono text-accent">{stack.label}</div>
        <h3 className="serif text-card-title text-ink mt-4 mb-6 italic">
          {stack.lead}
        </h3>

        <ListLabel className="mb-3">Ce que je maîtrise</ListLabel>
        <ChipList items={stack.core} tone="accent" className="mb-7" />

        <ListLabel className="mb-3">&amp; aussi</ListLabel>
        <ChipList items={stack.also} tone="outline" />
      </article>
    </motion.li>
  )
}

export const Skills = () => {
  const cardsRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: cardsRef,
    offset: ['start 87%', 'start 52%'],
  })

  const directions = [
    { axis: 'x', from: -30 },
    { axis: 'y', from: 25 },
    { axis: 'x', from: 30 },
  ]

  return (
    <Section id="competences" label="Compétences">
      <SectionTag
        eyebrow="Compétences"
        title="Technologies"
        accent="et savoir-faire"
        lead="Ce que j'utilise, selon le type de mission."
      />

      <ul
        ref={cardsRef}
        className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-12"
      >
        {stacks.map((s, i) => (
          <SkillCard
            key={s.label}
            stack={s}
            scrollYProgress={scrollYProgress}
            direction={directions[i]}
            index={i}
          />
        ))}
      </ul>
    </Section>
  )
}
