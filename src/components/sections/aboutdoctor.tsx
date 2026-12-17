
import Image from "next/image";

const specialties = [
  "Ajuste de Columna Vertebral",
  "Prevención de Lesiones",
  "Quiropraxia Deportiva",
  "Posturología Clínica",
];

export default function AboutDoctor() {
  return (
    <section className="w-full bg-white px-6 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">

        {/* Fotografía del profesional */}
        <div className="flex justify-center">
          <div className="relative h-[400px] w-full max-w-[320px] overflow-hidden rounded-2xl sm:h-[450px] sm:max-w-[360px] md:h-[500px] md:max-w-[400px]">
            <Image
              src="/images/mauricio-cantero.jpg"
              alt="Dr. Mauricio Cantero, quiropráctico"
              fill
              sizes="(max-width: 768px) 90vw, 400px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Información profesional */}
        <div className="w-full">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4F9F34] sm:text-[13px]">
            Quiropráctico principal y fundador
          </span>

          <h2 className="mt-4 text-[32px] font-bold leading-tight text-[#1A3A5B] md:text-[44px]">
            Quiropráctico y Lic. en Kinesiología y Fisiatría Mauro Cantero
          </h2>

          <p className="mt-3 text-[14px] font-medium text-[#5A5A5A] md:text-base">
            Matrícula Profesional de Neuquén – MP NQN 1136
          </p>

          <div className="my-6 h-px w-full bg-[#eaeaea]" />

          <p className="text-[14px] leading-7 text-[#5A5A5A] md:text-base md:leading-8">
          Desde la adolescencia conviví con problemas de columna que me llevaron a atravesar una cirugía y realizar más de 120 sesiones de kinesiología.
          </p>
          <p className="text-[14px] leading-7 text-[#5A5A5A] md:text-base md:leading-8 mt-4">
          Sé lo que significa vivir con dolor, probar diferentes tratamientos y sentir la frustración de no encontrar la mejoría que uno espera.
          </p>
          <p className="text-[14px] leading-7 text-[#5A5A5A] md:text-base md:leading-8 mt-4">
          Esa experiencia me motivó a estudiar Kinesiología y Fisiatría en la Universidad Nacional de Entre Ríos, donde conocí la quiropraxia gracias a Ariel Rossetti, uno de mis profesores y posteriormente mi director de tesis.
          </p>
          <p className="text-[14px] leading-7 text-[#5A5A5A] md:text-base md:leading-8 mt-4">
          Fue en la quiropraxia donde encontré una herramienta que marcó una verdadera diferencia en mi recuperación. Esa experiencia personal despertó mi interés por esta profesión.
          </p>
          <p className="text-[14px] leading-7 text-[#5A5A5A] md:text-base md:leading-8 mt-4">
          En agosto de 2020 inicié mi camino profesional en la quiropraxia. Desde entonces, realicé dos formaciones en quiropraxia y adquirí experiencia trabajando junto a profesionales en Santa Fe y Neuquén.
          </p>
          <p className="text-[14px] leading-7 text-[#5A5A5A] md:text-base md:leading-8 mt-4">
          En enero de 2025 inicié mi proyecto propio y, el 13 de octubre de ese mismo año, inauguré mi consultorio actual en Neuquén.          
          </p>
          <p className="text-[14px] leading-7 text-[#5A5A5A] md:text-base md:leading-8 mt-4">
          Lo que comenzó como una búsqueda de respuestas a mi propio dolor se convirtió en una vocación: acompañar a otras personas a recuperar su movilidad y mejorar su calidad de vida.
          </p>

          <h3 className="mt-8 text-[20px] font-bold text-[#1A3A5B] md:text-2xl">
            Áreas de Especialización
          </h3>

          <div className="mt-5 flex flex-wrap gap-3">
            {specialties.map((specialty) => (
              <span
                key={specialty}
                className="rounded-full border border-[#eaeaea] bg-[#f8faf8] px-4 py-2 text-[12px] font-medium text-[#5A5A5A] sm:text-[13px]"
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}