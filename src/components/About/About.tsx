import React, { useEffect, useState } from "react";
import "./About.css";
import backpack from "../../assets/CV1.png";
import ScrollReveal from "scrollreveal";

const About: React.FC = () => {
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    const sr = ScrollReveal({
      distance: "80px",
      duration: 2000,
      delay: 200,
    });

    sr.reveal(".about-content", { origin: "top" });
    sr.reveal(".about-img", { origin: "bottom" });
  }, []);

  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-img">
          <img src={backpack} alt="About" />
        </div>

        <div className="about-content">
          <h2 className="heading">
            Om <span>Meg</span>
          </h2>
          {/* <h3>Frontend Utvikler</h3> */}

          <p>
            Jeg er dataingeniør fra OsloMet med fullført hospitering i
            IKT-avdelingen i Utdanningsetaten (Osloskolen). Har praktisk
            erfaring innen IT-support, IT-drift, Citrix, nettverk og databaser,
            samt sertifisering i Microsoft Azure Fundamentals (AZ-900). Som
            person er jeg positiv, lærevillig og løsningsorientert, med stor
            interesse for teknologi og teknisk problemløsning.
          </p>

          {showMore && (
            <p>
              Gjennom tre måneders hospitering hos Osloskolen har jeg fått
              grunnleggende opplæring og praktisk erfaring innen 2. linje
              IKT-support, Citrix, nettverk og databaser. Arbeidet har også gitt
              innsikt i IT-infrastruktur, integrasjoner, sikkerhetskopiering med
              Veeam og teknisk dokumentasjon. Dataingeniørutdanningen ved
              OsloMet har gitt meg kompetanse innen C#, ASP.NET Core, React,
              TypeScript, JavaScript, Java, Vue.js, Vuetify, Spring Boot, SQL,
              MySQL, HTML og CSS. Bacheloroppgaven ble gjennomført i samarbeid
              med Norrøna, hvor vi utviklet en ny funksjon i det interne
              systemet «Insight» for visualisering og sammenligning av salgsdata
              per butikk. Har også praktisk erfaring med webutvikling gjennom
              egne og frivillige prosjekter: • NOR-senter
              (https://nor-senter.no/) – utvikling av webapplikasjon med React,
              TypeScript og Firebase. • Norway Portal
              (https://norwayportal.net/) – utvikling av nettside med WordPress
              og Blocksy. I tillegg har jeg erfaring med Shopify og WooCommerce,
              samt en bachelorgrad i geologi fra Universitetet i Damaskus,
              godkjent av NOKUT. Har flere års erfaring fra norsk arbeidsliv og
              norskferdigheter på B2-nivå. Er åpen for nye jobbmuligheter innen
              IT-konsulentarbeid, IT-support, IT-drift, applikasjonssupport og
              systemutvikling i Oslo og Akershus.
            </p>
          )}

          <button className="btn" onClick={() => setShowMore(!showMore)}>
            {showMore ? "Les mindre" : "Les mer"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
