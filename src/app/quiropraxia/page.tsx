
import PageHero from "@/components/sections/PageHero";
import MissionVision from "@/components/sections/MissionVision";
import OurValues from "@/components/sections/OurValues";
import FinalBanner from "@/components/sections/FinalBanner";
import ChiropracticIntroduction from "@/components/sections/ChiropracticIntroduction";
import FamilyChiropractic from "@/components/sections/FamilyChiropractic";

export default function Quiropraxia() {
  return (
    <main>
        <PageHero
            image="/images/div.st-hero.png"
            imageAlt="Equipo de Quiropraxia Mauro"
            eyebrow="CONOCÉ LA QUIROPRAXIA"
            title="¿Qué es la"
            titleHighlight="quiropraxia?"
            description="La quiropraxia es una profesión de la salud dedicada al cuidado de la columna vertebral y su relación con el sistema nervioso."
        />
        <ChiropracticIntroduction
        eyebrow="CUIDADO NATURAL DE LA COLUMNA VERTEBRAL"
        title="Una mirada de la salud que va más allá del dolor"
        paragraphs={[
          "La quiropraxia parte de la premisa de que el cuerpo posee una capacidad natural de adaptación, autorregulación y recuperación.",
          "Desde esta perspectiva, el cuidado de la columna vertebral no se limita a aliviar molestias, sino que forma parte de una vida activa y plena.",
        ]}
        image="/images/que-es-la-quiropraxia/introduccion.jpg"
        imageAlt="Atención quiropráctica de la columna vertebral"
        />
        <MissionVision 
        leftTitle="El Ajuste Quiropráctico"
        leftText="Es un procedimiento de alta precisión, generalmente indoloro, que consiste en aplicar un movimiento de dirección y fuerza controladas sobre un segmento vertebral con restricción de movilidad.
                Puede realizarse con las manos, instrumentos específicos o camillas especialmente diseñadas.
                Adaptamos la técnica a tu edad y al estado de tu columna, priorizando siempre tu seguridad y comodidad."
        rightTitle="La columna vertebral y el sistema nervioso"
        rightText="El sistema nervioso dirige y regula las funciones del cuerpo, desde el movimiento hasta la digestión, el descanso y la actividad de nuestros órganos. 
        La columna vertebral protege estructuras fundamentales del sistema nervioso. Por eso, su cuidado forma parte de una visión integral de la salud, más allá del alivio del dolor."
        />

        <OurValues
        eyebrow="SENTITE MEJOR. MOVETE MEJOR. DISFRUTÁ MÁS"
        title="Beneficios de Cuidar su Columna"
        separatorImage="/images/logo-separador.png"
        separatorAlt="Separador visual de la sección"
        values={[
            {
            title: "Viví con menos dolor",
            description:
                "Realizá tus actividades cotidianas con mayor comodidad.",
            image: "/images/quienes-somos/icon-box-uno.png",
            imageAlt: "Compromiso con el bienestar de cada paciente",
            },
            { 
            title: "Recuperá tu libertad de movimiento",
            description:
                "Volvé a entrenar, trabajar y hacer las cosas que más te gustan.",
            image: "/images/quienes-somos/icon-box-uno.png",
            imageAlt: "Excelencia y formación profesional",
            },
            {
            title: "Disfrutá más de tu vida",
            description:
                "Buscá recuperar el bienestar que te permita descansar, compartir momentos en familia y disfrutar de cada día.",
            image: "/images/quienes-somos/icon-box-uno.png",
            imageAlt: "Integridad y confianza en la atención",
            },
            {
            title: "Recuperá la confianza en tu cuerpo",
            description:
                "Comprendé tu proceso de recuperación con una atención que te escucha, te orienta y te acompaña.",
            image: "/images/quienes-somos/icon-box-uno.png",
            imageAlt: "Bienestar y hábitos saludables",
            },
        ]}
        />

        <FamilyChiropractic
        eyebrow="CUIDADO PARA TODA LA FAMILIA"
        title="¿La quiropraxia es para vos?"
        subtitle="No necesitás sentir dolor para empezar a cuidar tu columna."
        paragraph="Así como cuidamos nuestra salud dental sin esperar a que aparezca una molestia, también podemos incorporar el cuidado de la columna vertebral como parte de nuestros hábitos saludables."
        listTitle="Cuidado en cada etapa de la vida"
        items={[
          "Adultos: para quienes buscan mantenerse activos y cuidar su columna frente a las exigencias laborales, deportivas y cotidianas.",
          "Adolescentes: durante el crecimiento, los cambios posturales y las exigencias del deporte y el uso prolongado de pantallas.",
          "Niños: para identificar tempranamente posibles dificultades de movilidad y postura, acompañando su crecimiento y desarrollo.",
        ]}
        image="/images/que-es-la-quiropraxia/familia.jpg"
        imageAlt="Atención quiropráctica para distintas etapas de la vida"
        />

        <FinalBanner
        eyebrow="TU BIENESTAR EMPIEZA ACÁ"
        title="Da el primer paso para sentirte mejor"
        titleSecondLine=""
        description="No deberías resignarte a vivir con dolor. Estamos para escucharte, orientarte y acompañarte."
        descriptionSecondLine=""
        buttonText="Reservar Turno"
        whatsappUrl="https://wa.me/549XXXXXXXXXX"
        />

    </main>
  );
}