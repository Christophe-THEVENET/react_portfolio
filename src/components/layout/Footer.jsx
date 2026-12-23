import { useState } from 'react'
import { Scale } from 'lucide-react'
import { PERSONAL_INFO } from '@/utils/constants'
import AnalyticsOptOut from '@/components/ui/AnalyticsOptOut'
import { buttonStyles } from '@/components/ui/buttonStyles'

export const Footer = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const currentYear = new Date().getFullYear()

  return (
    <>
      <footer className="border-rule relative z-10 border-t py-6">
        <div className="mx-auto flex flex-col items-center gap-2 px-4 text-center sm:flex-row sm:justify-center sm:gap-4">
          <p className="text-note text-ink-2">
            {PERSONAL_INFO.name} - {PERSONAL_INFO.title}
          </p>
          <span className="text-faint hidden sm:inline" aria-hidden="true">
            •
          </span>
          <p className="text-note text-mute">
            © <time dateTime={String(currentYear)}>{currentYear}</time>
          </p>
          <span className="text-faint hidden sm:inline" aria-hidden="true">
            •
          </span>
          <button
            onClick={() => setIsModalOpen(true)}
            className="text-note text-mute hover:text-ink-2 focus-visible:text-ink-2 cursor-pointer transition-colors duration-200"
          >
            Mentions légales
          </button>
        </div>
      </footer>

      <div
        // `inert` retire toute la modale du DOM accessible et du plan de titres
        // quand elle est fermée (elle reste montée pour conserver les transitions).
        inert={!isModalOpen}
        className={`bg-page-deep/50 fixed inset-0 z-(--z-dialog) flex items-center justify-center p-4 backdrop-blur-sm transition-all duration-500 ${
          isModalOpen
            ? 'visible opacity-100'
            : 'pointer-events-none invisible opacity-0'
        }`}
        onClick={() => setIsModalOpen(false)}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mentions-legales-titre"
          className={`max-h-dialog border-rule bg-panel/98 relative flex w-full max-w-3xl flex-col border p-6 transition-all sm:p-8 ${
            isModalOpen
              ? 'ease-spring translate-y-0 scale-100 opacity-100 duration-700'
              : 'translate-y-8 scale-95 opacity-0 duration-300 ease-in-out'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="border-rule mb-5 flex items-center gap-3 border-b pb-4">
            <Scale className="text-accent h-5 w-5" aria-hidden="true" />
            <h2
              id="mentions-legales-titre"
              className="serif text-dialog-title text-ink"
            >
              Mentions légales
            </h2>
          </div>

          <p className="mono-sm text-mute mb-6 text-center">
            En vigueur au <time dateTime="2026-11-14">14/11/2026</time>
          </p>

          <div className="text-note leading-text text-mute flex-1 space-y-6 overflow-y-auto pr-2">
            <p className="text-justify">
              Conformément aux dispositions des Articles 6-III et 19 de la Loi
              n°2004-575 du 21 juin 2004 pour la Confiance dans l'économie
              numérique, dite L.C.E.N., il est porté à la connaissance des
              Utilisateurs du site https://christophethevenet.fr/ les présentes
              mentions légales.
            </p>

            <section>
              <h3 className="mono-sm text-accent mb-2">
                Article 1 : L'éditeur
              </h3>
              <p className="text-justify">
                L'édition et la direction de la publication du site
                https://christophethevenet.fr/ est assurée par Christophe
                THEVENET, dont l'adresse email est : {PERSONAL_INFO.email}
              </p>
            </section>

            <section>
              <h3 className="mono-sm text-accent mb-2">
                Article 2 : L'hébergeur
              </h3>
              <p className="text-justify">
                L'hébergeur du site https://christophethevenet.fr/ est la
                Société Netlify, dont le siège social est situé au 2325 3rd
                Street, Suite 296, San Francisco, California 94107.
              </p>
            </section>

            <section>
              <h3 className="mono-sm text-accent mb-2">
                Article 3 : Accès au site
              </h3>
              <p className="text-justify">
                Le site est accessible par tout endroit, 7j/7, 24h/24 sauf cas
                de force majeure, interruption programmée ou non.
              </p>
            </section>

            <section>
              <h3 className="mono-sm text-accent mb-2">
                Article 4 : Collecte des données
              </h3>
              <p className="text-justify">
                Le site ne collecte de données personnelles que si vous utilisez
                le formulaire de contact : votre nom, votre adresse email et
                votre message, pour vous répondre. Ces messages sont reçus par
                l'intermédiaire de Netlify, l'hébergeur du site, et le
                formulaire est protégé contre les robots par Google reCAPTCHA.
                La mesure d'audience est décrite à l'article 6.
              </p>
            </section>

            <section>
              <h3 className="mono-sm text-accent mb-2">
                Article 5 : Propriété intellectuelle
              </h3>
              <p className="text-justify">
                Toute utilisation, reproduction, diffusion, commercialisation,
                modification de toute ou partie du site sans autorisation de
                l'Editeur est prohibée.
              </p>
            </section>

            {/* Information et refus : les deux conditions de la dispense de
                  consentement de la mesure d'audience (CNIL). */}
            <section>
              <h3 className="mono-sm text-accent mb-2">
                Article 6 : Mesure d'audience
              </h3>
              <p className="text-justify">
                Le site mesure sa fréquentation avec Umami, un outil d'audience
                hébergé par l'éditeur : les pages consultées, la page d'où vous
                venez, le type d'appareil, le navigateur, la langue, le pays et
                la ville approximative. Aucune adresse IP n'est conservée et
                aucun cookie n'est déposé. L'identifiant de session qui en est
                tiré est anonyme et renouvelé au moins chaque mois. Ces mesures
                sont conservées 25 mois au plus.
              </p>
              <p className="mt-2 text-justify">
                Cette mesure est dispensée de consentement, mais vous pouvez la
                refuser à tout moment : le site respecte le réglage « Ne pas me
                suivre » de votre navigateur, et vous pouvez la désactiver ici
                pour cet appareil. Ce choix est mémorisé dans le stockage local
                de votre navigateur.
              </p>
              <AnalyticsOptOut />
            </section>
          </div>

          <div className="border-rule mt-6 flex justify-end border-t pt-4">
            <button
              onClick={() => setIsModalOpen(false)}
              className={buttonStyles({ tone: 'quiet', size: 'dialog' })}
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
