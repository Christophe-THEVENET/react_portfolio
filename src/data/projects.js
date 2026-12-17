import imgQuoiplanter from '@/assets/img/projects/quoiplanter.webp'
import imgBoulio from '@/assets/img/projects/boulio.webp'
import imgGreengoodies from '@/assets/img/projects/greengoodies.webp'
import imgAletti from '@/assets/img/projects/aletti.webp'
import imgCbd from '@/assets/img/projects/cbd.webp'
import imgDicefighter from '@/assets/img/projects/DiceFighter.webp'
import imgAlblse from '@/assets/img/projects/alblse.webp'
import imgDesidome from '@/assets/img/projects/desidome.webp'


export const featured = [
  {
    n: '01',
    name: 'Quoi Planter',
    kind: 'Application web potager',
    desc: "Assistant de jardinage qui analyse le climat, la date, la lune et la météo en direct pour proposer les cultures à planter et à semer selon la région. L'espace « Mon potager » veille ensuite sur les cultures : conseil du jour, arrosage, alertes météo et recommandations par IA.",
    stack: ['Symfony', 'Asset Mapper', 'Stimulus', 'Symfony UX', 'PostgreSQL'],
    url: 'https://quoiplanter.fr',
    github: 'https://github.com/Christophe-THEVENET/quoi-planter-showcase',
    linkLabel: "Voir l'application",
    year: '2026',
    img: imgQuoiplanter,
  },
  {
    n: '02',
    name: 'Boulio',
    kind: 'Plateforme full-stack',
    desc: 'Plateforme communautaire dédiée à la pétanque : réseau social, blog contributeurs, forum thématique, chat live, messagerie privée et intégration lives YouTube.',
    stack: ['React', 'Symfony', 'TanStack', 'Mercure', 'PostgreSQL'],
    url: 'https://boulio.com',
    github: 'https://github.com/Christophe-THEVENET/boulio-showcase',
    linkLabel: "Voir l'application",
    year: '2026',
    img: imgBoulio,
  },
  {
    n: '03',
    name: 'Greengoodies',
    kind: 'E-commerce Symfony',
    desc: 'Site e-commerce en Symfony : base de données, API sécurisée, intégration Twig, panier asynchrone, commandes, authentification, validations temps réel, notifications et expérience utilisateur optimisée.',
    stack: ['Symfony', 'Sass', 'MySQL', 'Asset Mapper', 'Stimulus'],
    url: 'https://greengoodies.eu/',
    github: 'https://github.com/Christophe-THEVENET/symfony_greengoodies',
    linkLabel: 'Voir la boutique',
    year: '2025',
    img: imgGreengoodies,
  },
  {
    n: '04',
    name: 'Aletti Palace',
    kind: 'Site vitrine premium',
    desc: 'Site vitrine WordPress réalisé en distanciel. Dix pages illustrées, design premium, carte du restaurant intégrée, traduction anglaise. Atout majeur : une esthétique raffinée ambiance belle époque.',
    stack: ['WordPress', 'Elementor', 'Thème premium'],
    url: 'https://hotel-aletti.fr/',
    linkLabel: 'Voir le site',
    year: '2025',
    img: imgAletti,
  },
]

export const index = [
  {
    name: 'CBD-63',
    kind: 'Vitrine',
    stack: ['Symfony', 'Symfony UX', 'MariaDB'],
    year: '2026',
    img: imgCbd,
    desc: "Refonte complète d'un site WordPress en Symfony et Symfony UX pour le comité bouliste du Puy-de-Dôme. Calendrier des compétitions, carte interactive des clubs, résultats par saison et bibliothèque de documents. Les bénévoles gèrent le contenu depuis un back-office EasyAdmin.",
    url: 'https://cbd-63.fr/',
    github: '',
    extra: null,
  },
  {
    name: 'ALBLSE',
    kind: 'Vitrine',
    stack: ['Symfony', 'PostgreSQL', 'Stimulus'],
    year: '2024',
    img: imgAlblse,
    desc: 'Site vitrine en Symfony avec Symfony UX, Stimulus et web components, sans build front grâce à AssetMapper. Le club gère son contenu depuis un back-office EasyAdmin facile à prendre en main.',
    url: 'https://alblse.fr/',
    github: '',
    extra: null,
  },
  {
    name: 'Désidôme',
    kind: 'E-commerce',
    stack: ['WordPress', 'WooCommerce', 'Elementor'],
    year: '2023',
    img: imgDesidome,
    desc: "Site e-commerce complet avec option login popup, 2 sliders animés, personnalisation de l'espace membre, mégamenu, suivi de stocks amélioré, paiement sécurisé, variation de produits.",
    url: 'https://desidome.fr/',
    github: '',
    extra: null,
  },
  {
    name: 'DiceFighter',
    kind: 'Mini-jeu POO',
    stack: ['Vite', 'JavaScript', 'Sass'],
    year: '2022',
    img: imgDicefighter,
    desc: "Mini-jeu en JavaScript pur, né d'une évaluation JavaScript POO, puis repris pour le plaisir : refactoring avec Vite, Docker, Sass et les modules JS.",
    url: 'https://dicefighter.netlify.app/',
    github: 'https://github.com/Christophe-THEVENET/eval_javascript_studi',
    extra: null,
  },
]
