"use client";

import "./subpages/styles";
import { ProjectOverview } from "./subpages/pages/ProjectsPage";
import { NarrativePage } from "./subpages/pages/NarrativePage";
import { ClanLanding } from "./subpages/pages/ClanLandingPage";
import { LeagueLanding } from "./subpages/pages/LeagueLandingPage";
import { OrdersLanding } from "./subpages/pages/OrdersLandingPage";
import { League2026 } from "./subpages/pages/League2026Page";
import { MedallionPage } from "./subpages/pages/MedallionPage";
import { HeraldsPage } from "./subpages/pages/HeraldsPage";
import { IndrazPage } from "./subpages/pages/IndrazPage";
import { CompanyPage } from "./subpages/pages/CompanyPage";
import { HugenPage } from "./subpages/pages/HugenPage";
import { SeklanPage } from "./subpages/pages/clans/SeklanPage";
import { ArturokPage } from "./subpages/pages/clans/ArturokPage";
import { BragnirPage } from "./subpages/pages/clans/BragnirPage";
import { OTsuyujinPage } from "./subpages/pages/clans/OTsuyujinPage";
import { SonEnmaPage } from "./subpages/pages/clans/SonEnmaPage";
import { AlfherjarPage } from "./subpages/pages/orders/AlfherjarPage";
import { SeidrirPage } from "./subpages/pages/orders/SeidrirPage";
import { WalfaePage } from "./subpages/pages/orders/WalfaePage";

export function KinshimaSubpage({ route }: { route: string }) {
  switch (route) {
    case "/les-projets": return <ProjectOverview route={route} />;
    case "/amn": return <NarrativePage route={route} />;
    case "/la-ligue-kinshima": return <LeagueLanding route={route} />;
    case "/la-ligue-kinshima/liguekinshima2026": return <League2026 route={route} />;
    case "/la-ligue-kinshima/les-clans": return <ClanLanding route={route} />;
    case "/la-ligue-kinshima/les-clans/seklan": return <SeklanPage />;
    case "/la-ligue-kinshima/les-clans/arturok": return <ArturokPage />;
    case "/la-ligue-kinshima/les-clans/bragnir": return <BragnirPage />;
    case "/la-ligue-kinshima/les-clans/o-tsuyujin": return <OTsuyujinPage />;
    case "/la-ligue-kinshima/les-clans/son-enma": return <SonEnmaPage />;
    case "/la-ligue-kinshima/les-ordres": return <OrdersLanding route={route} />;
    case "/la-ligue-kinshima/les-ordres/alfherjar": return <AlfherjarPage />;
    case "/la-ligue-kinshima/les-ordres/seidrir": return <SeidrirPage />;
    case "/la-ligue-kinshima/les-ordres/walfae": return <WalfaePage />;
    case "/la-ligue-kinshima/guerriers-au-m\u00e9daillon": return <MedallionPage route={route} />;
    case "/la-ligue-kinshima/les-h\u00e9rauts": return <HeraldsPage route={route} />;
    case "/indraz": return <IndrazPage route={route} />;
    case "/la-compagnie-kinyobi": return <CompanyPage route={route} />;
    case "/hugen": return <HugenPage route={route} />;
    default: return null;
  }
}
