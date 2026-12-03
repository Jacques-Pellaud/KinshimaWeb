"use client";

import { Action, Picture, SectionTitle } from "../shared";
import { KinshimaImage } from "../../KinshimaImage";
import { AmnCarousel } from "../../AmnCarousel";

const amnPillars = [
  ["Immersion narrative", "Vivre une aventure porteuse de sens"],
  ["Leadership & responsabilisation", "Prendre des décisions, assumer les conséquences et montrer l'exemple"],
  ["Vie en communauté", "S'élever ensemble dans l'effort et la camaraderie"],
  ["Philosophie & conscience de soi", "Mieux se connaître pour savoir qui devenir"],
  ["Gamification et progression", "Progresser grâce à des défis clairs et valorisants"],
];

export function NarrativePage({ route }: { route: string }) {
  const details = [
    "Vivre une aventure dans un univers riche et cohérent, où chaque jeune peut devenir le héros de son histoire, explorer, expérimenter et progresser dans un cadre positif.",
    "Encourager chacun à prendre des décisions, des rôles, à mener des actions concrètes dans le groupe, et à faire l'expérience directe de son pouvoir d'agir.",
    "Grandir au contact des autres, tisser des liens forts, apprendre la coopération, et bénéficier d'une richesse d'expériences humaines et émotionnelles partagées.",
    "Développer la réflexion, apprendre à nommer ses émotions, découvrir d'autres manières de penser et de résoudre les problèmes, cultiver un regard lucide et apaisé sur soi-même.",
    "Introduire des mécanismes de progression, de quêtes et de reconnaissance pour renforcer la motivation, la clarté des objectifs et la valorisation de chaque effort.",
  ];
  const pillarPhotoIndices = [18, 19, 22, 24, 27];
  const pillarIconIndices = [17, 20, 21, 25, 26];
  const confidences = [
    ["Face à l’épreuve", "Développer la résilience : la capacité à se relever, à apprendre de la difficulté, à persévérer.", 29],
    ["En sa capacité d’agir", "Renforcer le pouvoir d’agir : savoir que l’on est capable de faire des choix, de progresser, d’influencer le réel.", 30],
    ["En sa propre valeur", "Vivre la valorisation : se sentir digne, important, reconnu pour ce que l’on est et ce que l’on apporte.", 31],
  ] as const;

  return (
    <div className="kp-narrative-page">
      <section className="kp-narrative-hero">
        <Picture route={route} index={4} className="kp-narrative-hero-image" priority display />
        <div><h1>Kinshima<br />&amp;<br />Les Arts Martiaux Narratifs</h1></div>
      </section>
      <section className="kp-narrative-callout">
        <Picture route={route} index={5} className="kp-narrative-callout-image" />
        <div><p>Kinshima : 3 projets d’arts martiaux narratifs pour les jeunes de 12 à 30 ans</p><Action href="/les-projets">Découvrir les projets</Action></div>
      </section>
      <section className="kp-narrative-intro">
        <Picture route={route} index={6} className="kp-wide-art" decorative />
        <div className="kp-narrative-title"><h2>Les Arts Martiaux Narratifs</h2><p>Enflammer sa confiance en soi par les arts martiaux, l’aventure et l’imaginaire.</p></div>
        <div className="kp-reading-panel"><p>Les Arts Martiaux Narratifs (AMN) sont une méthode de pratique des arts martiaux conjuguée à l’aventure (individuelle et collective) et à l’imaginaire. Par la création d’un univers propice à la recherche de soi, à l’expérimentation et à l’échange, ils permettent aux jeunes guerriers de prendre confiance en eux, en leur capacité d’agir ainsi qu’en leur capacité à vaincre dans l’adversité (résilience).</p><p>De ce fait, les AMN se placent également comme une proposition de solution face aux difficultés qui frappent la jeunesse (dépression et angoisse).</p><a href="https://www.public-health.ch/">Source : étude jeunesse</a></div>
      </section>
      <section className="kp-pillar-intro">
        <div className="kp-picture kp-pillar-banner">
          <KinshimaImage
            src="/sites/kinshima/subpages/177dbd49dd.jpg"
            alt=""
            fill
            sizes="100vw"
          />
        </div>
        <div className="kp-pillar-copy">
          <p>Les Arts Martiaux Narratifs se composent d’un socle : la pratique exigeante des arts martiaux auquel nous ajoutons 5 piliers : la vie en communauté, le leadership et la responsabilisation, la narration immersive, la gamification et la philosophie.</p>
        </div>
      </section>
      <AmnCarousel />
      <section className="kp-martial-base">
        <div><SectionTitle>Les arts martiaux : le socle des NMA</SectionTitle><p>Les arts martiaux ne sont pas un but en soi, mais un chemin : une Voie (Dō) au sens du Budō japonais, c’est-à-dire un parcours de transformation intérieure. Ils ne se limitent pas à la technique ou à la performance physique, mais engagent l’être dans sa globalité : corps, esprit et cœur. Marcher sur cette voie, c’est cultiver la présence, la rigueur, l’humilité et la responsabilité de ses actes — non seulement sur le tatami, mais dans la vie quotidienne.</p></div>
        <Picture route={route} index={10} className="kp-martial-photo" />
      </section>
      <section className="kp-amn-quote"><Picture route={route} index={11} className="kp-amn-quote-image" decorative /><blockquote>« Le Budô est une conception moderne qui vise une formation globale de l’homme, intellectuelle et physique, au travers des disciplines traditionnelles de combat. »<cite>— Kenji Tokitsu, Budô, le Ki et le sens du combat</cite></blockquote></section>
      <section className="kp-pillars-section">
        <SectionTitle>Les 5 Piliers des AMN</SectionTitle>
        <div className="kp-pillar-icons">{amnPillars.map(([title, caption], index) => <article key={title}><Picture route={route} index={12 + index} className="kp-pillar-icon" decorative /><span>0{index + 1}.</span><h3>{title}</h3><p>{caption}</p></article>)}</div>
        <div className="kp-pillar-details">{amnPillars.map(([title], index) => <article className={`kp-pillar-detail${index % 2 ? " reverse" : ""}`} key={title}><Picture route={route} index={pillarPhotoIndices[index]} className="kp-pillar-photo" /><div><Picture route={route} index={pillarIconIndices[index]} className="kp-pillar-detail-icon" decorative /><p className="kp-eyebrow">0{index + 1}.</p><h3>{title}</h3><p>{details[index]}</p></div></article>)}</div>
      </section>
      <Picture route={route} index={28} className="kp-full-banner" decorative display />
      <section className="kp-confidence-section"><SectionTitle>3 confiances développées par les AMN</SectionTitle><div>{confidences.map(([title, body, image]) => <article key={title}><Picture route={route} index={image} className="kp-confidence-bg" decorative /><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></section>
      <Picture route={route} index={32} className="kp-amn-transition-banner" decorative display />
      <section className="kp-enthusiasm"><Picture route={route} index={33} className="kp-enthusiasm-image" decorative /><div><h2>L&apos;enthousiasme pour la vie</h2><p>Par les Arts Martiaux Narratifs, nous souhaitons enflammer une génération de jeunes guerriers enthousiastes, valeureux et confiants dans l&apos;avenir !</p></div></section>
    </div>
  );
}
