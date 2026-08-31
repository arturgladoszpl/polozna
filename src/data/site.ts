export const site = {
  name: "Położna dla Ciebie",
  fullName: "Anna Plaskota-Gładosz - Położna dla Ciebie",
  tagline: "Położna, Certyfikowany Doradca Laktacyjny",
  phone: "513 692 281",
  phoneTel: "+48513692281",
  email: "kontakt@polozna.net",
  city: "Mielec (Podkarpackie)",
  address: "ul. Wyszyńskiego 4A/7, 39-300 Mielec",
  addressNote: "Centrum Medyczne Smoczka, gabinet nr 5",
  mapsUrl: "https://maps.app.goo.gl/siMucC1Sknxyfc8d6",
  mapsEmbedUrl: "https://www.google.com/maps?q=50.283868,21.466072&z=17&output=embed",
  hours: [
    { days: "poniedziałek - piątek", hours: "08:00 - 18:00" },
    { days: "sobota - niedziela", hours: "zamknięte" },
  ],
  social: {
    instagram: "https://www.instagram.com/poloznadlaciebie/",
    facebook: "https://www.facebook.com/polozna.net/",
  },
  medi3: {
    name: "Fundacja Medi3",
    url: "https://medi3.pl",
    note: "Partner w organizacji szkoły rodzenia refundowanej przez NFZ.",
    email: "fundacja@medi3.pl",
    phone: "881 489 851",
  },
} as const;

export type Partner = {
  name: string;
  url: string;
};

export const partners: Partner[] = [
  { name: "Baby Zdrój", url: "http://www.dietetyk24.com/" },
  { name: "Terapia Kobiet i Dzieci", url: "https://web.facebook.com/terapia.kobiet.i.dzieci/" },
  { name: "Dobra Mama", url: "http://dobra-mama.pl/" },
  { name: "Supermama Magazine", url: "http://magazynsupermama.pl/" },
  { name: "FizjoArt", url: "http://www.arturgladosz.pl" },
  { name: "ABC Alkoholu", url: "http://abcalkoholu.pl" },
  { name: "MumCo", url: "http://www.mumco.pl/" },
  { name: "Supertata Magazine", url: "http://www.magazynsupertata.pl/" },
];

export const usefulLinks = {
  grupaWsparcia: "https://www.facebook.com/groups/grupawsparciamielec/",
  medi3Sklep: "https://medi3.pl/sklep/",
  medi3Materialy: "https://medi3.pl/materialy-dla-pacjentow/",
};
