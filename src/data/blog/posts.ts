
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
    slug: "nacimiento-y-salud",
    //slug: "que-relación-tiene-tu-nacimiento-con-tu-salud-actual",
    title: "¿Qué relación tiene tu nacimiento con tu salud actual?",
    excerpt:
      "Descubrí por qué los antecedentes de tu nacimiento e infancia pueden ser importantes para comprender tu historia física.",
    category: "Quiropraxia",
    date: "11/12/2026",
    coverImage: "/images/blog/portada-1.jpg",
    coverAlt: "Consulta de quiropraxia",

    content: [
      {
        type: "heading",
        text: "El nacimiento: una historia que tu cuerpo no olvida",
        //bold: ["columna vertebral", "sistema nervioso"],
      },
      {
        type: "paragraph",
        text: "¿Alguna vez te preguntaron cómo fue tu nacimiento? ¿Sufrís dolores cervicales, mareos, dolores de cabeza o te cuesta lograr un descanso reparador? Quizás hayas buscado respuestas en tu postura, el estrés o tus actividades cotidianas, pero ¿y si hay algo en tu historia que todavía no tuviste en cuenta?",
        bold: ["¿Alguna vez te preguntaron cómo fue tu nacimiento?", "¿Sufrís dolores cervicales, mareos, dolores de cabeza o te cuesta lograr un descanso reparador?", "¿y si hay algo en tu historia que todavía no tuviste en cuenta?"],
      },
      {
        type: "heading",
        text: "1. Todo comienza mucho antes de lo que recordamos",
      },
      {
        type: "paragraph",
        text: "Durante el nacimiento, el cuerpo del bebé experimenta fuerzas de compresión, tracción, flexión y rotación, mientras su columna vertebral y su sistema nervioso todavía se encuentran en desarrollo.",
      },
      {
        type: "paragraph",
        text: "Elisabet Bonshoms, en su libro Quiropráctica, nos invita a considerar el nacimiento como un acontecimiento importante en nuestra historia física.",
        bold: ["Elisabet Bonshoms", "Quiropráctica"],
      },
      {
        type: "paragraph",
        text: "¿Y durante la infancia? Una caída de la cuna, desde los brazos de un adulto o un golpe importante en la cabeza son acontecimientos que quizás ni siquiera recordamos.",
        bold: ["¿Y durante la infancia?"],
      },      
      {
        type: "paragraph",
        text: "Estos antecedentes comenzaron a cobrar especial importancia en mi práctica profesional.",
      },
      {
        type: "image",
        src: "/images/blog/articulo-1.jpg",
        alt: "Evaluación profesional en consultorio",
      },
      {
        type: "heading",
        text: "2. Un patrón que se repite en el consultorio",
      },
      {
        type: "paragraph",
        text: "En más de cinco años de práctica quiropráctica, he observado ciertos patrones en adolescentes y adultos jóvenes que presentan:",
      },
      {
        type: "list",
        items: [
          "Dolores y tensión cervical.",
          "Mareos y dolores de cabeza recurrentes.",
          "Sueño superficial o poco reparador.",
          "Ansiedad y dificultades para relajarse.",
          "Problemas de equilibrio y, en algunos casos, vértigo."
        ],
      },
      {
        type: "paragraph",
        text: "Durante la evaluación, encuentro con frecuencia restricciones de movilidad cervical superior y tensión en la musculatura del cuello.",
      },
      {
        type: "paragraph",
        text: "Al preguntarles sobre su nacimiento e infancia, aparecen antecedentes como:",
      },
      {
        type: "list",
        items: [
          "Cordón umbilical alrededor del cuello.",
          "Partos prolongados o complicados.",
          "Nacimientos mediante fórceps.",
          "Cesáreas de urgencia.",
          "Fracturas de clavícula durante el nacimiento.",
          "Caídas o golpes importantes durante la infancia."
        ],
      },
      {
        type: "quote",
        text: "Estas observaciones despertaron mi interés por conocer mejor la historia de cada paciente, aunque no permiten establecer una relación directa de causa y efecto.",
        author: "Quiropráctico y Lic. Mauro Cantero",
      },
      {
        type: "heading",
        text: "3. ¿Por qué es importante la región cervical superior?",
      },
      {
        type: "paragraph",
        text: "En la unión entre la cabeza y la columna vertebral encontramos tres estructuras fundamentales: el occipital, el atlas (C1) y el axis (C2).",
        bold: ["el occipital", "el atlas (C1)", "el axis (C2)"],
      },
      {
        type: "paragraph",
        text: "Esta región posee numerosos receptores sensoriales que informan al cerebro sobre la posición y el movimiento de la cabeza. Esta información contribuye al control de la postura, la coordinación y el equilibrio.",
      },
      {
        type: "heading",
        text: "4. ¿Qué dice la ciencia?",
      },
      {
        type: "list",
        items: [
          "Abraham Towbin (1969): investigó las lesiones neurológicas durante el nacimiento.",
          "Chaturvedi y colaboradores (2018): documentaron lesiones asociadas a traumatismos durante el parto.",
          "Julia Treleaven (2024): describió la importancia de la información sensorial cervical para la postura, la coordinación y el equilibrio.",
        ],
      },
      {
        type: "heading",
        text: "5. Quizás haya una parte de tu historia que todavía no conozcas",
      },
      {
        type: "paragraph",
        text: "Preguntales a tus padres o familiares:",
      },
      {
        type: "list",
        items: [
          "¿Cómo fue mi nacimiento?",
          "¿Hubo alguna complicación durante el parto?",
          "¿Sufrí alguna caída o golpe importante durante mi infancia?",
        ],
      },
      {
        type: "paragraph",
        text: "Tal vez descubras antecedentes que nunca habías considerado.",
      },
      {
        type: "heading",
        text: "Tu historia merece ser escuchada",
      },
      {
        type: "paragraph",
        text: "Sabemos lo frustrante que puede ser convivir con molestias y no encontrar respuestas.",
      },
      {
        type: "paragraph",
        text: "Por eso, durante nuestra primera visita no solo evaluamos tu columna vertebral. También escuchamos tu historia, buscamos comprender cómo te sentís y te orientamos sobre los pasos a seguir.",
      },
      {
        type: "paragraph",
        text: "Porque tu historia no comienza el día en que empezaste a sentir dolor.",
        bold: ["Porque tu historia no comienza el día en que empezaste a sentir dolor."],
      },
      {
        type: "paragraph",
        text: "Reservá tu primera visita.",
        bold: ["Reservá tu primera visita."],
      },
      {
        type: "image",
        src: "/images/blog/articulo-2.jpg",
        alt: "Atención profesional en consultorio",
        caption: "La atención se adapta a las necesidades de cada persona.",
      },
      {
        type: "paragraph",
        text: "Sobre el autor: Mauro Cantero. Quiropráctico y Lic. en Kinesiología y Fisiatría. M.P. Neuquén 1136",
        bold: ["Sobre el autor: Mauro Cantero. Quiropráctico y Lic. en Kinesiología y Fisiatría. M.P. Neuquén 1136"],
      },
      {
        type: "paragraph",
        text: "Referencias bibliográficas",
        bold: ["Referencias bibliográficas"],
      },
      {
        type: "list",
        items: [
          "Bonshoms, E. (2006). Quiropráctica. Editorial Paidós. Páginas 96–101.",
          "Towbin, A. (1969). Latent spinal cord and brain stem injury in newborn infants. Developmental Medicine & Child Neurology.",
          "Chaturvedi, A., et al. (2018). Mechanical birth-related trauma to the neonate: An imaging perspective. Insights into Imaging.",
          "Treleaven, J. (2024). Clinical recognition of the role of the cervical spine in signs and symptoms of altered sensorimotor control. Musculoskeletal Science and Practice."
        ],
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
