export type NewsItem = {
  id: number;
  section: string;
  title: string;
  summary: string;
  published: string;
};

export const leadNews: NewsItem = {
  id: 1,
  section: "Villavicencio",
  title: "Villavicencio avanza en proyectos para mejorar la movilidad",
  summary:
    "Una selección de iniciativas locales busca fortalecer la movilidad, el comercio y la vida cotidiana de la comunidad.",
  published: "Actualización editorial",
};

export const latestNews: NewsItem[] = [
  {
    id: 2,
    section: "Región",
    title: "El Meta impulsa iniciativas culturales para la comunidad",
    summary:
      "Organizaciones culturales presentan propuestas para acercar la agenda artística a los barrios.",
    published: "Hoy",
  },
  {
    id: 3,
    section: "Deportes",
    title: "El deporte local reúne a equipos de toda la región",
    summary:
      "Torneos comunitarios continúan fortaleciendo el encuentro deportivo y la participación juvenil.",
    published: "Hoy",
  },
  {
    id: 4,
    section: "Economía",
    title: "El sector empresarial local apuesta por nuevos servicios",
    summary:
      "Emprendedores regionales trabajan en alternativas digitales para ampliar su alcance.",
    published: "Ayer",
  },
];

export const popularNews = [
  "Agenda cultural del fin de semana",
  "Guía práctica para movilizarse por la ciudad",
  "Iniciativas comunitarias que transforman barrios",
];
