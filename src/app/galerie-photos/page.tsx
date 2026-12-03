import type { Metadata } from "next";
import { KinshimaSiteFrame } from "@/components/sites/kinshima/KinshimaChrome";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
  title: "Galerie photos | Kinshima",
  description: "Retrouvez les photos des éditions Kinshima.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function GalleryPage() {
  return (
    <KinshimaSiteFrame>
      <GalleryClient />
    </KinshimaSiteFrame>
  );
}
