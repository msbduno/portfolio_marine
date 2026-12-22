// Tous les textes du site sont ici : modifiez ce fichier pour mettre à jour le contenu.
import congres from '../assets/photos/congres-nantes.jpg'
import standPrevention from '../assets/photos/stand-prevention.jpg'
import standSport from '../assets/photos/stand-sport.jpg'
import seanceClasse from '../assets/photos/seance-classe.jpg'
import petitTheatre from '../assets/photos/petit-theatre-citoyen.jpg'
import atelierCartes from '../assets/photos/atelier-cartes.jpg'

export const LINKEDIN_URL = 'https://www.linkedin.com/in/marine-abin-044281361/'

export const navLinks = [
  ['#formations', 'Formations'],
  ['#experiences', 'Expériences'],
  ['#projets', 'Projets'],
  ['#terrain', 'Terrain'],
  ['#methode', 'Méthode'],
  ['#contact', 'Contact'],
]

export const hero = {
  domains: [
    'Ingénierie pédagogique',
    'Prévention en santé',
    'Coordination pédagogique',
    'Animation',
    'Insertion professionnelle',
    'Inclusion',
  ],
  title: 'Éduquer, former, accompagner. Tous les publics.',
  text: 'Je conçois et je mène des actions éducatives adaptées à chaque public, des enfants aux adultes, dans le milieu scolaire, associatif et professionnel.',
}

export const formations = {
  lead: 'Un parcours en sciences de l’éducation, complété par des formations en santé.',
  items: [
    {
      title: 'Master Sciences de l’éducation, de la formation et de l’inclusion',
      when: 'UCO Angers · 2024-2026',
      list: [
        'Ingénierie de formation, inclusion, handicap',
        'Conception Universelle de l’Apprentissage',
        'Management et encadrement éducatif',
        'Mémoire soutenu le 4 juin 2026 : l’influence des interventions de prévention en santé sur les élèves',
      ],
    },
    {
      title: 'Licence Sciences de l’éducation',
      when: 'UCO Angers · 2020-2023',
      list: ['Stages en écoles élémentaires'],
    },
    {
      title: 'Formations en santé',
      when: 'Octobre et novembre 2026',
      list: ['Planning familial 49', 'DSDEN 49 · SDJES 49'],
    },
  ],
  tags: ['Neurosciences', 'Contraception', 'Alimentation', 'Activité physique'],
}

export const experiences = [
  {
    when: ['Alternance', '2025-2026'],
    title: 'Chargée de mission d’éducation · Mairie de Cholet',
    text: 'Projet Éducatif de Territoire, sensibilisation sur le handicap, livret passerelle pour les familles, supports de formation pour les animateurs, malles inclusives.',
    links: [{ label: 'Mois des droits de l’enfant', href: '#p-droits', color: 'sun' }],
  },
  {
    when: ['Service civique', '2023-2024'],
    title: 'Animatrice et intervenante en prévention santé · Adosen',
    text: 'Interventions en autonomie de la maternelle au supérieur : stéréotypes de genre, bien-être, addictions, vie affective, harcèlement. Formations suivies : PSC1, formation civique et citoyenne. Cette année de terrain a inspiré mon mémoire de recherche, réalisé ensuite en Master.',
    links: [
      { label: 'Stéréosport', href: '#p-stereo', color: 'mint' },
      { label: 'Discriminations de genres', href: '#p-genre', color: 'pink' },
      { label: 'Mémoire (réalisé en Master)', href: '#p-memoire', color: 'lav' },
    ],
  },
  {
    when: ['Master 1', '2024-2025'],
    title: 'Stage en vie scolaire · collège',
    text: 'Observation de la vie scolaire, coordination avec des associations, analyse des situations de conflit et d’attention des élèves.',
    links: [
      { label: 'Semaine de prévention', href: '#p-semaine', color: 'lav' },
      { label: 'ConceptNeuro', href: '#p-autres', color: 'lime' },
    ],
  },
  {
    when: ['Intérim', '2022-2026'],
    title: 'Animatrice en centre de loisirs · Thales',
    text: 'Groupes de 20 enfants de 3 à 15 ans, gestion des conflits, activités éducatives et sportives.',
    links: [],
  },
  {
    when: ['Licence', '2020-2023'],
    title: 'Stagiaire en écoles élémentaires',
    text: 'Séances de grammaire et de mathématiques pour des élèves de 5 à 7 ans. J’y ai vu combien stress et émotions pèsent sur les enfants comme sur les équipes.',
    links: [{ label: 'Formation stress et émotions', href: '#p-stress', color: 'lime' }],
  },
]

// id : clé de la présentation dans decks.js · color : pink, lime, sun, mint, lav, peach
export const projects = [
  {
    id: 'genre', color: 'pink', when: 'Master 1 · 2024-2025',
    title: 'Les discriminations de genres',
    details: [
      ['Public', 'Élèves de 5ᵉ'],
      ['Support', 'Projet d’un trimestre, ateliers puis BD collective'],
      ['Sujet', 'Égalité, stéréotypes, respect, empathie'],
      ['Méthode', 'Quiz Wooclap, chasse aux trésors par QR codes, théâtre forum, BD par classe'],
    ],
    from: 'Né de : mon service civique chez Adosen.',
  },
  {
    id: 'stress', color: 'lime', when: 'Licence · 2020-2023',
    title: 'Gérer son stress et ses émotions',
    details: [
      ['Public', 'Adultes, équipes éducatives'],
      ['Support', 'Journée de formation de 9 h à 18 h'],
      ['Sujet', 'Émotions, stress, pleine conscience'],
      ['Méthode', 'Arbre des émotions, carnet de bord, méditation, marche avec animaux médiateurs, peinture'],
    ],
    from: 'Né de : mes stages en écoles élémentaires.',
  },
  {
    id: 'droits', color: 'sun', when: 'Master 2 · 2025-2026',
    title: 'Le Mois des droits de l’enfant',
    details: [
      ['Public', 'Élèves, animateurs et ATSEM'],
      ['Support', 'Projet d’un mois en 3 phases'],
      ['Sujet', 'Handicap et harcèlement'],
      ['Méthode', 'Témoignages, expositions, ateliers, questionnaire avant/après'],
    ],
    from: 'Né de : mon alternance à la Mairie de Cholet.',
  },
  {
    id: 'stereo', color: 'mint', when: 'Service civique · 2023-2024',
    title: 'Stéréosport',
    details: [
      ['Public', 'Lycéennes, lors de la journée « La Lycéenne »'],
      ['Support', 'Jeu de plateau et de débat'],
      ['Sujet', 'Stéréotypes de genre dans le sport'],
      ['Méthode', 'Cartes questions, débat, mise en pratique sur une journée sportive'],
    ],
    from: 'Né de : mon service civique chez Adosen.',
  },
  {
    id: 'semaine', color: 'lav', when: 'Master 1 · 2024-2025',
    title: 'Semaine de prévention des discriminations',
    details: [
      ['Public', 'Élèves de 4ᵉ et 3ᵉ, équipe de vie scolaire'],
      ['Support', 'Projet coordonné avec quatre intervenants'],
      ['Sujet', 'Racisme, genre, orientation sexuelle, handicap'],
      ['Méthode', 'Associations partenaires, témoignages, théâtre forum, bilans'],
    ],
    from: 'Né de : mon stage en vie scolaire. Un projet géré de A à Z.',
  },
  {
    id: 'memoire', color: 'peach', when: 'Master 2 · soutenu le 4 juin 2026',
    title: 'Mémoire : la prévention en santé influence-t-elle les élèves ?',
    details: [
      ['Public', 'Élèves de collège, classe expérimentale et classe témoin'],
      ['Support', 'Recherche de terrain'],
      ['Sujet', 'L’influence des interventions de prévention en santé'],
      ['Méthode', 'Questionnaires avant/après, observation, entretien, trois hypothèses testées'],
    ],
    from: 'Né de : mon année de service civique chez Adosen.',
  },
]

export const otherWorks = [
  'ConceptNeuro : jeu de société et livret pédagogique sur l’attention, la mémoire et les émotions, pour des équipes de vie scolaire',
  'Module « Vous avez dit vocation ? » : orientation de 17 étudiants, avec questionnaire d’évaluation',
  'Module « Apprendre à apprendre » : 3 séances pour des collégiens',
  'Outils d’animation sur la VARS (vie affective, relationnelle et sexuelle) : jeu des tabous et préjugés, visuels de contraception. Je les utilise pour introduire le sujet et faire participer les jeunes.',
]

export const method = {
  lead: 'Je m’intéresse en profondeur à des sujets que je ne maîtrise pas encore : je rencontre des professionnels et des personnes concernées, je croise les sources, puis je conçois.',
  steps: [
    ['Besoin', 'Comprendre la demande et le public'],
    ['Recherche', 'Sources croisées, rencontres'],
    ['Risques', 'Repérer où transmettre est vital'],
    ['Conception', 'Format adapté à chacun'],
    ['Animation', 'Intervenir en direct'],
    ['Évaluation', 'Questionnaires avant/après'],
  ],
  closing: 'Une approche inclusive, sans stéréotypes, ouverte à toutes les personnes quelles que soient leurs différences. Dans un monde connecté où l’attention se perd, la prévention et la formation doivent être sérieuses et accessibles à toutes et tous.',
}

// pos : cadrage de la photo dans la vignette (voir .pos-* dans global.css)
export const gallery = [
  { src: congres, w: 1000, h: 750, pos: 50, alt: 'Marine Abin lors d’un congrès sur la santé mentale des jeunes, à la Cité des Congrès de Nantes', caption: 'Intervention lors d’un congrès sur la santé mentale des jeunes · Cité des Congrès, Nantes' },
  { src: standPrevention, w: 750, h: 1000, pos: 30, alt: 'Marine Abin tenant un stand de prévention avec le Petit Théâtre Citoyen', caption: 'Tenue d’un stand de prévention' },
  { src: standSport, w: 1000, h: 750, pos: 55, alt: 'Stand de prévention sous une tente, lors d’une journée sur les discriminations et stéréotypes de genre dans le sport', caption: 'Animation d’un stand durant une journée sur les discriminations et stéréotypes de genre dans le sport' },
  { src: seanceClasse, w: 750, h: 1000, pos: 35, alt: 'Marine Abin écrivant au tableau lors d’une séance en classe', caption: 'Animation d’une séance en classe' },
  { src: petitTheatre, w: 750, h: 1000, pos: 25, alt: 'Marine Abin présentant le Petit Théâtre Citoyen, un outil pédagogique', caption: 'Présentation des outils pédagogiques que j’utilise : le Petit Théâtre Citoyen' },
  { src: atelierCartes, w: 750, h: 1000, pos: 60, alt: 'Atelier de prévention autour d’un jeu de cartes et d’illustrations', caption: 'Atelier de prévention autour d’un jeu de cartes' },
]
