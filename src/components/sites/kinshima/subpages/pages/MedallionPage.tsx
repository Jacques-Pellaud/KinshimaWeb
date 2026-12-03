"use client";

import { Picture, SectionTitle } from "../shared";

export function MedallionPage({ route }: { route: string }) {
  const masters = [
    ["Roan", "Pilier-des-Espoires", "Grand-maître, Général et fondateur de la Ligue"],
    ["Nicolas", "« Aestir » Rêve-d’Éclat", "Fondateur et Commandant de la Ligue"],
    ["Nathan", "Alchimiste-du-Mouvement", "Maître d’arme de la Ligue"],
  ];
  const elders = ["Romain — Mille-Keikos", "Romane — Coeur-de-Gêmes", "Joscha — Paix-des-Cimes", "Julian — Cascade-Sauvage", "Sezer — Feu-du-Ciel"];
  const warriors = ["Maxime — Sommet-d'Argent", "Tibo — Colonne-d'Acier", "Johan — Coeur-Etincelant", "Gaelle — Forme-d'Acier", "Rachelle — Cavalière-de-l'Aube", "Audrey — Conquérante-des-Falaises", "Mathilde — Éclat-de-Diamant", "Marianne — Fleur-d'Opale", "Ludovic — Racines-de-Géant", "Evan — Frène-Intrépide", "Nils — Noble-Chène", "Samuel — Forge-des-Falaises", "Abel — Œil-du-Typhon", "Jacques — Savoir-des-Abysses", "Ramon — Typhon-d'Otsuyujin", "Clément — Duel-des-Tempêtes", "Sylvan — Feu-d'Orfèvre", "Amélie — Coeur-Ardent", "Alexandra — Zenith-Cendré"];
  const introCards = [
    "Le Médaillon Kinshima est l’une des plus hautes décorations qu’un guerrier de la Ligue puisse recevoir. Lorsqu’un guerrier de la Compagnie Kinyobi s’est suffisamment investi pour que sa vertu et son niveau martial soient reconnus par le Conseil, un médaillon bleu frappé de la Croix Kinshima lui est décerné.",
    "Lors de la Cérémonie des Médaillons, le guerrier Kinyobi reçoit son médaillon ainsi qu’un « nom de guerrier Kinshima » symbolisant les valeurs qu’il a su incarner par son entraînement et son engagement.",
    "Les guerriers aux médaillons sont l’avant-garde de la Ligue, des modèles pour chaque jeune participant et Kinyobi. Ils rejoignent également un des trois Ordres et deviennent un successeur potentiel au chef de leur clan.",
  ];
  return <div className="kp-medallion-page"><section className="kp-medallion-hero"><Picture route={route} index={4} className="kp-medallion-hero-image" priority display /><Picture route={route} index={5} className="kp-medallion-mark" decorative /><h1>Les Guerriers au Médaillon</h1></section><section className="kp-medallion-intro">{introCards.map((text, index) => <article key={text}><Picture route={route} index={6 + index} className="kp-medallion-intro-image" /><p>{text}</p></article>)}</section><section className="kp-medallion-group kp-medallion-masters"><SectionTitle>Les Maîtres</SectionTitle><div>{masters.map(([name, title, body], index) => <article key={name}><Picture route={route} index={9 + index} className="kp-medallion-person" /><h3>{name}</h3><p>{title}</p><small>{body}</small></article>)}</div></section><section className="kp-medallion-group kp-medallion-elders"><SectionTitle>Les Doyens</SectionTitle><div>{elders.map((name, index) => <article key={name}><Picture route={route} index={12 + index} className="kp-medallion-person" /><h3>{name.split(" — ")[0]}</h3><p>{name.split(" — ")[1]}</p><small>Fondateur et premier chef de clan</small></article>)}</div></section><section className="kp-medallion-warriors"><SectionTitle>Les Guerriers</SectionTitle><div>{warriors.map((name, index) => { const [warriorName, warriorTitle] = name.split(" — "); return <article key={name}><Picture route={route} index={17 + index} className="kp-warrior-photo" /><p><strong>{warriorName}</strong><br /><span>{warriorTitle}</span></p></article>; })}</div></section></div>;
}
