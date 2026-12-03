"use client";

import page from "../../data/clans/o-tsuyujin";
import { ClanProfile } from "../ClanProfileTemplate";

export function OTsuyujinPage() {
  return <ClanProfile route={page.route} page={page} />;
}
