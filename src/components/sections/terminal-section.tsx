import { Terminal } from "@/components/terminal/terminal";
import { Section } from "@/components/ui/section";
import { buildTerminalCommands } from "@/lib/terminal";

export function TerminalSection() {
  return (
    <Section
      id="terminal"
      title="Prefer a command line?"
      description="Explore my background, stack and projects by typing commands."
    >
      <Terminal commands={buildTerminalCommands()} />
    </Section>
  );
}
