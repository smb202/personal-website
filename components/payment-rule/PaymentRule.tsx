"use client";

import { useState } from "react";
import { DemoStats } from "@/components/DemoStats";
import { accounts } from "@/lib/payment-data";
import { EXAMPLE_RULE, isFlagged, largestGroup, REPORTING_LIMIT, type Rule } from "@/lib/payment-rule";
import { AccountTile, resultOf } from "./AccountTile";

const formatAmount = (amount: number) => amount.toLocaleString("en-GB");
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

const CONTROLS: { key: keyof Rule; label: string; min: number; max: number; step: number; format: (n: number) => string }[] = [
  { key: "minAmount", label: "Smallest amount", min: 5000, max: 9500, step: 500, format: formatAmount },
  { key: "days", label: "Within how many days", min: 1, max: 14, step: 1, format: (n) => plural(n, "day") },
  { key: "count", label: "Payments needed", min: 2, max: 6, step: 1, format: String },
];

const splitting = accounts.filter((a) => a.isSplitting);
const innocent = accounts.filter((a) => !a.isSplitting);

/** Lets visitors change the structuring rule and see whom it catches, misses and wrongly flags. */
export function PaymentRule() {
  const [rule, setRule] = useState<Rule>(EXAMPLE_RULE);
  const caught = splitting.filter((a) => isFlagged(a.payments, rule)).length;
  const falseAlarms = innocent.filter((a) => isFlagged(a.payments, rule)).length;
  const isExample = CONTROLS.every(({ key }) => rule[key] === EXAMPLE_RULE[key]);
  const resultText = `${caught} of ${splitting.length} caught, ${plural(falseAlarms, "false alarm")}`;

  return (
    <div className="min-w-0">
      <p className="max-w-2xl">
        Cash deposits of {formatAmount(REPORTING_LIMIT)} or more are reported in this example, so some people split a
        large sum into smaller ones. The rule looks for that. It starts with the same settings as the SQL above. Can
        you catch everyone without stopping an innocent customer?
      </p>

      <div className="mt-6 bg-panel p-5 sm:p-7">
        <div className="grid gap-x-10 gap-y-4 lg:grid-cols-3">
          {CONTROLS.map(({ key, label, min, max, step, format }) => (
            <div key={key}>
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor={`rule-${key}`} className="font-medium">{label}</label>
                <span aria-hidden className="font-semibold whitespace-nowrap tabular-nums">{format(rule[key])}</span>
              </div>
              <input
                id={`rule-${key}`}
                type="range"
                min={min}
                max={max}
                step={step}
                value={rule[key]}
                aria-valuetext={`${format(rule[key])}: ${resultText}`}
                onChange={(event) => setRule({ ...rule, [key]: Number(event.target.value) })}
                className="range-slider"
              />
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setRule(EXAMPLE_RULE)}
          disabled={isExample}
          className="text-link min-h-11 cursor-pointer disabled:cursor-default disabled:text-muted disabled:no-underline"
        >
          Reset to the SQL settings
        </button>

        <DemoStats
          stats={[
            { label: "Caught", value: `${caught} of ${splitting.length}` },
            { label: "Missed", value: splitting.length - caught },
            { label: "False alarms", value: falseAlarms },
          ]}
        />

        {[
          { title: "Splitting a large sum", members: splitting },
          { title: "Innocent customers", members: innocent },
        ].map(({ title, members }) => (
          <div key={title} className="mt-7">
            <h3 className="font-sans font-semibold">{title}</h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 min-[22rem]:grid-cols-3 sm:gap-3 lg:grid-cols-6">
              {members.map((account) => <AccountTile key={account.name} account={account} rule={rule} />)}
            </ul>
          </div>
        ))}

        <p className="mt-5 max-w-2xl text-sm text-muted">
          Each bar is one deposit during a month. The dashed line is the {formatAmount(REPORTING_LIMIT)} limit. Bars
          that end in the blue band count towards the rule, and dark bars triggered it. An amber frame marks a mistake.
        </p>
      </div>

      <details className="mt-4 border-y border-line">
        <summary className="cursor-pointer py-3 font-medium">All {accounts.length} accounts explained</summary>
        <div className="overflow-x-auto pb-5" tabIndex={0} role="region" aria-label="Accounts and results">
          <table className="w-full min-w-[40rem] text-left">
            <thead className="text-muted">
              <tr>
                {["Account", "What is going on", "Most payments in the period", "Result"].map((heading) => (
                  <th key={heading} scope="col" className="py-2 pr-4 align-bottom font-medium">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {accounts.map((account) => (
                <tr key={account.name} className="border-t border-line align-top">
                  <th scope="row" className="py-2 pr-4 font-normal">{account.name}</th>
                  <td className="py-2 pr-4">{account.story}</td>
                  <td className="py-2 pr-4 tabular-nums">{largestGroup(account.payments, rule).length}</td>
                  <td className="py-2 whitespace-nowrap">{resultOf(account, rule)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
      <p className="mt-4 max-w-2xl text-sm text-muted">
        Invented accounts and amounts, not results from the project. In practice a flag is only a reason for someone to
        look closer.
      </p>
    </div>
  );
}
