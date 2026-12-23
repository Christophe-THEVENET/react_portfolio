// Section de la page : largeur commune, marges de côté et espace haut et bas
export default function Section({ id, label, ref, children }) {
  return (
    <section
      ref={ref}
      id={id}
      aria-label={label}
      className="max-w-page py-section relative mx-auto px-6 md:px-16"
    >
      {children}
    </section>
  )
}
