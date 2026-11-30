import { Container } from "@/components/ui";
import { STATS } from "@/lib/site-content";

export function StatsStrip() {
  return (
    <section
      aria-label="أرقام المركز"
      className="border-b border-border bg-surface"
    >
      <Container>
        <div className="grid grid-cols-2 sm:grid-cols-4">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={[
                "px-3 py-5 sm:px-5 sm:py-7 lg:px-6 lg:py-8",
                index < 2 ? "border-b border-border sm:border-b-0" : "",
                index % 2 === 0 ? "border-e border-border" : "",
                index < STATS.length - 1 ? "sm:border-e sm:border-border" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <span
                className="block h-0.5 w-6 bg-primary"
                aria-hidden="true"
              />
              <strong className="mt-3 block text-2xl font-black tracking-tight text-secondary tabular-nums lg:text-3xl">
                {stat.value}
              </strong>
              <span className="mt-1.5 block text-sm font-extrabold text-foreground">
                {stat.label}
              </span>
              <span className="mt-1 hidden text-xs text-muted-foreground lg:block">
                {stat.detail}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
