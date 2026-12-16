
"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

const testimonials = [
  {
    name: "Gimena Fernanda Ortiz",
    comment:
      "Excelente atención! Fui por dolor lumbar y cervical constante y, después de un par de sesiones y siguiendo las recomendaciones de Mauro, disminuyó casi por completo el dolor e incluso mejoró muchísimo la calidad del sueño.",
    image: "/images/testimonio-1.jpg",
  },
  {
    name: "Jara Elías Cozzani",
    comment:
      "Increíble terapia. Llegué a las manos de Mauro, literal, con un dolor lumbar que no me permitía ni siquiera estar parado. Hoy estoy haciendo actividad física y vida normal.",
    image: "/images/testimonio-2.jpg",
  },
  {
    name: "Marisa Mendez",
    comment:
      "Resolví un dolor en mi hombro de varios meses y distintas prácticas. Profesionalismo y pasión por lo que hace con consejos para la vida cotidiana favoreciendo varios aspectos de nuestra salud con hábitos súper saludables.",
    image: "/images/testimonio-3.jpg",
  },
  {
    name: "Pela Troncoso",
    comment:
      "Agradezco haber llegado dónde Mauro, con trabajo y paciencia me pudo erradicar una contractura de años. Recomiendo su atención a todos los que veo o escucho que están con problemas!!! De 1 a 10, le doy 1000!!!",
    image: "/images/testimonio-3.jpg",
  },
  {
    name: "Mercedes Raguileo",
    comment:
      "Mauro es muy profesional, me ayudo con los dolores de espalda, sobre todo zona cervical y lumbar que me provocaba dolor en las piernas. Mi espalda se liberó. Lo recomiendo!!",
    image: "/images/testimonio-3.jpg",
  },
];

export default function Testimonials() {

    const carouselRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const interval = window.setInterval(() => {
        const firstCard = carousel.querySelector<HTMLElement>(
        ".testimonial-card"
        );

        if (!firstCard) return;

        const styles = window.getComputedStyle(carousel);
        const gap = parseFloat(styles.columnGap) || 0;
        const cardWidth = firstCard.offsetWidth + gap;

        const maxScroll =
        carousel.scrollWidth - carousel.clientWidth;

        if (maxScroll <= 5) return;

        if (carousel.scrollLeft >= maxScroll - 5) {
        carousel.scrollTo({
            left: 0,
            behavior: "smooth",
        });
        } else {
        carousel.scrollBy({
            left: cardWidth,
            behavior: "smooth",
        });
        }
    }, 3500);

    return () => window.clearInterval(interval);
    }, []);

  return (
    <section className="testimonials-section" id="testimonios">
      <header className="testimonials-header services-header">
        <span className="testimonials-eyebrow">
          TESTIMONIOS
        </span>

        <h2>Comentario de nuestros pacientes</h2>

        <div className="testimonials-separator">
          <img
            src="/images/logo-separador.png"
            alt=""
          />
        </div>

        <p>
          Conocé las experiencias de quienes confiaron en
          nosotros y compartieron su camino hacia un mayor
          bienestar.
        </p>
      </header>

      <div className="testimonials-carousel" ref={carouselRef}>
        {testimonials.map((testimonial, index) => (
          <article
            className="testimonial-card"
            key={`${testimonial.name}-${index}`}
          >
            <div className="testimonial-avatar">
              <Image
                src={testimonial.image}
                alt={`Foto de ${testimonial.name}`}
                width={100}
                height={100}
              />
            </div>

            <h3>{testimonial.name}</h3>

            <p>{testimonial.comment}</p>
          </article>
        ))}
      </div>
    </section>
  );
}