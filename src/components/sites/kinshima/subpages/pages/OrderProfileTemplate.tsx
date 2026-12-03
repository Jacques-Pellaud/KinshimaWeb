"use client";

import { Gallery, Picture, SectionTitle, imageSet } from "../shared";
import type { OrderPage } from "../../kinshima-pages";

export function OrderProfile({ route, page }: { route: string; page: OrderPage }) {
  const gallery = imageSet(route).map((image, index) => ({ image, index })).filter(({ image, index }) => index >= 6 && image.width > 500 && image.height > 250).map(({ index }) => index);
  return <div className="kp-order-profile"><section className="kp-order-profile-hero"><Picture route={route} index={4} className="kp-order-profile-mark" decorative priority display /><div><h1>{page.title}</h1><h2>{page.subtitle}</h2></div></section><Picture route={route} index={5} className="kp-order-feature" decorative display /><section className="kp-order-story"><SectionTitle>À propos de l&apos;ordre</SectionTitle>{page.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section><Gallery route={route} indices={gallery} className="kp-order-gallery" /></div>;
}
