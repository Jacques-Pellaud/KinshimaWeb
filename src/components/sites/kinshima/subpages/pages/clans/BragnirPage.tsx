"use client";

import page from "../../data/clans/bragnir";
import { ClanProfile } from "../ClanProfileTemplate";

export function BragnirPage() {
  return <ClanProfile route={page.route} page={page} />;
}
