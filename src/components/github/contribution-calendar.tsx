import type { GitHubData } from "@/lib/github";

const CELL = 13;

export function ContributionCalendar({
  calendar,
}: {
  calendar: NonNullable<GitHubData["calendar"]>;
}) {
  const { weeks, totalContributions } = calendar;
  const max = Math.max(
    1,
    ...weeks.flatMap((week) =>
      week.contributionDays.map((day) => day.contributionCount),
    ),
  );
  const label = `${totalContributions} contributions in the last year`;
  return (
    <figure className="rounded-2xl border bg-card p-5 sm:p-6">
      <figcaption className="mb-4 font-medium">{label}</figcaption>
      <div
        className="overflow-x-auto"
        tabIndex={0}
        role="group"
        aria-label="Contribution calendar"
      >
        <svg
          role="img"
          aria-label={label}
          viewBox={`0 0 ${weeks.length * CELL} ${7 * CELL}`}
          className="w-full min-w-160"
        >
          {weeks.map((week, x) =>
            week.contributionDays.map(({ date, contributionCount }) => (
              <rect
                key={date}
                x={x * CELL}
                y={new Date(date).getUTCDay() * CELL}
                width={CELL - 3}
                height={CELL - 3}
                rx="2"
                className={contributionCount ? "fill-layer-data" : "fill-muted"}
                opacity={
                  contributionCount
                    ? 0.35 + 0.65 * Math.sqrt(contributionCount / max)
                    : 1
                }
              >
                <title>{`${contributionCount} on ${date}`}</title>
              </rect>
            )),
          )}
        </svg>
      </div>
    </figure>
  );
}
