"use client";

import { useMemo, useState } from "react";
import { rankMatches } from "@/lib/name-matching";
import { testNames, watchlist, watchlistNames } from "@/lib/screening-data";
import { NameCheck } from "./NameCheck";
import { StrictnessPlot, type ScoredName } from "./StrictnessPlot";

const DEFAULT_LIMIT = 85;

function outcome({ isListed, score }: ScoredName, limit: number): string {
  const isFlagged = score >= limit;
  if (isListed) return isFlagged ? "Caught" : "Missed";
  return isFlagged ? "False alarm" : "Let through";
}

/** Lets visitors screen a name against a pretend list and see what a stricter or looser setting costs. */
export function NameScreening() {
  const [limit, setLimit] = useState(DEFAULT_LIMIT);
  const [useStandardSpelling, setUseStandardSpelling] = useState(true);

  const scored = useMemo<ScoredName[]>(
    () =>
      testNames.map((entry) => {
        const [closest] = rankMatches(entry.name, watchlistNames, useStandardSpelling);
        return { ...entry, score: closest.score, closest: closest.name };
      }),
    [useStandardSpelling],
  );

  return (
    <div className="min-w-0">
      <p className="max-w-2xl">
        The same name can be spelled many ways, so banks score how close two names are and flag anything above a
        limit. Try it on a pretend sanctions list of characters from novels.
      </p>

      <div className="mt-6 bg-panel p-5 sm:p-7">
        <NameCheck limit={limit} useStandardSpelling={useStandardSpelling} />
        <div className="mt-9 border-t border-line pt-7">
          <StrictnessPlot
            scored={scored}
            limit={limit}
            onLimitChange={setLimit}
            useStandardSpelling={useStandardSpelling}
            onStandardSpellingChange={setUseStandardSpelling}
          />
        </div>
      </div>

      <div className="mt-4 divide-y divide-line border-y border-line">
        <details>
          <summary className="cursor-pointer py-3 font-medium">How the score works</summary>
          <ol className="max-w-2xl list-decimal space-y-2 pb-5 pl-5">
            <li>Both names are written in one standard spelling. Cyrillic becomes Latin, and spellings such as Jewgeni and Yevgeny become the same word.</li>
            <li>The demo counts how many letters must be added, removed or replaced to turn one name into the other. This is called the Levenshtein distance.</li>
            <li>The score is the share of letters that did not need changing. It tries first name and surname in either order and keeps the better score.</li>
            <li>Unrelated names still score above zero, because they happen to share a few letters. Only a score at or above the limit counts as a match.</li>
          </ol>
        </details>
        <details>
          <summary className="cursor-pointer py-3 font-medium">The pretend sanctions list ({watchlist.length} names)</summary>
          <ul className="space-y-1 pb-5">
            {watchlist.map((entry) => (
              <li key={entry.name}>{entry.name} <span className="text-muted">({entry.source})</span></li>
            ))}
          </ul>
        </details>
        <details>
          <summary className="cursor-pointer py-3 font-medium">All {scored.length} test names and scores</summary>
          <div className="overflow-x-auto pb-5" tabIndex={0} role="region" aria-label="Test names and scores">
            <table className="w-full min-w-[34rem] text-left">
              <thead className="text-muted">
                <tr>
                  {["Test name", "Closest on the list", "Score", "Result"].map((heading) => (
                    <th key={heading} scope="col" className="py-2 pr-4 font-medium">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {scored.map((entry) => (
                  <tr key={entry.name} className="border-t border-line">
                    <th scope="row" className="py-2 pr-4 font-normal">{entry.name}</th>
                    <td className="py-2 pr-4">{entry.closest}</td>
                    <td className="py-2 pr-4 tabular-nums">{entry.score}</td>
                    <td className="py-2">{outcome(entry, limit)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
      <p className="mt-4 max-w-2xl text-sm text-muted">
        A small demo of the idea, separate from the project’s own code. It runs in your browser and nothing you type is
        sent or saved. Real screening also compares dates of birth, countries and other details.
      </p>
    </div>
  );
}
