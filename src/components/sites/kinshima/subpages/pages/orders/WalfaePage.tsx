"use client";

import page from "../../data/orders/walfae";
import { OrderProfile } from "../OrderProfileTemplate";

export function WalfaePage() {
  return <OrderProfile route={page.route} page={page} />;
}
