"use client";

import { Action, Picture, imageSet } from "../shared";
import { KinshimaLink } from "../../KinshimaChrome";
import { ClanCarousel } from "../../ClanCarousel";

export function ClanLanding({ route }: { route: string }) {
  const clanBackgroundRoutes = {
    sek: "/la-ligue-kinshima/les-clans/seklan",
    enma: "/la-ligue-kinshima/les-clans/son-enma",
    arturok: "/la-ligue-kinshima/les-clans/arturok",
    otsuyu: "/la-ligue-kinshima/les-clans/o-tsuyujin",
    bragnir: "/la-ligue-kinshima/les-clans/bragnir",
  } as const;
  const clanBackgroundOverrides = {
    sek: "/sites/kinshima/clan-seklan-background.png",
    enma: "/sites/kinshima/clan-son-enma-background.png",
    arturok: "/sites/kinshima/clan-arturok-background.png",
    otsuyu: "/sites/kinshima/clan-otsuyujin-background.png",
    bragnir: "/sites/kinshima/clan-bragnir-background.png",
  } as const;
  const clans = [
    { title: "Les Chevaliers de Seklan", subtitle: "La noble Voie des lames et du duel", body: "Honneur et grandeur d'âme sont les qualités requises pour devenir un Chevalier de Seklan. Héritiers des Arts Martiaux Historiques Européens (AMHE), ces guerriers mènent le combat et leur vie selon les règles légendaires de la chevalerie avec un cœur et des bras de diamant.", crest: 6, href: "/la-ligue-kinshima/les-clans/seklan", color: "sek" },
    { title: "Les Moines de Son-Enma", subtitle: "La sage Voie des formes et de la maîtrise", body: "Une âme et un corps forgés par la recherche constante de la vérité, les Moines de Son Enma mènent une vie de discipline et de sagesse dans leur temple. La recherche de la perfection dans chaque mouvement et pensée fait d'eux les guerriers les plus sages de la Ligue.", crest: 7, href: "/la-ligue-kinshima/les-clans/son-enma", color: "enma" },
    { title: "Les Lutteurs d'Arturok", subtitle: "La Voie enracinée des luttes et de l'envol", body: "Leur puissance enracinée alliée à un cœur paisible fait des Lutteurs d'Arturok des guerriers inébranlables. Personne n'a jamais vu un de ces géants plier le genou face à un adversaire.", crest: 8, href: "/la-ligue-kinshima/les-clans/arturok", color: "arturok" },
    { title: "Les Ninjas d'O-Tsuyujin", subtitle: "La Voie abyssale des saisies et des flux", body: "Le secret de la puissance des Ninjas d'O-Tsuyujin vient de leur capacité à prendre la forme parfaite face à leur adversaire. Secrets et mystérieux, ces guerriers illustrent l'art d'utiliser la force d'autrui à leur propre profit.", crest: 9, href: "/la-ligue-kinshima/les-clans/o-tsuyujin", color: "otsuyu" },
    { title: "Les Combattants de Bragnir", subtitle: "La Voie enflammée du combat et du rythme", body: "Enflammés et endurants, les Combattants de Bragnir foncent vers la victoire sans avoir peur de prendre des dégâts. Un cœur festif et un corps incassable font de ces guerriers des camarades passionnés et victorieux.", crest: 10, href: "/la-ligue-kinshima/les-clans/bragnir", color: "bragnir" },
  ] as const;
  return (
    <div className="kp-clans-page">
      <section className="kp-clans-hero">
        <Picture route={route} index={4} className="kp-clans-hero-image" priority display />
        <Picture route={route} index={5} className="kp-clans-crest" decorative />
        <div><h1>Les clans de la Ligue Kinshima</h1><p>Les 5 clans de la Ligue Kinshima représentent différentes Voies, chacune incarnant un aspect unique de la maîtrise des arts martiaux et de leurs valeurs.</p><p>La Ligue Kinshima réunit ces clans pour garantir l&apos;équilibre et l&apos;harmonie sur la Voie, permettant à chaque guerrier d&apos;apprendre les uns des autres et de s&apos;élever.</p><Action href="#clan-list">Quel clan te correspond ?</Action></div>
      </section>
      <section className="kp-clan-list" id="clan-list">{clans.map((clan, index) => <article className={`kp-clan-row ${clan.color}${index % 2 ? " reverse" : ""}`} key={clan.title}><KinshimaLink className="kp-clan-crest-link" href={clan.href}><Picture route={route} index={clan.crest} className="kp-clan-crest" decorative /></KinshimaLink><div><KinshimaLink href={clan.href}><h2>{clan.title}</h2></KinshimaLink><h3>{clan.subtitle}</h3><p>{clan.body}</p></div></article>)}</section>
      <ClanCarousel
        items={clans.map((clan) => ({
          title: clan.title,
          href: clan.href,
          imageSrc: imageSet(route)[clan.crest]?.src ?? "",
          backgroundSrc: clanBackgroundOverrides[clan.color] ?? imageSet(clanBackgroundRoutes[clan.color])[7]?.src ?? "",
        }))}
      />
    </div>
  );
}
