
export type BlogBlock =
  | {
      type: "paragraph";
      text: string;
      bold?: string[];
    }
  | {
      type: "heading";
      text: string;
    }
  | {
      type: "image";
      src: string;
      alt: string;
      caption?: string;
    }
  | {
      type: "quote";
      text: string;
      author?: string;
    }
  | {
      type: "list";
      items: string[];
    };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  coverImage: string;
  coverAlt: string;
  content: BlogBlock[];
};

export const posts: BlogPost[] = [
  {
    slug: "beneficios-de-la-quiropraxia",
    title: "Los beneficios de la quiropraxia",
    excerpt:
      "Conocé más sobre la quiropraxia y su relación con el cuidado de la salud.",
    category: "Quiropraxia",
    date: "30/10/2026",
    coverImage: "/images/blog/portada-1.jpg",
    coverAlt: "Consulta de quiropraxia",

    content: [
      {
        type: "paragraph",
        text: "La quiropraxia es una profesión dedicada al cuidado de la columna vertebral y su relación con el sistema nervioso.",
        bold: ["columna vertebral", "sistema nervioso"],
      },
      {
        type: "paragraph",
        text: "Cada persona necesita una evaluación individual para conocer sus necesidades y determinar el abordaje correspondiente.",
      },
      {
        type: "image",
        src: "/images/blog/articulo-1.jpg",
        alt: "Evaluación profesional en consultorio",
      },
      {
        type: "heading",
        text: "La importancia de una evaluación personalizada",
      },
      {
        type: "paragraph",
        text: "Durante la consulta se consideran los antecedentes, las características y los objetivos de cada paciente.",
      },
      {
        type: "quote",
        text: "El cuidado de la salud comienza con una evaluación adecuada y un acompañamiento profesional.",
        author: "Dr. Mauricio Cantero",
      },
      {
        type: "heading",
        text: "¿Qué aspectos se tienen en cuenta?",
      },
      {
        type: "list",
        items: [
          "Antecedentes y necesidades individuales.",
          "Evaluación de la postura y el movimiento.",
          "Objetivos del plan de atención.",
        ],
      },
      {
        type: "image",
        src: "/images/blog/articulo-2.jpg",
        alt: "Atención profesional en consultorio",
        caption: "La atención se adapta a las necesidades de cada persona.",
      },
    ],
  },

  {
    slug: "importancia-de-la-postura",
    title: "La importancia de la postura",
    excerpt: "Conocé por qué es importante prestar atención a la postura.",
    category: "Salud y bienestar",
    date: "25/10/2026",
    coverImage: "/images/blog/miniatura-1.jpg",
    coverAlt: "Postura corporal",
    content: [
      {
        type: "paragraph",
        text: "La postura forma parte de nuestros movimientos y actividades cotidianas.",
      },
      {
        type: "heading",
        text: "Hábitos y movimiento",
      },
      {
        type: "paragraph",
        text: "Es importante mantener hábitos saludables y consultar con profesionales ante cualquier inquietud.",
      },
    ],
  },

  {
    slug: "cuidado-de-la-columna",
    title: "Consejos para cuidar la columna",
    excerpt: "Algunas recomendaciones para incorporar en la vida cotidiana.",
    category: "Bienestar",
    date: "20/10/2026",
    coverImage: "/images/blog/articulo-2.jpg",
    coverAlt: "Cuidado de la columna",
    content: [
      {
        type: "paragraph",
        text: "El movimiento, los hábitos cotidianos y el acompañamiento profesional son aspectos importantes del cuidado de la salud.",
      },
    ],
  },
];
