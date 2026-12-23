import { SiGithub, SiFacebook, SiInstagram } from 'react-icons/si'
import { RiTwitterXFill } from 'react-icons/ri'

export const PERSONAL_INFO = {
  name: 'Christophe THEVENET',
  title: 'Développeur Web Full-Stack',
  email: 'digitob@yahoo.com',
  location: 'Puy-de-Dôme ou distanciel',
  telephone: '06 02 87 32 51',
  address: '1 rue Marguerin 75014 PARIS',
  insurance: 'RC Pro HISCOX n° HSXIN320041368',
  siret: '97992656500024',
}

export const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    icon: SiGithub,
    url: 'https://github.com/Christophe-THEVENET',
    color: '#ffffff',
  },
  {
    name: 'Facebook',
    icon: SiFacebook,
    url: 'https://www.facebook.com/people/Digi-Tob/pfbid0ZQsqKBP3Cu3Q4KWRfD9FBgopg1MPxX7T6Hw1PY7WMmCYBwuFA8JwsKFve3YRFJ4cl/?locale=fr_FR',
    color: '#1877F2',
  },
  {
    name: 'X',
    icon: RiTwitterXFill,
    url: 'https://x.com/D_I_G_I_T_O_B',
    color: '#ffffff',
  },
  {
    name: 'Instagram',
    icon: SiInstagram,
    url: 'https://www.instagram.com/digi_tob/',
    color: '#E4405F',
  },
]

export const HERO_STATS = [
  { n: 6, l: 'Ans de développement', suffix: '+' },
  {
    n: 46,
    l: 'Dépôts publics et privés',
    suffix: '',
    href: 'https://github.com/Christophe-THEVENET',
  },
  { n: 3, l: 'Diplômes obtenus', suffix: '+' },
  {
    n: 3500,
    l: 'Contributions sur un an',
    suffix: '+',
    href: 'https://github.com/Christophe-THEVENET',
  },
]

export const NAV_LINKS = [
  { id: 'a-propos', label: 'À propos' },
  { id: 'competences', label: 'Compétences' },
  { id: 'realisations', label: 'Réalisations' },
  { id: 'prestations', label: 'Prestations' },
  { id: 'contact', label: 'Contact' },
]
