
import PageHero from "@/components/sections/PageHero";
import AboutDoctor from "@/components/sections/aboutdoctor";
import PhilosophyAndHours from "@/components/sections/philosophyandhours";
import MissionVision from "@/components/sections/MissionVision";
import OurValues from "@/components/sections/OurValues";
import FinalBanner from "@/components/sections/FinalBanner";

export default function QuienesSomosPage() {
  return (
    <main>
      <PageHero
        image="/images/div.st-hero.png"
        imageAlt="Equipo de Quiropraxia Mauro"
        eyebrow="ENTIENDO LO QUE SIGNIFICA VIVIR CON DOLOR"
        title="Sobre"
        titleHighlight="Mauro"
        description="Mi propia experiencia con los problemas de columna me llevó a buscar respuestas, formarme profesionalmente y dedicarme a acompañar a personas que, como yo, buscan recuperar su movilidad y calidad de vida."
      />
      <AboutDoctor />
      <PhilosophyAndHours />
      <MissionVision 
        leftTitle="Nuestra Misión"
        leftText="Contribuir a mejorar la salud y la calidad de vida de las personas a través del cuidado de la columna vertebral y el sistema nervioso, promoviendo una participación activa y consciente en el cuidado de su salud."
        rightTitle="Nuestra Visión"
        rightText="Ser un centro quiropráctico de referencia que inspire una nueva manera de comprender y cuidar la salud, promoviendo hábitos que permitan a las personas disfrutar de una vida más activa y plena."
      />

      <OurValues
        eyebrow="LOS VALORES QUE GUÍAN NUESTRA ATENCIÓN"
        title="Nuestros Valores"
        separatorImage="/images/logo-separador.png"
        separatorAlt="Separador visual de la sección"
        values={[
          {
            title: "Calidez humana",
            description:
              "Tratamos a cada persona con empatía, respeto y cercanía.",
            image: "/images/quienes-somos/icon-box-uno.png",
            imageAlt: "Calidez humana",
          },
          {
            title: "Formación continua",
            description:
              "Nos capacitamos constantemente para mejorar la calidad de nuestra atención.",
            image: "/images/quienes-somos/icon-box-uno.png",
            imageAlt: "Formación continua",
          },
          {
            title: "Honestidad",
            description:
              "Actuamos con transparencia y responsabilidad, respetando las necesidades de cada persona.",
            image: "/images/quienes-somos/icon-box-uno.png",
            imageAlt: "Honestidad",
          },
          {
            title: "Compromiso",
            description:
              "Nos involucramos en tu evolución y te acompañamos durante el proceso de cuidado de tu salud.",
            image: "/images/quienes-somos/icon-box-uno.png",
            imageAlt: "Compromiso",
          },
        ]}
      />

      <FinalBanner
        eyebrow="TU BIENESTAR ES NUESTRA PRIORIDAD"
        title="¿Listo para mejorar tu"
        titleSecondLine="calidad de vida?"
        description="Reserve su primera sesión de diagnóstico y comience"
        descriptionSecondLine="su camino hacia el bienestar sin dolor."
        buttonText="Reservar Turno"
        whatsappUrl="https://wa.me/549XXXXXXXXXX"
      />

    </main>
  );
}