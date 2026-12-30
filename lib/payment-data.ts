import type { Payment } from "./payment-rule";

export type Account = {
  name: string;
  story: string;
  /** The right answer, set by hand. */
  isSplitting: boolean;
  payments: readonly Payment[];
};

/** Pairs of day and amount, to keep the accounts below readable. */
const pay = (...pairs: [day: number, amount: number][]): Payment[] => pairs.map(([day, amount]) => ({ day, amount }));

/** Invented cash deposits over 30 days, at most one a day so each one shows as its own bar. */
export const accounts: readonly Account[] = [
  { name: "Three in a row", isSplitting: true, story: "Splits 29,000 into three deposits on three days.", payments: pay([8, 9500], [9, 9800], [10, 9700]) },
  { name: "Hidden", isSplitting: true, story: "Hides three large deposits among everyday ones.", payments: pay([2, 900], [6, 1500], [10, 1100], [12, 9000], [13, 9200], [14, 9100], [17, 1200], [20, 700], [26, 1300]) },
  { name: "Lower amounts", isSplitting: true, story: "Stays well under the limit with about 7,400 at a time.", payments: pay([15, 7400], [16, 7300], [17, 7500]) },
  { name: "Slow", isSplitting: true, story: "Waits four days between deposits.", payments: pay([4, 9400], [8, 9300], [12, 9500], [16, 9400]) },
  { name: "Only two", isSplitting: true, story: "Splits 19,700 into just two deposits.", payments: pay([5, 600], [19, 9900], [20, 9800]) },
  { name: "Mixed", isSplitting: true, story: "Varies the amounts between 8,200 and 8,700.", payments: pay([21, 8400], [22, 8700], [23, 8200]) },

  { name: "Restaurant", isSplitting: false, story: "Pays in its takings after each busy weekend.", payments: pay([5, 8300], [6, 8900], [7, 9100], [12, 7800], [13, 8600], [14, 9000], [19, 7100], [20, 8500], [26, 6900], [27, 8800]) },
  { name: "Charity run", isSplitting: false, story: "Pays in donations over one event weekend.", payments: pay([16, 9300], [17, 9600], [18, 8800]) },
  { name: "Phone shop", isSplitting: false, story: "Pays in 7,000 to 7,900 on most weekdays.", payments: pay([3, 7200], [4, 7600], [5, 7900], [10, 7300], [11, 7700], [12, 7100], [17, 7500], [18, 7800], [24, 7400], [25, 7200]) },
  { name: "Car dealer", isSplitting: false, story: "Sells a few used cars for cash.", payments: pay([7, 9200], [8, 8800], [15, 6400], [22, 9500]) },
  { name: "Farmer", isSplitting: false, story: "Sells at a market once a week.", payments: pay([4, 8500], [11, 8700], [18, 8300], [25, 8600]) },
  { name: "Flat sale", isSplitting: false, story: "One large deposit, above the limit, so it is reported anyway.", payments: pay([14, 14000]) },
  { name: "Bakery", isSplitting: false, story: "Pays in about 4,500 every week.", payments: pay([2, 4400], [9, 4600], [16, 4300], [23, 4700], [30, 4500]) },
  { name: "Market stall", isSplitting: false, story: "Small deposits several times a week.", payments: pay([3, 2100], [5, 2600], [8, 1900], [11, 2800], [14, 2200], [18, 2500], [21, 2000], [24, 2700], [28, 2300]) },
  { name: "Salary", isSplitting: false, story: "One payment a month.", payments: pay([28, 3200]) },
  { name: "Student", isSplitting: false, story: "A few small deposits from part-time work.", payments: pay([6, 400], [13, 450], [20, 380], [27, 420]) },
  { name: "Wedding", isSplitting: false, story: "Pays in cash gifts after the wedding.", payments: pay([10, 9000], [11, 5200], [13, 3100]) },
  { name: "Taxi driver", isSplitting: false, story: "Pays in fares twice a week.", payments: pay([2, 1200], [6, 1400], [9, 1300], [13, 1500], [16, 1100], [20, 1600], [23, 1300], [27, 1400]) },
];
