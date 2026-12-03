"use client";

import { Action, Gallery, Picture, SectionTitle, imageSet } from "../shared";
import type { ClanPage } from "../../kinshima-pages";

export function ClanProfile({ route, page }: { route: string; page: ClanPage }) {
  const images = imageSet(route);
  const sekLanLayout = route.endsWith("/seklan");
  const crestIndex = sekLanLayout ? 6 : 5;
  const bannerIndex = sekLanLayout ? 7 : 6;
  const quoteImageIndex = sekLanLayout ? 8 : 7;
  const storyBackgroundIndex = sekLanLayout ? 9 : 8;
  const leagueCrestIndex = images.findIndex((image) => image.alt.includes("Blason_Kinishima__edited.png"));
  const leaderIndices = images.map((image, index) => ({ image, index })).filter(({ image }) => image.width >= 250 && image.width <= 330 && image.height >= 300 && image.y > 2200 && image.y < 3400).map(({ index }) => index);
  const lastLeader = Math.max(leaderIndices.at(-1) ?? 11, 11);
  const galleryIndices = images.map((image, index) => ({ image, index })).filter(({ image, index }) => index > lastLeader && image.width > 200 && image.height > 200).map(({ index }) => index);

  return (
    <div className="kp-clan-profile">
      <section className="kp-profile-hero">
        <Picture route={route} index={4} className="kp-profile-hero-photo" priority display />
        {sekLanLayout ? <Picture route={route} index={5} className="kp-profile-person" decorative /> : null}
        <div className="kp-profile-title"><h1>{page.title}</h1><p>{page.motto}</p><p>{page.translation}</p></div>
        <Picture route={route} index={crestIndex} className="kp-profile-crest" decorative />
      </section>
      <Picture route={route} index={bannerIndex} className="kp-profile-banner" decorative display />
      <section className="kp-clan-quote"><Picture route={route} index={quoteImageIndex} className="kp-clan-quote-image" decorative /><blockquote><p>« {page.quote} »</p><cite>— {page.quoteBy}</cite></blockquote></section>
      <section className="kp-clan-story"><Picture route={route} index={storyBackgroundIndex} className="kp-clan-story-bg" decorative /><p>{page.story[0]}</p><p>{page.story[1]}</p></section>
      <section className="kp-clan-leaders"><SectionTitle>{page.leaderTitle}</SectionTitle><div className="kp-leader-grid">{page.leaders.map((leader, index) => <article key={leader.name}><Picture route={route} index={leaderIndices[index] ?? leaderIndices[0] ?? 9} className="kp-leader-photo" /><div><h3>{leader.name}</h3><p>{leader.epithet}</p><small>{leader.years}</small></div></article>)}</div></section>
      <section className="kp-clan-gallery"><SectionTitle>Le clan en image :</SectionTitle><Gallery route={route} indices={galleryIndices} className="kp-masonry" /></section>
      <section className="kp-route-cta"><Picture route={route} index={leagueCrestIndex} className="kp-route-cta-crest" decorative /><Action href="/la-ligue-kinshima/les-clans">Découvre les autres Clans de la Ligue</Action></section>
    </div>
  );
}
