type Step = { from: string; to: string; text: string };

export function FlowDiagram({
  steps,
  label,
}: {
  steps: Step[];
  label: string;
}) {
  return (
    <ol aria-label={label} className="w-full max-w-2xl">
      {steps.map(({ from, to, text }, index) => (
        <li key={text} className="group flex gap-4">
          <div className="flex flex-col items-center">
            <span
              aria-hidden
              className="grid size-8 shrink-0 place-items-center rounded-full border border-layer-security/50 bg-layer-security/10 font-mono text-sm text-layer-security"
            >
              {index + 1}
            </span>
            <span
              aria-hidden
              className="w-px flex-1 bg-border group-last:hidden"
            />
          </div>
          <div className="pb-6 group-last:pb-0">
            <p className="pt-1 font-medium">
              {from} <span aria-hidden>→</span>
              <span className="sr-only">to</span> {to}
            </p>
            <p className="mt-1 text-muted-foreground">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
