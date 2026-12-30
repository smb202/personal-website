import { useState } from "react";
import { rankMatches, standardizeName, tidyName } from "@/lib/name-matching";
import { watchlistNames } from "@/lib/screening-data";

const EXAMPLES = ["Павел Чичиков", "Jewgeni Basarow", "Evgeny Nazarov", "Anna Schneider"];
const SHOWN_MATCHES = 3;
const MAX_NAME_LENGTH = 60;

type NameCheckProps = { limit: number; useStandardSpelling: boolean };

/** One name against the list, with the closest entries and their scores. */
export function NameCheck({ limit, useStandardSpelling }: NameCheckProps) {
  const [name, setName] = useState(EXAMPLES[0]);
  const compared = useStandardSpelling ? standardizeName(name) : tidyName(name);
  const matches = rankMatches(name, watchlistNames, useStandardSpelling).slice(0, SHOWN_MATCHES);
  const isFlagged = matches[0].score >= limit;

  return (
    <div>
      <h3 className="text-xl font-semibold">Check a name</h3>
      <div className="mt-4 grid gap-x-10 gap-y-6 lg:grid-cols-2">
        <div>
          <label htmlFor="screened-name" className="font-medium">Name</label>
          <input
            id="screened-name"
            type="text"
            value={name}
            maxLength={MAX_NAME_LENGTH}
            autoComplete="off"
            spellCheck={false}
            onChange={(event) => setName(event.target.value)}
            className="mt-1.5 block h-12 w-full border border-muted bg-white px-3.5 text-lg"
          />
          <p className="mt-4 text-muted" id="example-names">Or pick an example</p>
          <ul aria-labelledby="example-names" className="mt-1 flex flex-wrap gap-x-5">
            {EXAMPLES.map((example) => (
              <li key={example}>
                <button type="button" onClick={() => setName(example)} className="text-link min-h-11 cursor-pointer">{example}</button>
              </li>
            ))}
          </ul>
        </div>

        <div role="status">
          {compared === "" ? (
            <p className="lg:pt-7">Type a name to compare it with the list.</p>
          ) : (
            <>
              <p className="text-lg font-semibold">
                {isFlagged ? `Flagged: close to ${matches[0].name}` : "Not flagged: no match on the list"}
              </p>
              <p className="text-muted wrap-anywhere">Read as “{compared}”. A match needs a score of {limit} or more.</p>
              <p className="mt-4 font-medium">Closest names on the list</p>
              <ul className="mt-2 space-y-3">
                {matches.map((match) => {
                  const isMatch = match.score >= limit;
                  return (
                    <li key={match.name} className={isMatch ? "" : "text-muted"}>
                      <div className="flex justify-between gap-4">
                        <span>{match.name}</span>
                        <span className="tabular-nums">
                          {isMatch ? <strong className="font-semibold">Match, {match.score}</strong> : `No match, ${match.score}`}
                        </span>
                      </div>
                      <div aria-hidden className="relative mt-1 h-2 bg-line">
                        <div
                          className={`h-full origin-left transition-transform ${isMatch ? "bg-flag" : "bg-muted/50"}`}
                          style={{ transform: `scaleX(${match.score / 100})` }}
                        />
                        <div className="absolute -inset-y-1 w-0.5 -translate-x-1/2 bg-ink" style={{ left: `${limit}%` }} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
