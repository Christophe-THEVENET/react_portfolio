import { useState, useRef, useCallback, useEffect } from 'react'
import { flushSync } from 'react-dom'
import { cva } from 'class-variance-authority'
import {
  Map,
  Phone,
  Mail,
  MapPinHouse,
  ShieldCheck,
  Tally4,
  Share2,
  ArrowDownRight,
} from 'lucide-react'
import { motion, useScroll, useTransform } from 'motion/react'
import Reveal from '@/components/animations/Reveal'
import { useMagnetic } from '@/hooks/useMagnetic'
import { useInView } from '@/hooks/useInView'
import { buttonStyles } from '@/components/ui/buttonStyles'
import FieldError from '@/components/ui/FieldError'
import { fieldStyles } from '@/components/ui/fieldStyles'
import FormSent from '@/components/ui/FormSent'
import IconHeading from '@/components/ui/IconHeading'
import Section from '@/components/ui/Section'
import SectionTag from '@/components/ui/SectionTag'
import TextLink from '@/components/ui/TextLink'
import { PERSONAL_INFO, SOCIAL_LINKS } from '@/utils/constants'
import SocialLink from '@/components/ui/SocialLink'

const contactDetails = [
  { icon: Map, label: 'Secteur', value: PERSONAL_INFO.location },
  {
    icon: Phone,
    label: 'Téléphone',
    value: PERSONAL_INFO.telephone,
    href: `tel:+33${PERSONAL_INFO.telephone.replace(/\s/g, '').slice(1)}`,
  },
  {
    icon: Mail,
    label: 'Email',
    value: PERSONAL_INFO.email,
    href: `mailto:${PERSONAL_INFO.email}`,
  },
  { icon: MapPinHouse, label: 'Adresse', value: PERSONAL_INFO.address },
  { icon: ShieldCheck, label: 'Assurance', value: PERSONAL_INFO.insurance },
  { icon: Tally4, label: 'Siret', value: PERSONAL_INFO.siret },
]

const emailRegex =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/

function validateField(name, value) {
  switch (name) {
    case 'name':
      if (!value.trim()) return 'Le nom est requis'
      if (value.trim().length < 2) return 'Au moins 2 caractères'
      if (value.trim().length > 50) return '50 caractères maximum'
      if (/[<>{}]/.test(value)) return 'Caractères non autorisés'
      return ''
    case 'email':
      if (!value.trim()) return "L'email est requis"
      if (!emailRegex.test(value)) return "Format d'email invalide"
      return ''
    case 'message':
      if (!value.trim()) return 'Le message est requis'
      if (value.trim().length < 10) return 'Au moins 10 caractères'
      if (value.trim().length > 1000) return '1000 caractères maximum'
      return ''
    default:
      return ''
  }
}

// Envoyé, le formulaire garde sa place sous la confirmation : le widget de Google, monté dedans, doit rester dans la page
const formStyles = cva(
  'flex flex-1 flex-col border border-rule-soft bg-card p-8 md:p-10',
  { variants: { sent: { true: 'invisible', false: '' } } },
)

function InputField({
  type = 'text',
  placeholder,
  name,
  value,
  onChange,
  onBlur,
  error,
}) {
  return (
    <div>
      <input
        id={name}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className={fieldStyles()}
      />
      <FieldError id={`${name}-error`}>{error}</FieldError>
    </div>
  )
}

function FieldLabel({ label, htmlFor, children }) {
  return (
    <div className="mb-3">
      <label htmlFor={htmlFor} className="mono-sm text-ink-2 mb-2 block">
        {label}
      </label>
      {children}
    </div>
  )
}

function ContactDetailItem({ d, i, scrollYProgress }) {
  const total = contactDetails.length
  const start = (i / total) * 0.5
  const end = Math.min(start + 0.45, 1)
  const x = useTransform(scrollYProgress, [start, end], [35, 0])
  const opacity = useTransform(scrollYProgress, [start, end], [0, 1])
  const IconComp = d.icon

  return (
    <motion.li style={{ x, opacity }}>
      {i > 0 && <div className="bg-rule mx-3 my-1 h-px" />}
      <div className="grid-cols-detail grid items-center gap-4 px-3 py-4">
        <div className="bg-accent/6 flex items-center justify-center rounded-lg py-2">
          <IconComp className="text-accent h-4 w-4" aria-hidden="true" />
        </div>
        <div>
          {d.href ? (
            <a
              href={d.href}
              className="serif text-detail text-ink block transition-colors duration-200 hover:opacity-80"
            >
              {d.value}
            </a>
          ) : (
            <p className="serif text-detail text-ink">{d.value}</p>
          )}
          <p className="mono-sm text-mute mt-1">{d.label}</p>
        </div>
      </div>
    </motion.li>
  )
}

export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState(false)
  const [captchaError, setCaptchaError] = useState(false)

  const formRef = useRef(null)
  const textareaRef = useRef(null)
  const submitRef = useMagnetic(0.18)

  const captchaRef = useRef(null)
  const captchaWidgetId = useRef(null)
  const captchaFailedRef = useRef(false)
  const pendingFormRef = useRef(null)

  // Le script reCAPTCHA (~350 Ko compilés, plus un iframe et un worker) ne se
  // charge qu'à l'approche de la section : chargé dès l'arrivée, il saccadait
  // l'animation d'intro à la première visite. Le visiteur qui ne descend pas
  // jusqu'au formulaire n'envoie de surcroît aucune requête à Google.
  const [sectionRef, isNearContact] = useInView({
    rootMargin: '1000px 0px',
    threshold: 0,
  })

  // Envoi réel, séparé de handleSubmit : en reCAPTCHA invisible la soumission
  // n'a lieu qu'une fois le jeton obtenu, donc depuis le callback de Google.
  const postForm = useCallback(async (form) => {
    setIsSubmitting(true)
    setSubmitError(false)
    // FormData embarque le champ g-recaptcha-response que le widget injecte
    // dans le formulaire — c'est lui que Netlify valide côté serveur.
    const encoded = new URLSearchParams(new FormData(form)).toString()

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encoded,
      })
      // fetch ne rejette que sur erreur réseau : sans ce test, un refus de
      // Netlify (captcha invalide, formulaire non détecté) afficherait quand
      // même « message envoyé ».
      if (!response.ok)
        throw new Error(`Soumission refusée (HTTP ${response.status})`)
      setIsSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
      setTouched({})
      setErrors({})
    } catch (err) {
      console.error("Erreur lors de l'envoi:", err)
      setSubmitError(true)
    } finally {
      setIsSubmitting(false)
    }
  }, [])

  // Rendu explicite du reCAPTCHA. En SPA le script Google peut se charger avant
  // que React ait monté le conteneur : le rendu automatique (class="g-recaptcha")
  // raterait sa cible. On monte donc le widget nous-mêmes, une seule fois.
  useEffect(() => {
    const siteKey = __RECAPTCHA_SITE_KEY__
    if (!siteKey || !isNearContact) return

    // Sans envoi en attente, il n'y a rien à abandonner : le jeton expire ~2 min
    // après avoir été obtenu, donc bien après une soumission déjà partie.
    // Signaler cette expiration afficherait une erreur sur un message reçu.
    const abandonChallenge = () => {
      if (!pendingFormRef.current) return
      pendingFormRef.current = null
      setIsSubmitting(false)
      setCaptchaError(true)
    }

    const renderWidget = () => {
      if (!captchaRef.current || captchaWidgetId.current !== null) return
      captchaWidgetId.current = window.grecaptcha.render(captchaRef.current, {
        sitekey: siteKey,
        size: 'invisible',
        // Badge rendu dans le formulaire plutôt qu'en pastille flottante. Google
        // impose d'afficher soit le badge, soit la mention légale reCAPTCHA :
        // le garder visible ici satisfait l'obligation sans polluer la page.
        // Badge flottant, masqué en CSS. Google l'autorise à condition
        // d'afficher la mention légale, présente sous le bouton d'envoi.
        badge: 'bottomright',
        callback: () => {
          const form = pendingFormRef.current
          pendingFormRef.current = null
          if (form) postForm(form)
        },
        'error-callback': abandonChallenge,
        'expired-callback': abandonChallenge,
      })
      // Envoi demandé pendant le chargement du script : on le reprend ici.
      if (pendingFormRef.current)
        window.grecaptcha.execute(captchaWidgetId.current)
    }

    if (window.grecaptcha?.render) {
      renderWidget()
      return
    }

    window.onRecaptchaLoad = renderWidget
    const script = document.createElement('script')
    script.src =
      'https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoad&render=explicit'
    script.async = true
    script.defer = true
    // Script bloqué (bloqueur, réseau) : on ne laisse pas un envoi en attente
    // indéfiniment, et le suivant partira sans jeton — Netlify tranchera.
    script.onerror = () => {
      captchaFailedRef.current = true
      abandonChallenge()
    }
    document.head.appendChild(script)
  }, [postForm, isNearContact])

  const handleResizeStart = useCallback((e) => {
    e.preventDefault()
    const textarea = textareaRef.current
    if (!textarea) return

    const startY = e.clientY ?? e.touches?.[0]?.clientY
    const startHeight = textarea.offsetHeight

    const onMove = (moveEvent) => {
      const currentY = moveEvent.clientY ?? moveEvent.touches?.[0]?.clientY
      textarea.style.height =
        Math.max(140, startHeight + (currentY - startY)) + 'px'
    }

    const onUp = () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseup', onUp)
      document.removeEventListener('touchmove', onMove)
      document.removeEventListener('touchend', onUp)
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup', onUp)
    document.addEventListener('touchmove', onMove)
    document.addEventListener('touchend', onUp)
  }, [])

  const asideRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: asideRef,
    offset: ['start 82%', 'start 48%'],
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
    }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setTouched({ name: true, email: true, message: true })

    const newErrors = {}
    ;['name', 'email', 'message'].forEach((field) => {
      const error = validateField(field, formData[field])
      if (error) newErrors[field] = error
    })
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setCaptchaError(false)
    setSubmitError(false)

    // reCAPTCHA invisible : rien à cocher, on déclenche la vérification et c'est
    // son callback qui poursuivra l'envoi. Sans widget monté (pas de clé
    // configurée), on envoie directement — Netlify tranchera côté serveur.
    if (captchaWidgetId.current !== null) {
      pendingFormRef.current = e.target
      setIsSubmitting(true)
      // Un jeton est à usage unique : on repart d'un widget propre à chaque
      // envoi. Le reset se fait ici, avant l'exécution, et non après la
      // soumission : appelé pendant que Google referme son défi, il le fait
      // planter sur un nœud déjà démonté.
      window.grecaptcha.reset(captchaWidgetId.current)
      window.grecaptcha.execute(captchaWidgetId.current)
      return
    }

    // Clé configurée mais script encore en chargement : l'envoi reste en
    // attente, renderWidget l'exécutera dès que le widget sera monté.
    if (__RECAPTCHA_SITE_KEY__ && !captchaFailedRef.current) {
      pendingFormRef.current = e.target
      setIsSubmitting(true)
      return
    }

    postForm(e.target)
  }

  const handleRestart = () => {
    // Le formulaire redevient visible avant de recevoir le focus
    flushSync(() => setIsSubmitted(false))
    formRef.current.elements.name.focus()
  }

  return (
    <Section ref={sectionRef} id="contact" label="Contact">
      <SectionTag
        eyebrow="Contact"
        title="Discutons"
        accent="de votre projet"
        lead="Décrivez votre besoin en quelques lignes."
      />

      <div className="lg:grid-cols-contact grid grid-cols-1 items-stretch gap-12 lg:gap-16">
        <Reveal className="h-full">
          <div className="flex h-full flex-col">
            <div className="relative flex flex-1 flex-col">
              <form
                ref={formRef}
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                data-netlify-recaptcha="true"
                onSubmit={handleSubmit}
                className={formStyles({ sent: isSubmitted })}
                noValidate
              >
                <input type="hidden" name="form-name" value="contact" />
                <div className="hidden">
                  <label>
                    Ne pas remplir si vous êtes humain:
                    <input name="bot-field" />
                  </label>
                </div>

                <div className="flex flex-col gap-3">
                  <FieldLabel label="Nom — prénom" htmlFor="name">
                    <InputField
                      name="name"
                      placeholder="C. Thevenet"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.name ? errors.name : ''}
                    />
                  </FieldLabel>
                  <FieldLabel label="Email" htmlFor="email">
                    <InputField
                      type="email"
                      name="email"
                      placeholder="vous@exemple.fr"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.email ? errors.email : ''}
                    />
                  </FieldLabel>
                </div>

                <div className="mt-3 flex flex-col">
                  <FieldLabel label="Message" htmlFor="message">
                    <div className="relative">
                      <textarea
                        ref={textareaRef}
                        id="message"
                        name="message"
                        rows={7}
                        placeholder="Quelques lignes sur le projet, l'audience, les contraintes connues..."
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={
                          touched.message && errors.message ? 'true' : undefined
                        }
                        aria-describedby={
                          touched.message && errors.message
                            ? 'message-error'
                            : undefined
                        }
                        className={fieldStyles({ multiline: true })}
                      />
                      <div
                        className="absolute right-1.5 bottom-1.5 cursor-s-resize touch-none opacity-40 transition-opacity duration-150 select-none hover:opacity-80"
                        onMouseDown={handleResizeStart}
                        onTouchStart={handleResizeStart}
                      >
                        <ArrowDownRight className="text-mute h-4 w-4" />
                      </div>
                    </div>
                    <FieldError id="message-error">
                      {touched.message && errors.message}
                    </FieldError>
                  </FieldLabel>
                </div>

                {/* Conteneur du widget reCAPTCHA. Il doit rester à l'intérieur du
                <form> : c'est là que Google injecte le champ caché
                g-recaptcha-response que FormData doit ramasser. Le badge, lui,
                est masqué en CSS et remplacé par la mention sous le bouton. */}
                <div className="mt-auto">
                  <div ref={captchaRef} />
                  <FieldError>
                    {captchaError &&
                      'Vérification anti-robot échouée — réessayez'}
                  </FieldError>
                </div>

                <div className="border-rule flex flex-col items-start justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center">
                  <p className="mono-sm text-mute">
                    <span aria-hidden="true">↳ </span>Réponse sous 24h ouvrées
                  </p>
                  <button
                    ref={submitRef}
                    type="submit"
                    className={buttonStyles({
                      tone: 'primary',
                      size: 'submit',
                    })}
                  >
                    {isSubmitting ? 'Envoi...' : 'Envoyer →'}
                  </button>
                </div>

                {submitError && (
                  <p
                    role="alert"
                    className="border-rule text-note text-danger mt-4 border-t pt-4"
                  >
                    Une erreur est survenue. Veuillez réessayer ou me contacter
                    directement par email.
                  </p>
                )}
              </form>
              {isSubmitted && <FormSent onRestart={handleRestart} />}
            </div>

            {/* Hors du <form> : la mention est une note de bas de carte, elle ne
              doit pas s'intercaler entre le bouton et les messages de statut.
              Google l'impose dès lors que le badge reCAPTCHA est masqué. */}
            <p className="mono-sm text-faint mt-4">
              Protégé par reCAPTCHA —{' '}
              <TextLink href="https://policies.google.com/privacy">
                confidentialité
              </TextLink>{' '}
              et{' '}
              <TextLink href="https://policies.google.com/terms">
                conditions
              </TextLink>{' '}
              Google.
            </p>
          </div>
        </Reveal>

        <aside
          ref={asideRef}
          className="flex flex-col"
          aria-labelledby="contact-coordonnees"
        >
          <Reveal>
            <IconHeading id="contact-coordonnees" icon={Mail} className="mb-5">
              Coordonnées
            </IconHeading>
          </Reveal>

          <address className="not-italic">
            <ul className="flex flex-col">
              {contactDetails.map((d, i) => (
                <ContactDetailItem
                  key={d.label}
                  d={d}
                  i={i}
                  scrollYProgress={scrollYProgress}
                />
              ))}
            </ul>
          </address>

          <div className="mt-auto pt-8">
            <IconHeading id="contact-reseaux" icon={Share2} className="mb-4">
              Réseaux
            </IconHeading>
            <ul
              aria-labelledby="contact-reseaux"
              className="flex flex-wrap gap-3"
            >
              {SOCIAL_LINKS.map((social, index) => (
                <SocialLink key={social.name} social={social} index={index} />
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </Section>
  )
}
