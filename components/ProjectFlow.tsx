import type { Flow } from "@/lib/projects";

function Arrow() {
  return (
    <span
      className="mx-auto h-4 w-px bg-cyan-400/50 md:mx-0 md:h-px md:w-4 md:shrink-0 md:self-center"
      aria-hidden
    />
  );
}

/** Process diagram for a case study. Stacks vertically on phones. */
export function ProjectFlow({ flows, className = "" }: { flows: Flow[]; className?: string }) {
  return (
    <figure className={`rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 ${className}`}>
      <div className="space-y-6">
        {flows.map((flow, i) => (
          <div key={flow.label ?? i}>
            {flow.label && <p className="mb-3 text-sm font-medium text-zinc-300">{flow.label}</p>}
            <ol className="flex flex-col md:flex-row md:items-stretch">
              {flow.stages.map((stage, s) => (
                <li key={stage.title} className="flex flex-col md:min-w-0 md:flex-1 md:flex-row">
                  {s > 0 && <Arrow />}
                  <div className="flex-1 rounded-xl border border-white/10 bg-[#0f1523] p-3 md:min-w-0">
                    <p className="text-xs font-semibold text-cyan-300">{stage.title}</p>
                    <ul className="mt-2 space-y-1 text-xs leading-snug text-zinc-300">
                      {stage.boxes.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      <figcaption className="mt-4 text-xs text-zinc-400">
        Process diagram of this project, not a system screenshot.
      </figcaption>
    </figure>
  );
}

/** Small decorative version for cards; the full diagram is on the case-study page. */
export function ProjectFlowPreview({ flow }: { flow: Flow }) {
  return (
    <div
      className="mt-4 flex items-center rounded-xl border border-white/5 bg-[#0f1523] px-4 py-5"
      aria-hidden
    >
      {flow.stages.map((stage, s) => (
        <div key={stage.title} className={`flex items-center ${s > 0 ? "flex-1" : ""}`}>
          {s > 0 && <span className="h-px flex-1 bg-gradient-to-r from-indigo-400/60 to-cyan-400/60" />}
          <span className="flex flex-col gap-1">
            {stage.boxes.map((b) => (
              <span key={b} className="h-2.5 w-7 rounded-sm bg-gradient-to-r from-indigo-400 to-cyan-400 opacity-80 sm:w-9" />
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}
