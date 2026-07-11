export type RecipeCard = {
  id: string;
  tab: string; // short index-tab label
  kicker: string; // handwritten corner note
  title: string;
  body: string[];
  doodle: "octopus" | "stove" | "boat" | "sprig" | "fish" | "phone";
  meta?: string; // small pinned note, e.g. phone or place
};

export const CARDS: RecipeCard[] = [
  {
    id: "dobrodosli",
    tab: "Dobro došli",
    kicker: "kartica 1",
    title: "Stari Nanini",
    body: [
      "Ime smo ponijeli od naših starih nanini — generacija baka čiji su recepti, pisani rukom i pamćeni napamet, ostali čuvani u ovoj kamenoj kući u uskoj uličici Prvića Luke.",
      "Iznutra je konoba pomalo kao mali muzej: kamen i drvo, stari alat i predmeti iz vremena kad se na otoku živjelo drukčije — svaki komad ima svoju priču.",
    ],
    doodle: "sprig",
  },
  {
    id: "kuhinja",
    tab: "Kuhinja",
    kicker: "kartica 2",
    title: "Iz bakine kuhinje",
    body: [
      "Kuhamo onako kako se na otoku uvijek kuhalo — bez žurbe, od onoga što more i vrt daju. Na stolu se nađu pohana hobotnica i dimljeni pršut od tune, riba i lignje s gradela.",
      "Peku — od ribe, lignji ili mesa, janjetinu i svinjetinu ispod peke — pripremamo na najavu, najbolje dan ranije, po starom običaju polaganog pečenja ispod sača.",
    ],
    doodle: "octopus",
  },
  {
    id: "ambijent",
    tab: "Ambijent",
    kicker: "kartica 3",
    title: "Kamen, drvo, vatra",
    body: [
      "Enterijer je izrezbaren u kamenu i drvu, s tradicionalnim ognjištem koje je nekad grijalo cijelu kuću. Naokolo su posložene sitnice iz prošlosti — alat, posuđe, uspomene naslagane godinama.",
      "Sjeda se za stol kao kod none, ne u restoranu — konobe ovakve na otoku sve je teže naći.",
    ],
    doodle: "stove",
  },
  {
    id: "otok",
    tab: "Otok Prvić",
    kicker: "kartica 4",
    title: "Otok bez automobila",
    body: [
      "Prvić je malen otok nasuprot Vodica i Šibenika, s dva ribarska sela — Prvić Lukom i Šepurinama — i bez ijednog automobila. Do konobe se dolazi pješice ili brodom, uz zvuk mora umjesto motora.",
      "Otok se naziva i Faustovim otokom — po Faustu Vrančiću, renesansnom polihistoru koji je ovdje proveo djetinjstvo i ovdje je pokopan, poznatom po ranoj skici leta zvanoj Homo Volans.",
    ],
    doodle: "boat",
  },
  {
    id: "za-stolom",
    tab: "Za stolom",
    kicker: "kartica 5",
    title: "Prije dolaska",
    body: [
      "Za peku i posebna jela najava dan ranije je dobrodošla — priprema traje, a mi ne žurimo. Ostala jela služimo bez čekanja, po dnevnoj ponudi mora i vrta.",
      "Do Prvića Luke stiže se trajektom ili taxi-brodom iz Vodica ili Šibenika; konobu ćete naći u jednoj od uskih uličica iznad mola.",
    ],
    doodle: "fish",
  },
  {
    id: "kontakt",
    tab: "Kontakt",
    kicker: "kartica 6",
    title: "Rezervacije",
    body: [
      "Za rezervaciju stola ili najavu peke nazovite nas — javljamo se rado, na dalmatinski način, bez žurbe.",
      "Prvić Luka, otok Prvić — Šibensko-kninska županija.",
    ],
    doodle: "phone",
    meta: "+385 22 448 105",
  },
];
