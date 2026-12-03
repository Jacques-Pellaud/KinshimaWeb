"use client";

import page from "../../data/clans/arturok";
import { ClanProfile } from "../ClanProfileTemplate";

export function ArturokPage() {
  return <ClanProfile route={page.route} page={page} />;
}
