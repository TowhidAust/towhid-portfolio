"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

type Entry = { id: number; command: string; output: string; failed?: boolean };

const suggestions = ["help", "about", "backend", "projects", "clear"];

export function Terminal({ commands }: { commands: Record<string, string> }) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);

  useEffect(() => {
    const screen = screenRef.current;
    if (screen) screen.scrollTop = screen.scrollHeight;
  }, [entries]);

  function run(raw: string) {
    const command = raw.trim().toLowerCase();
    setInput("");
    if (!command) return;
    const updated = [...history, command];
    setHistory(updated);
    setHistoryIndex(updated.length);
    if (command === "clear") {
      setEntries([]);
      return;
    }
    const known = Object.hasOwn(commands, command);
    const entry: Entry = {
      id: nextId.current++,
      command,
      output: known
        ? commands[command]
        : `Command not found: ${command}. Type "help" to see what works.`,
      failed: !known,
    };
    setEntries((current) => [...current, entry]);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      const step = event.key === "ArrowUp" ? -1 : 1;
      const index = Math.min(Math.max(historyIndex + step, 0), history.length);
      setHistoryIndex(index);
      setInput(history[index] ?? "");
    } else if (event.key === "Tab" && input && !event.shiftKey) {
      // Completes a partial command. Otherwise Tab moves focus as usual.
      const match = [...Object.keys(commands), "clear"].find(
        (name) => name.startsWith(input.toLowerCase()) && name !== input,
      );
      if (match) {
        event.preventDefault();
        setInput(match);
      }
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border bg-card font-mono text-sm">
      <div className="flex flex-wrap items-center gap-1 border-b p-2">
        {suggestions.map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => run(command)}
            className="min-h-9 rounded-md px-3 text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            {command}
          </button>
        ))}
      </div>
      <div
        ref={screenRef}
        className="h-96 overflow-y-auto p-4 leading-relaxed sm:p-5"
        onClick={() => {
          if (!window.getSelection()?.toString()) inputRef.current?.focus();
        }}
      >
        <p className="text-muted-foreground">
          Type a command and press Enter. Start with &quot;help&quot;.
        </p>
        <div role="log" aria-label="Terminal output">
          {entries.map(({ id, command, output, failed }) => (
            <div key={id} className="mt-3">
              <p>
                <span aria-hidden className="text-primary">
                  ${" "}
                </span>
                {command}
              </p>
              <pre
                className={cn(
                  "mt-1 font-mono break-words whitespace-pre-wrap",
                  failed ? "text-destructive" : "text-muted-foreground",
                )}
              >
                {output}
              </pre>
            </div>
          ))}
        </div>
        <form
          className="mt-3 flex items-center gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            run(input);
          }}
        >
          <span aria-hidden className="text-primary">
            $
          </span>
          <input
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={onKeyDown}
            aria-label="Terminal command"
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            // 16px on small screens stops iOS from zooming in on focus.
            className="w-full bg-transparent text-base caret-primary outline-none sm:text-sm"
          />
        </form>
      </div>
    </div>
  );
}
