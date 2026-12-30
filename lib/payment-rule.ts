/**
 * The structuring rule from the AML case study's SQL example:
 * flag an account with several payments just under the reporting limit within a few days.
 */

export const REPORTING_LIMIT = 10_000;

export type Payment = { day: number; amount: number };
export type Rule = {
  /** Smallest amount that counts as "just under the limit". */
  minAmount: number;
  /** Length of the period in days, counting the first day. */
  days: number;
  /** Payments needed in that period to flag the account. */
  count: number;
};

/** Same values as the SQL example. */
export const EXAMPLE_RULE: Rule = { minAmount: 8_000, days: 3, count: 3 };

/** The largest group of payments just under the limit that falls within the rule's period. */
export function largestGroup(payments: readonly Payment[], rule: Rule): Payment[] {
  const nearLimit = payments.filter((p) => p.amount >= rule.minAmount && p.amount < REPORTING_LIMIT);
  return nearLimit
    .map((first) => nearLimit.filter((p) => p.day >= first.day && p.day < first.day + rule.days))
    .reduce((largest, group) => (group.length > largest.length ? group : largest), []);
}

export function isFlagged(payments: readonly Payment[], rule: Rule): boolean {
  return largestGroup(payments, rule).length >= rule.count;
}
