import { preload } from "react-dom";
import KinshimaHome from "@/components/sites/kinshima/KinshimaHome";
import { assetUrl } from "@/lib/paths";

export default function Home() {
  preload(assetUrl("/sites/kinshima/hero-wallpaper.jpg"), {
    as: "image",
    fetchPriority: "high",
  });

  return <KinshimaHome />;
}
