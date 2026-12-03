"use client";

import { Gallery, Picture, SectionTitle } from "../shared";

export function IndrazPage({ route }: { route: string }) {
  const sections = [
    ["Un monde pour inspirer le nôtre", "Un bloc de matière froide flottait dans le néant. Puis surgit une étoile, Hagaline. Ses rayons atteignent la planète et l'entourent d'un cocon : la Mer des Mille Nuages. Dans ses couches lumineuses vivent les Éclats-Célestes, dont les cinq plus puissants représentent les éléments et, guidés par Alfanos, forment Indraz et donnent naissance aux animaux."],
    ["Alfanos le créateur", "Guidés par Alfanos, les Éclats-Célestes majeurs font naître les créatures et l'harmonie d'Indraz. Le monde devient le théâtre d'une lutte entre les forces qui protègent la lumière et celles qui veulent plonger la planète dans l'ombre."],
    ["La guerre des idéaux et la chute du paon", "Indraz est une planète d'harmonie. Alors que six Éclats-Célestes règnent dans la lumière, six autres élargissent les ombres : Lokia, le Paon de l'Illusion et les cinq Porteurs d'Extinction. Alfanos et les cinq Éclats-Célestes les combattent et gagnent. Lokia tombe sur Indraz et ses plumes se répartissent sur la planète."],
    ["La procession des astres", "Après la Guerre des Idéaux, la Mer des Mille Nuages est fracturée et ne peut plus contenir la puissance des Éclats-Célestes. Alfanos descend alors sur Indraz et les cinq éléments se créent un corps humain. Les Éclats deviennent des êtres incarnés dans la matière."],
    ["Les cinq éclats-célestes majeurs", "Les cinq Éclats-Célestes majeurs représentent les éléments et les Voies qui façonnent l'univers d'Indraz."],
    ["Les cinq nations martiales", "Les nations d'Indraz portent chacune une tradition, une philosophie et un art de combattre. Leurs guerriers perpétuent l'équilibre du monde et transmettent leur savoir aux nouvelles générations."],
  ];
  const imageIndices = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
  return <div className="kp-indraz-page"><section className="kp-indraz-hero"><Picture route={route} index={4} className="kp-indraz-hero-image" priority display /><div><h1>Le monde d&apos;Indraz</h1><p>Un monde pour inspirer le nôtre</p></div></section><section className="kp-indraz-story">{sections.map(([title, body], index) => <article className={`kp-indraz-row${index % 2 ? " reverse" : ""}`} key={title}><Picture route={route} index={imageIndices[index]} className="kp-indraz-image" /><div><h2>{title}</h2><p>{body}</p></div></article>)}</section><section className="kp-indraz-gallery"><SectionTitle>Explorez l&apos;univers d&apos;Indraz</SectionTitle><Gallery route={route} indices={imageIndices.slice(6)} className="kp-masonry" /></section></div>;
}
