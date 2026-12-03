"use client";

import page from "../../data/orders/seidrir";
import { OrderProfile } from "../OrderProfileTemplate";

export function SeidrirPage() {
  return <OrderProfile route={page.route} page={page} />;
}
