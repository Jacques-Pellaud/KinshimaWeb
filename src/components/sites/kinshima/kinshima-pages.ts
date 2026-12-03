export type ClanPage = {
  route: string;
  title: string;
  role: string;
  motto: string;
  translation: string;
  quote: string;
  quoteBy: string;
  story: [string, string];
  leaderTitle: string;
  leaders: Array<{ name: string; epithet: string; years: string }>;
};

export type OrderPage = {
  route: string;
  title: string;
  subtitle: string;
  story: string[];
};

export const kinshimaPageTitles: Record<string, string> = {
  "/les-projets": "Les Projets | Kinshima",
  "/amn": "Arts Martiaux Narratifs | Kinshima",
  "/la-ligue-kinshima": "La Ligue Kinshima | Kinshima",
  "/la-ligue-kinshima/liguekinshima2026": "Ligue Kinshima 2026 | Kinshima",
  "/la-ligue-kinshima/les-clans": "Les Clans | Kinshima",
  "/la-ligue-kinshima/les-clans/seklan": "Seklan | Kinshima",
  "/la-ligue-kinshima/les-clans/arturok": "Arturok | Kinshima",
  "/la-ligue-kinshima/les-clans/bragnir": "Bragnir | Kinshima",
  "/la-ligue-kinshima/les-clans/o-tsuyujin": "O-Tsuyujin | Kinshima",
  "/la-ligue-kinshima/les-clans/son-enma": "Son-Enma | Kinshima",
  "/la-ligue-kinshima/les-ordres": "Les Ordres | Kinshima",
  "/la-ligue-kinshima/les-ordres/alfherjar": "Ordre Alfherjar | Kinshima",
  "/la-ligue-kinshima/les-ordres/seidrir": "Ordre Seidrir | Kinshima",
  "/la-ligue-kinshima/les-ordres/walfae": "Ordre Walfae | Kinshima",
  "/la-ligue-kinshima/guerriers-au-médaillon": "Guerriers au Médaillon | Kinshima",
  "/la-ligue-kinshima/les-hérauts": "Les Hérauts | Kinshima",
  "/indraz": "Indraz | Kinshima",
  "/la-compagnie-kinyobi": "La Compagnie Kinyobi | Kinshima",
  "/hugen": "Le Hugen | Kinshima",
};

export const kinshimaRoutes = Object.keys(kinshimaPageTitles);