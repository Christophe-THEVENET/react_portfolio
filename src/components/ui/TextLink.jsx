// Lien dans un texte : le trait s'efface vers la droite au survol
export default function TextLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-accent after:bg-accent after:ease-draw relative pb-0.5 transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:transition-transform after:duration-300 hover:after:origin-right hover:after:scale-x-0"
    >
      {children}
    </a>
  )
}
