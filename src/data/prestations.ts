type Prestation = {
  src: string;
  alt: string;
  width: number;
  height: number;
  title: string;
  heroTitle: string;
  heroTitleSpan: string;
  descriptionCard: string;
  slug: string;
  detailDescription: string;
  includedItems: string[];
};

export const prestations: Prestation[] = [
  {
    src: "/hall.webp",
    alt: "Hall d'entrée d'un immeuble avec un sol en damier",
    width: 1086,
    height: 1448,
    title: "Entretien d'immeubles et de copropriétés",
    heroTitle: "Entretien d'immeubles",
    heroTitleSpan: "à Paris",
    descriptionCard:
      "Un hall impeccable, des escaliers qui respirent la propreté : c'est la première impression qu'offre votre immeuble à ses résidents et visiteurs.",
    slug: "entretien-immeubles-coproprietes",
    detailDescription:
      "Nous prenons soin des parties communes de votre immeuble, du hall d'entrée aux paliers. La fréquence des passages et les tâches à effectuer sont définies selon les besoins de votre copropriété, en lien avec le syndic ou le gardien.",
    includedItems: [
      "Dépoussiérage et lavage des halls d'entrée",
      "Entretien des escaliers et des paliers",
      "Nettoyage des ascenseurs et des surfaces vitrées",
      "Entretien des cours intérieures et des passages",
      "Nettoyage des vitrages des parties communes",
      "Nettoyage des poignées, interrupteurs et rampes",
    ],
  },

  {
    src: "/salon.webp",
    alt: "Intérieur d'un de nos salons de coiffure que nous nettoyons",
    width: 700,
    height: 525,
    title: "Nettoyage de bureaux et locaux professionnels",
    heroTitle: "Votre espace de travail",
    heroTitleSpan: "au quotidien",
    descriptionCard:
      "Avoir un local professionnel impeccable est primordial, que ce soit parce que vous y recevez des clients ou pour travailler dans de bonnes conditions.",
    slug: "bureaux-locaux-professionnels",
    detailDescription:
      "Bureaux, commerces ou salons de coiffure : chaque lieu possède ses habitudes et ses contraintes. Nous adaptons l'entretien à votre activité et organisons nos passages pour préserver la propreté de vos locaux tout en limitant la gêne pour vos équipes et vos clients.",
    includedItems: [
      "Aspiration et lavage des sols",
      "Dépoussiérage des surfaces accessibles",
      "Nettoyage des bureaux et du mobilier",
      "Entretien des sanitaires et des espaces de pause",
      "Vidage des corbeilles et remplacement des sacs",
      "Nettoyage des poignées et des points de contact",
    ],
  },

  {
    src: "/poubelles1.webp",
    alt: "Conteneurs de tri et d'ordures ménagères dans un local poubelles",
    width: 1000,
    height: 750,
    title: "Sortie et rentrée de vos containers à ordures",
    heroTitle: "Sortie et rentrée",
    heroTitleSpan: "de vos poubelles",
    descriptionCard:
      "Nos équipes s'occupent de sortir et rentrer les poubelles de votre copropriété aux horaires prévus par la municipalité. Et vous, qui sort vos poubelles ?",
    slug: "sortie-de-poubelles",
    detailDescription:
      "Nous assurons la sortie et la rentrée des conteneurs de votre copropriété selon les horaires de collecte. Les passages sont organisés de manière à ce que les poubelles soient présentées à la collecte, puis remises à leur emplacement après le ramassage par le service des éboueurs.",
    includedItems: [
      "Sortie des conteneurs aux horaires convenus",
      "Présentation au point de collecte prévu",
      "Rentrée des conteneurs après le ramassage",
      "Remise en place dans le local poubelles",
    ],
  },
];
