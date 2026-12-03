import React, { useEffect } from "react";
import "./Services.css";
import ScrollReveal from "scrollreveal";
interface Service {
  icon: string;
  title: string;
  description: string;
}

const Services: React.FC = () => {
  const services: Service[] = [
    {
      icon: "fa-solid fa-code",
      title: "IT-support og IT-drift",
      description:
        "Grunnleggende opplæring og praktisk erfaring innen 2. linje IKT-support, Citrix, nettverk, IT-infrastruktur og teknisk dokumentasjon fra hospitering hos Osloskolen.",
    },
    {
      icon: "fa-solid fa-paint-roller",
      title: "System- og webutvikling",
      description:
        "Utvikling av brukervennlige webapplikasjoner med C#, ASP.NET Core, React, TypeScript og JavaScript. Praktisk erfaring med WordPress, Shopify og WooCommerce.",
    },
    {
      icon: "fa-solid fa-arrow-trend-up",
      title: "Skytjenester og databaser",
      description:
        "Sertifisert i Microsoft Azure Fundamentals (AZ-900). Kompetanse innen SQL, MySQL og Firebase, samt grunnleggende kjennskap til Microsoft 365 og Veeam.",
    },
  ];

  useEffect(() => {
    const sr = ScrollReveal({
      distance: "80px",
      duration: 2000,
      delay: 200,
    });

    sr.reveal(".services-container", { origin: "top" });
    sr.reveal(".service-box", { origin: "bottom", interval: 200 });
  }, []);

  return (
    <section className="services" id="services">
      <div className="container">
        <h2 className="heading">
          Mine <span>Tjenester</span>
        </h2>
        <div className="services-content">
          {services.map((service, index) => (
            <div className="service-box" key={index}>
              <i className={service.icon}></i>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
