/** The demo's pretend sanctions list. Characters from novels, so no real person is on it. */
export const watchlist = [
  { name: "Pavel Chichikov", source: "Gogol, Dead Souls" },
  { name: "Ostap Bender", source: "Ilf and Petrov, The Twelve Chairs" },
  { name: "Rodion Raskolnikov", source: "Dostoevsky, Crime and Punishment" },
  { name: "Evgeny Bazarov", source: "Turgenev, Fathers and Sons" },
  { name: "Ilya Oblomov", source: "Goncharov, Oblomov" },
  { name: "Otabek Yusufbek", source: "Qodiriy, Bygone Days" },
  { name: "Mirzakarim Qutidor", source: "Qodiriy, Bygone Days" },
  { name: "Frank Cowperwood", source: "Dreiser, The Financier" },
] as const;

export const watchlistNames = watchlist.map((entry) => entry.name);

/** Payments to test the setting on. isListed is the right answer, set by hand. */
export const testNames: readonly { name: string; isListed: boolean }[] = [
  { name: "Павел Чичиков", isListed: true },
  { name: "Tschitschikow, Pawel", isListed: true },
  { name: "Pavel Čičikov", isListed: true },
  { name: "P. Chichikov", isListed: true },
  { name: "Остап Бендер", isListed: true },
  { name: "Ostap Benderr", isListed: true },
  { name: "Raskol'nikov, Rodion", isListed: true },
  { name: "Rodyon Raskolnikof", isListed: true },
  { name: "Jewgeni Basarow", isListed: true },
  { name: "Ilja Oblomow", isListed: true },
  { name: "Отабек Юсуфбек", isListed: true },
  { name: "Mirza Karim Kutidor", isListed: true },
  { name: "Frank Couperwood", isListed: true },
  { name: "Pavel Chirikov", isListed: false },
  { name: "Oscar Bender", isListed: false },
  { name: "Osip Benda", isListed: false },
  { name: "Roman Skolnikov", isListed: false },
  { name: "Evgeny Nazarov", isListed: false },
  { name: "Evgenia Lazareva", isListed: false },
  { name: "Ilya Obraztsov", isListed: false },
  { name: "Olya Oblova", isListed: false },
  { name: "Otabek Yusupov", isListed: false },
  { name: "Mirzakarim Qodirov", isListed: false },
  { name: "Frank Underwood", isListed: false },
  { name: "Franka Copperfield", isListed: false },
  { name: "Anna Schneider", isListed: false },
];
