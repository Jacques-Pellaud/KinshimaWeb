"use client";

import page from "../../data/clans/son-enma";
import { ClanProfile } from "../ClanProfileTemplate";

export function SonEnmaPage() {
  return <ClanProfile route={page.route} page={page} />;
}
