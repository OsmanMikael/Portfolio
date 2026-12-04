import React, { useEffect } from "react";
import "./Portfolio.css";
import nor from "../../assets/nor-senter.png";
import osman from "../../assets/osman-mikael.png";
import norway from "../../assets/norway-portal.png";
import ScrollReveal from "scrollreveal";

interface Project {
  title: string;
  description: string;
  image: string;
  link: string;
}

const Portfolio: React.FC = () => {
  const projects: Project[] = [
    {
      title: "Nor Senter",
      description:
        "Frivillig utvikling av en webapplikasjon for NOR-senter. Løsningen er utviklet med React og TypeScript som frontend og Firebase som backend.\b Teknologier: React, TypeScript og Firebase.",
      image: nor,
      link: "https://nor-senter.no/",
    },
    {
      title: "Osman Mikael",
      description:
        "Utvikling av en personlig, responsiv porteføljenettside som presenterer min utdanning, arbeidserfaring, tekniske kompetanse og utviklingsprosjekter.",
      image: osman,
      link: "https://osmanmikael.com/",
    },
    {
      title: "Norway Portal",
      description:
        "Eget webprosjekt utviklet med WordPress og Blocksy, med fokus på responsivt design, brukervennlighet og innholdshåndtering.\b Teknologier: WordPress og Blocksy.",
      image: norway,
      link: "https://norwayportal.net/",
    },
  ];

  useEffect(() => {
    const sr = ScrollReveal({
      distance: "80px",
      duration: 2000,
      delay: 200,
    });

    sr.reveal(".portfolio-content", { origin: "top" });
    sr.reveal(".portfolio-box", { origin: "bottom", interval: 200 });
  }, []);

  return (
    <section className="portfolio" id="portfolio">
      <div className="container">
        <h2 className="heading">
          Mine <span>Prosjekter</span>
        </h2>

        <div className="portfolio-content">
          {projects.map((project, index) => (
            <div className="portfolio-box" key={index}>
              <img src={project.image} alt={project.title} />

              <div className="portfolio-layer">
                <h4>{project.title}</h4>
                <p>{project.description}</p>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
