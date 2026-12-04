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
};

export const prestations: Prestation[] = [
  {
    src: "/etages.webp",
    alt: "vue en hauteur de cages d'escaliers parisiennes",
    width: 750,
    height: 1000,
    title: "Entretien d'immeubles et de copropriétés",
    heroTitle: "Entretien d'immeubles",
    heroTitleSpan: "à Paris",
    descriptionCard:
      "Un hall impeccable, des escaliers qui respirent la propreté : c'est la première impression qu'offre votre immeuble à ses résidents et visiteurs.",
    slug: "entretien-immeubles-coproprietes",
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
  },

  {
    src: "/poubelles.webp",
    alt: "des conteneurs poubelles sortis sur la voie publique",
    width: 700,
    height: 336,
    title: "Sortie et rentrée de vos containers à ordures",
    heroTitle: "Sortie et rentrée",
    heroTitleSpan: "de vos poubelles",
    descriptionCard:
      "Nos équipes s'occupent de sortir et rentrer les poubelles de votre copropriété aux horaires prévus par la municipalité. Et vous, qui sort vos poubelles ?",
    slug: "sortie-de-poubelles",
  },
];
