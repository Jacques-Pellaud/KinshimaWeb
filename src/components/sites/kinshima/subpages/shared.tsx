"use client";

import type { CSSProperties } from "react";
import { assetUrl } from "@/lib/paths";
import { KinshimaImage } from "../KinshimaImage";
import pageImageManifest from "../page-image-manifest.json";
import { KinshimaLink } from "../KinshimaChrome";

type Media = (typeof pageImageManifest)[keyof typeof pageImageManifest];
type MediaImage = Media["images"][number];

export function imageSet(route: string): MediaImage[] {
  return pageImageManifest[route as keyof typeof pageImageManifest]?.images ?? [];
}

export function Picture({
  route,
  index,
  className,
  priority = false,
  decorative = false,
  display = false,
}: {
  route: string;
  index: number;
  className: string;
  priority?: boolean;
  decorative?: boolean;
  display?: boolean;
}) {
  const image = imageSet(route)[index];
  if (!image) return null;

  return (
    <div
      className={`kp-picture ${className}${display ? " kp-display-background" : ""}`}
      style={display ? { "--kp-display-image": `url("${assetUrl(image.src)}")` } as CSSProperties : undefined}
    >
      <KinshimaImage
        alt={decorative ? "" : image.alt}
        fill
        priority={priority}
        sizes="(max-width: 760px) 100vw, 100vw"
        src={image.src}
      />
    </div>
  );
}

export function SectionTitle({ eyebrow, children }: { eyebrow?: string; children: string }) {
  return (
    <header className="kp-section-title">
      {eyebrow ? <p className="kp-eyebrow">{eyebrow}</p> : null}
      <h2>{children}</h2>
    </header>
  );
}

export function Action({ children, href }: { children: string; href: string }) {
  return <KinshimaLink className="kp-action" href={href}>{children}</KinshimaLink>;
}

export function Gallery({ route, indices, className = "" }: { route: string; indices: number[]; className?: string }) {
  return (
    <div className={`kp-gallery ${className}`}>
      {indices.map((index) => <Picture key={index} route={route} index={index} className="kp-gallery-image" />)}
    </div>
  );
}
