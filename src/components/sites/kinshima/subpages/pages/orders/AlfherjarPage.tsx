"use client";

import page from "../../data/orders/alfherjar";
import { OrderProfile } from "../OrderProfileTemplate";

export function AlfherjarPage() {
  return <OrderProfile route={page.route} page={page} />;
}
