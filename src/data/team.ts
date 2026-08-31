export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  specs: string[];
  bio: string;
  bioMore?: string;
  photo?: string;
  highlight?: boolean;
};

export const team: TeamMember[] = [
  {
    slug: "anna-plaskota-gladosz",
    name: "Anna Plaskota-Gładosz",
    role: "Położna · CDL",
    specs: ["Opieka okołoporodowa", "Porada laktacyjna", "Szkoła rodzenia", "Terapia blizny po cesarce"],
    bio: "Magister położnictwa, specjalistka pielęgniarstwa ginekologiczno-położniczego, Certyfikowany Doradca Laktacyjny. V-ce Prezes Fundacji Medi3, gdzie odpowiada za kompleksową opiekę kobiet.",
    bioMore: "Doświadczenie zdobywała w lubelskich szpitalach, warszawskim żłobku, Szpitalu Specjalistycznym Pro-Familia w Rzeszowie, szpitalu w Staszowie, Copernicusie - Szpitalu Wojewódzkim w Gdańsku, a także pracując jako położna środowiskowa w Gdyni. Kładzie nacisk na edukację i profilaktykę, wspiera karmienie naturalne i towarzyszy w odnajdywaniu instynktu macierzyńskiego. Marzy o utworzeniu domu narodzin z kompleksową opieką okołoporodową.",
    photo: "anna-plaskota-gladosz.jpg",
    highlight: true,
  },
  {
    slug: "magdalena-golba",
    name: "Magdalena Golba",
    role: "Położna",
    specs: ["Wizyty patronażowe", "Porada laktacyjna", "Chustonoszenie"],
    bio: "Położna z dużym doświadczeniem w pracy w środowisku, w trakcie kursu na Certyfikowanego Doradcę Laktacyjnego. Edukator ds. laktacji, certyfikowany doradca noszenia dzieci w chustach i nosidłach miękkich.",
    bioMore: "Opiekuje się pacjentkami w Gabinecie Położnej Środowiskowej w Połańcu, przygotowuje pacjentki w ramach edukacji przedporodowej oraz przeprowadza wizyty patronażowe ze szczególnym wsparciem okresu laktacji. Towarzyszy podczas domowych narodzin.",
    photo: "magdalena-golba.jpg",
  },
];
