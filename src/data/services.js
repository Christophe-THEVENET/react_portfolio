export const offers = [
  {
    label: 'Freelance',
    lead: 'Renforcez vos équipes',
    tiers: [
      { name: 'Taux journalier', price: '400€' },
      { name: 'Interventions ponctuelles', price: '50€/h' },
    ],
    desc: 'Je rejoins vos sprints en renfort : architecture, temps réel, nouvelles fonctionnalités, refactoring, debug complexe, mise en production. Habitué aux workflows agiles, je suis opérationnel rapidement avec un setup assisté par IA.',
    included: [
      'Symfony avancé',
      'React confirmé',
      'TypeScript',
      'API REST',
      'SQL',
    ],
    also: [
      'conception bdd',
      'déploiement continu',
      'Docker',
      'Mercure',
    ],
  },
  {
    label: 'Site vitrine',
    lead: 'Affirmez votre présence',
    tiers: [
      { name: 'One-page', price: '500€' },
      { name: 'Site complet (5 pages)', price: 'à partir de 1\u00a0300€' },
    ],
    note: 'Version WordPress possible sur demande',
    desc: 'One-page : une page unique pour présenter votre activité. Site complet : plusieurs pages structurées (services, réalisations, équipe, contact). Dans les deux cas : design moderne, mobile-first, référencement local, gestion autonome du contenu.',
    included: [
      'Autonomie',
      'Design sur mesure',
      'référencement',
      'sécurité',
      'Responsive',
    ],
    also: [
      'Livraison 2-3 sem.',
      'formulaire de contact',
      'Blog, calendrier',
      'options',
    ],
  },
  {
    label: 'E-commerce',
    lead: 'Développez vos ventes',
    tiers: [
      { name: 'Boutique sur mesure', price: 'à partir de 2\u00a0500€' },
    ],
    note: 'Version WordPress possible sur demande',
    desc: 'Boutique sur mesure : catalogue, panier, paiement sécurisé, gestion des commandes, des stocks et des clients. Le prix dépend du nombre de produits et des fonctions dont vous avez besoin.',
    included: [
      'Fiches produits',
      'référencement',
      'Gestion commandes/stocks/clients',
    ],
    also: [
      'paiement sécurisé',
      'Responsive',
      'options disponibles',
      'Design sur mesure',
    ],
  },
  {
    label: 'Application full-stack',
    lead: 'Automatisez vos processus',
    tiers: [
      { name: 'Application web', price: 'sur devis' },
      { name: 'Application mobile', price: 'sur devis' },
    ],
    note: 'Monitoring en place : bugs, pannes, failles, backups',
    desc: 'Une application web ou mobile qui ne rentre dans aucune case ? Je pilote le projet de bout en bout : analyse, conception, développement et livraison. Architecture découplée, pensée pour évoluer sur le long terme avec agilité et robustesse.',
    included: [
      'Authentification',
      'Back-office perso',
      'Espace Membre',
      'temps réel',
    ],
    also: [
      'Modélisation BDD',
      'exploitation de données',
      'algorithmes',
      'sécurité',
    ],
  },
]

// Bandeau sous les quatre formules : la maintenance concerne tous les sites et applis
export const maintenance = {
  title: 'Maintenance',
  price: 'à partir de 50€ / mois',
  items: [
    'Sauvegarde externe chaque nuit',
    'Restauration testée',
    'Alerte panne ou bug 24\u00a0h/24',
    'Veille sécurité quotidienne',
    'Mises à jour régulières',
    'Tests avant mise en ligne',
  ],
}


// Étapes d'un projet, affichées en frise : un ou deux mots par étape
export const etapes = [
  'Cadrage projet',
  'Modélisation données',
  'Architecture technique',
  'Design sur mesure',
  'Développement testé',
  'Mise en ligne',
  'Suivi continu',
]
