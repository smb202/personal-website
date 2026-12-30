import type { Account } from "@/lib/payment-data";
import { isFlagged, largestGroup, REPORTING_LIMIT, type Rule } from "@/lib/payment-rule";

const WIDTH = 120;
const HEIGHT = 72;
const PAD_X = 5;
const DAYS = 30;
const BAR_WIDTH = 2.8;
/** Taller deposits run off the top of the chart. */
const TOP_AMOUNT = 12_000;

const x = (day: number) => PAD_X + ((day - 1) / DAYS) * (WIDTH - 2 * PAD_X);
const y = (amount: number) => HEIGHT - (amount / TOP_AMOUNT) * HEIGHT;

export function resultOf(account: Account, rule: Rule): string {
  const flagged = isFlagged(account.payments, rule);
  if (account.isSplitting) return flagged ? "Caught" : "Missed";
  return flagged ? "False alarm" : "Let through";
}

/** One account's deposits over a month, with the zone the rule looks at. */
export function AccountTile({ account, rule }: { account: Account; rule: Rule }) {
  const flagged = isFlagged(account.payments, rule);
  const isMistake = flagged !== account.isSplitting;
  const group = flagged ? largestGroup(account.payments, rule) : [];

  return (
    <li className={`border-2 bg-white ${isMistake ? "border-flag" : "border-transparent"}`} title={account.story}>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden className="block h-auto w-full">
        <rect x={0} width={WIDTH} y={y(REPORTING_LIMIT)} height={y(rule.minAmount) - y(REPORTING_LIMIT)} className="fill-series-rate/15" />
        {account.payments.map((p) => (
          <rect key={p.day} x={x(p.day)} y={y(p.amount)} width={BAR_WIDTH} height={HEIGHT - y(p.amount)} className={group.includes(p) ? "fill-navy" : "fill-muted/45"} />
        ))}
        <line x1={0} x2={WIDTH} y1={y(REPORTING_LIMIT)} y2={y(REPORTING_LIMIT)} strokeDasharray="4 3" className="stroke-ink" />
      </svg>
      <div className="border-t border-line px-1 pt-1.5 pb-2 sm:px-2 text-sm leading-snug">
        <p className="font-medium">{account.name}</p>
        <p className={isMistake ? "font-semibold text-series-inflation" : "text-muted"}>{resultOf(account, rule)}</p>
      </div>
    </li>
  );
}
