import assert from "node:assert/strict";
import { test } from "node:test";
import { accounts } from "./payment-data.ts";
import { EXAMPLE_RULE, isFlagged, largestGroup } from "./payment-rule.ts";

const mistakes = (rule: typeof EXAMPLE_RULE) => accounts.filter((a) => isFlagged(a.payments, rule) !== a.isSplitting);
const daily = [1, 2, 3].map((day) => ({ day, amount: 9000 }));

test("flags three payments just under the limit in three days", () => {
  assert.equal(isFlagged(daily, EXAMPLE_RULE), true);
});

test("counts the first day, so day 1 and day 4 are not within three days", () => {
  const spread = [1, 2, 4].map((day) => ({ day, amount: 9000 }));
  assert.equal(isFlagged(spread, EXAMPLE_RULE), false);
  assert.equal(isFlagged(spread, { ...EXAMPLE_RULE, days: 4 }), true);
});

test("includes the lowest amount and leaves out the limit itself", () => {
  const edge = [8000, 9999, 7999, 10_000].map((amount) => ({ day: 1, amount }));
  assert.deepEqual(largestGroup(edge, EXAMPLE_RULE).map((p) => p.amount), [8000, 9999]);
});

test("does not flag an account without payments", () => {
  assert.equal(isFlagged([], EXAMPLE_RULE), false);
});

test("the example rule makes both kinds of mistake", () => {
  assert.deepEqual(
    mistakes(EXAMPLE_RULE).map((a) => a.name),
    ["Lower amounts", "Slow", "Only two", "Restaurant", "Charity run"],
  );
});

test("no setting the visitor can choose is perfect", () => {
  for (let minAmount = 5000; minAmount <= 9500; minAmount += 500) {
    for (let days = 1; days <= 14; days++) {
      for (let count = 2; count <= 6; count++) assert.ok(mistakes({ minAmount, days, count }).length > 0);
    }
  }
});

test("each account has at most one payment a day", () => {
  assert.ok(accounts.every((a) => new Set(a.payments.map((p) => p.day)).size === a.payments.length));
});

test("account names are unique and days fall within the month", () => {
  assert.equal(new Set(accounts.map((a) => a.name)).size, accounts.length);
  assert.ok(accounts.every((a) => a.payments.every((p) => p.day >= 1 && p.day <= 30)));
});
