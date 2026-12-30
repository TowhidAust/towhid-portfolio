import { ArchitectureDiagram } from "@/components/architecture/architecture-diagram";
import { FlowDiagram } from "@/components/architecture/flow-diagram";
import { Section } from "@/components/ui/section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { architectureTopics } from "@/data/architecture";

export function ArchitectureSection() {
  return (
    <Section
      id="architecture"
      title="System architecture"
      description="Patterns I reason with when designing a system. These are reference examples, not diagrams of client projects."
    >
      <Tabs defaultValue={architectureTopics[0].id} className="gap-6">
        <TabsList
          aria-label="Architecture patterns"
          className="w-full flex-wrap justify-start gap-2 bg-transparent p-0 group-data-horizontal/tabs:h-auto"
        >
          {architectureTopics.map(({ id, title }) => (
            <TabsTrigger
              key={id}
              value={id}
              className="h-10 flex-none rounded-lg border-border px-3.5 text-muted-foreground dark:text-muted-foreground data-active:border-primary data-active:bg-primary data-active:text-primary-foreground data-active:hover:text-primary-foreground dark:data-active:border-primary dark:data-active:bg-primary dark:data-active:text-primary-foreground dark:data-active:hover:text-primary-foreground"
            >
              {title}
            </TabsTrigger>
          ))}
        </TabsList>
        {architectureTopics.map((topic) => (
          <TabsContent
            key={topic.id}
            value={topic.id}
            className="rounded-2xl border bg-card p-5 text-base sm:p-8"
          >
            <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
              <div>
                <h3 className="text-2xl font-semibold">{topic.title}</h3>
                <p className="mt-3 text-pretty">{topic.summary}</p>
                <dl className="mt-6 space-y-4">
                  <div>
                    <dt className="font-medium">Works well for</dt>
                    <dd className="mt-1 text-muted-foreground">{topic.fits}</dd>
                  </div>
                  <div>
                    <dt className="font-medium">Trade-off</dt>
                    <dd className="mt-1 text-muted-foreground">
                      {topic.tradeOff}
                    </dd>
                  </div>
                </dl>
              </div>
              {topic.kind === "layers" ? (
                <ArchitectureDiagram
                  layers={topic.layers}
                  label={`${topic.title} layers, top to bottom`}
                />
              ) : (
                <FlowDiagram
                  steps={topic.steps}
                  label={`${topic.title} steps`}
                />
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </Section>
  );
}
