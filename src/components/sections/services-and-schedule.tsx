
import FeatureCard from "@/components/ui/feature-card";
import BusinessHours from "@/components/ui/business-hours";

const cardsData = [
  {
    title: "Formación profesional",
    description:
      "Lorem ipsum dolor sit amet consectet adipissed do eiusmod tempor inc ididunt utidlabore.",
  },
  {
    title: "Servicios",
    description:
      "Lorem ipsum dolor sit amet consectet adipissed do eiusmod tempor inc ididunt utidlabore.",
  },
  {
    title: "Matrícula profesional",
    description:
      "Lorem ipsum dolor sit amet consectet adipissed do eiusmod tempor inc ididunt utidlabore.",
  },
];

export default function ServicesAndSchedule() {
  return (
    <section className="services-schedule-section">
      <div className="services-schedule-container">
        <div className="feature-cards-grid">
          {cardsData.map((card) => (
            <FeatureCard
              key={card.title}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>

        <div className="profile-schedule">
          <div className="profile-content">
            
            <h2 className="profile-title">
              Un camino personal que hoy se convierte en tu bienestar
            </h2>

            <p className="profile-description">
              Mi experiencia con los problemas de columna me permitió comprender de cerca lo que significa vivir con dolor y buscar respuestas para recuperar la calidad de vida. Ese camino despertó mi interés por la Kinesiología y Fisiatría y, posteriormente, por la quiropraxia, una disciplina que marcó un antes y un después en mi propia recuperación.
            </p>

            <p className="profile-description">
              Hoy, como Quiropráctico y Licenciado en Kinesiología y Fisiatría, pongo mi formación y experiencia al servicio de cada persona. Mi objetivo es brindarte una atención personalizada, acompañarte en el cuidado de tu columna vertebral y ayudarte a mejorar tu movilidad y calidad de vida.
            </p>

            <div className="profile-professional">
              {/*
              <div className="profile-avatar">
                <span>MC</span>
              </div>
              */}
              <div>
                <h3>Mauro Cantero</h3>
                <p>Quiropráctico y Licenciado en Kinesiología y Fisiatría</p>
              </div>
            </div>
          </div>
            <div className="">
              <img
                src="/images/inicio/perfil-mauro-uno.jpeg"
                alt="Mauro Cantero, Quiropráctico y Licenciado en Kinesiología y Fisiatría"
                className="profile-avatar-image"
              />
          </div>
          {/*
          <aside className="profile-hours">
            <BusinessHours phone="(+01) - 234 567 890" />
          </aside>
          */}
        </div>
      </div>
    </section>
  );
}