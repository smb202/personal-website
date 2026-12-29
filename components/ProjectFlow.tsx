import type { Flow } from "@/lib/projects";

function Connector() {
  return (
    <span
      className="mx-auto h-4 w-px bg-navy md:mx-0 md:mt-5 md:h-px md:w-4 md:shrink-0"
      aria-hidden
    />
  );
}

/** Process diagram drawn from the case study. Stacks vertically on phones. */
export function ProjectFlow({ flows, className = "" }: { flows: Flow[]; className?: string }) {
  return (
    <figure className={`bg-panel p-5 sm:p-7 ${className}`}>
      <div className="space-y-7">
        {flows.map((flow, i) => (
          <div key={flow.label ?? i}>
            {flow.label && <p className="mb-3 font-medium">{flow.label}</p>}
            <ol className="flex flex-col md:flex-row">
              {flow.stages.map((stage, s) => (
                <li key={stage.title} className="flex flex-col md:min-w-0 md:flex-1 md:flex-row">
                  {s > 0 && <Connector />}
                  <div className="flex-1 border-t-2 border-navy bg-paper p-3 md:min-w-0">
                    <p className="text-sm font-semibold text-navy">{stage.title}</p>
                    <ul className="mt-1.5 space-y-0.5 text-sm leading-snug text-muted">
                      {stage.boxes.map((box) => (
                        <li key={box}>{box}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      <figcaption className="mt-4 text-sm text-muted">
        Process diagram of the project, not a system screenshot.
      </figcaption>
    </figure>
  );
}
