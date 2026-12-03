"use client";

import page from "../../data/clans/seklan";
import { ClanProfile } from "../ClanProfileTemplate";

export function SeklanPage() {
  return <ClanProfile route={page.route} page={page} />;
}
