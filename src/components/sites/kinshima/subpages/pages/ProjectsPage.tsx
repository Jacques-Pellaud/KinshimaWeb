"use client";

import { Action, Picture, SectionTitle } from "../shared";

export function ProjectOverview({ route }: { route: string }) {
  const projects = [
    {
      title: "La Ligue Kinshima",
      body: "Un camp annuel de trois jours où plus de 80 participants se rassemblent pour pratiquer les arts martiaux et réaliser des quêtes épiques. Répartis en clan, chaque guerrier vit une aventure personnelle et collective exigeante, immersive et inspirante.",
      image: 8,
      href: "/la-ligue-kinshima",
      action: "Rejoignez la Ligue",
    },
    {
      title: "L'univers d'Indraz",
      body: "Un univers narratif fantasy inspiré par les guerriers de Kinshima afin de transmettre la philosophie des arts martiaux et d'inspirer les nouvelles générations. Romans, contes, visual novel ou encore jeu de rôle : Indraz a pour projet de se développer sur tous les supports narratifs.",
      image: 9,
      href: "/indraz",
      action: "Embarquer pour Indraz",
    },
    {
      title: "La compagnie Kinyobi",
      body: "Un groupe de jeunes passionnés, engagés dans l’apprentissage de divers arts martiaux. À travers des cours hebdomadaires, ils partagent techniques et savoirs, s'affrontent lors de défis et duels ou cultivent leur force intérieure.",
      image: 10,
      href: "/la-compagnie-kinyobi",
      action: "Rencontrez la Compagnie",
    },
  ] as const;
  const team = [
    ["Muzzetto Nicolas", "Créateur et directeur"],
    ["Morand Roan", "Directeur technique et responsable admin/support"],
    ["Servajan Romain", "Responsable des projets et chef de la Compagnie Kinyobi"],
    ["Pellaud Jacques", "Assistant exécutif et développeur de projets"],
    ["Gaspoz Nathan", "Responsable cours martiaux"],
  ];

  return (
    <div className="kp-projects-page">
      <section className="kp-projects-hero">
        <Picture route={route} index={4} className="kp-projects-hero-image" priority display />
        <div className="kp-project-hero-logos">
          {[5, 6, 7].map((index) => <Picture key={index} route={route} index={index} className="kp-project-logo" decorative />)}
        </div>
        <div className="kp-projects-intro">
          <h1>Nos Projets</h1>
          <p>Kinshima est la bannière sous laquelle sont créés différents projets d&apos;arts martiaux narratifs. À ce jour, trois grandes aventures se lient dans l&apos;univers Kinshima : le camp d&apos;arts martiaux narratifs La Ligue Kinshima, l&apos;univers fantasy Indraz et le groupe d&apos;entraînement la Compagnie Kinyobi.</p>
        </div>
      </section>

      <section className="kp-project-list" aria-label="Les projets Kinshima">
        {projects.map((project, index) => (
          <article className={`kp-project-row${index % 2 ? " reverse" : ""}`} key={project.title}>
            <div className="kp-project-number">0{index + 1}</div>
            <div className="kp-project-copy">
              <h2>{project.title}</h2>
              <p>{project.body}</p>
              <Action href={project.href}>{project.action}</Action>
            </div>
            <Picture route={route} index={project.image} className="kp-project-row-image" decorative />
          </article>
        ))}
      </section>

      <Picture route={route} index={11} className="kp-project-team-banner" decorative display />
      <section className="kp-team-section">
        <SectionTitle>Notre équipe</SectionTitle>
        <div className="kp-team-grid">
          {team.map(([name, role], index) => (
            <article className="kp-team-card" key={name}>
              <Picture route={route} index={12 + index} className="kp-team-photo" />
              <h3>{name}</h3>
              <p>{role}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="kp-quote-feature">
        <Picture route={route} index={17} className="kp-quote-photo" decorative />
        <blockquote>
          <p>« Inspiré par de jeunes élèves d&apos;arts martiaux, je crée des lieux dans lesquels ils pourront s&apos;enflammer et montrer leur vraie nature : celle de jeunes guerriers capables d&apos;embraser le monde ! »</p>
          <cite>— Aestir</cite>
        </blockquote>
        <Picture route={route} index={18} className="kp-quote-side-photo" decorative />
      </section>
      <Picture route={route} index={19} className="kp-project-bio-banner" decorative display />

      <section className="kp-bio-list">
        {[
          ["Nicolas", "Créateur et directeur Kinshima", "Professeur d'arts martiaux, officier de carrière et passionné de littérature. Avec Kinshima je souhaite offrir à tous une structure permettant l'élévation personnelle et la valorisation des jeunes générations à travers l'exigence des arts martiaux et la force inspirante des récits épiques."],
          ["Roan", "Directeur technique et responsable admin/support", "Nous créons des univers imaginaires, bien réels !"],
          ["Romain", "Responsable des projets et chef de la Compagnie Kinyobi", "Professeur d’arts martiaux et passionné de sport, je dirige la Compagnie Kinyobi qui est l’un des cœurs de Kinshima et souhaite inspirer les plus jeunes par l’exemple."],
          ["Jacques", "Assistant exécutif et développeur de projets", "Jeune professeur d'arts martiaux, étudiant en chimie et passionné de technologies, je suis déterminé à redonner toute mon énergie au projet passionnant qui a transformé ma vie. Mon parcours me permet d'allier connaissances techniques et discipline martiale, deux domaines qui m'inspirent chaque jour à repousser mes limites et à m'engager pour les autres."],
          ["Nathan", "Responsable cours martiaux", "Il transmet son énergie et sa passion pour les arts martiaux au sein de Kinshima."],
        ].map(([name, role, body], index) => (
          <article className={`kp-bio-row${index % 2 ? " reverse" : ""}`} key={name}>
            <Picture route={route} index={20 + index} className="kp-bio-photo" />
            <div><h2>{name}</h2><h3>{role}</h3><p>{body}</p></div>
          </article>
        ))}
      </section>

      <section className="kp-volunteers">
        <Picture route={route} index={25} className="kp-volunteer-mark" decorative />
        <div><h2>Un grand merci à tous nos bénévoles !</h2><p>Il n’y a pas de grandes batailles sans cuisines bouillonnantes, infirmières de choc, maîtres forgerons et bâtisseurs. Les bénévoles sont les rouages cachés qui permettent à la Ligue de fonctionner.</p></div>
      </section>
      <section className="kp-photographer">
        <h2>Notre photographe d&apos;exception :</h2>
        <p>Pauline Mandrin</p>
        <a href="https://paulinemandrinphotographe.ch/">Contact : site internet</a>
        <a href="https://www.instagram.com/paulinemandrinphotographe/">Instagram</a>
      </section>
      <section className="kp-project-footer-logo"><Picture route={route} index={26} className="kp-project-footer-mark" decorative /></section>
    </div>
  );
}
