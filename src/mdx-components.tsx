import type { MDXComponents } from "mdx/types";
import Link from "next/link";

const components: MDXComponents = {
  h2: (props) => (
    <h2
      className="mt-12 mb-4 text-2xl font-semibold tracking-tight"
      {...props}
    />
  ),
  h3: (props) => <h3 className="mt-8 mb-3 text-xl font-semibold" {...props} />,
  p: (props) => <p className="my-5 leading-relaxed text-pretty" {...props} />,
  ul: (props) => <ul className="my-5 list-disc space-y-2 pl-6" {...props} />,
  ol: (props) => <ol className="my-5 list-decimal space-y-2 pl-6" {...props} />,
  a: ({ href = "", ...props }) => (
    <Link
      href={href}
      className="font-medium text-primary underline underline-offset-4"
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote
      className="my-6 border-l-2 border-primary pl-5 text-muted-foreground"
      {...props}
    />
  ),
  table: (props) => (
    <div className="my-6 overflow-x-auto">
      <table className="w-full text-left text-base" {...props} />
    </div>
  ),
  th: (props) => <th className="border-b py-2 pr-6 font-semibold" {...props} />,
  td: (props) => <td className="border-b py-2 pr-6 align-top" {...props} />,
  pre: (props) => (
    <pre
      className="my-6 overflow-x-auto rounded-xl border bg-card p-4 font-mono text-sm leading-relaxed"
      {...props}
    />
  ),
  code: (props) =>
    "data-language" in props ? (
      <code {...props} />
    ) : (
      <code
        className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[0.88em]"
        {...props}
      />
    ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
