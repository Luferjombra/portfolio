import type { MDXComponents } from "mdx/types";
import { VagasDemo } from "@/components/vagas-demo";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: (props) => <h2 className="mt-10 mb-3 text-xl font-semibold" {...props} />,
    h3: (props) => <h3 className="mt-6 mb-2 text-lg font-semibold" {...props} />,
    p: (props) => <p className="my-3 leading-7 text-neutral-700 dark:text-neutral-300" {...props} />,
    ul: (props) => <ul className="my-3 list-disc pl-6 space-y-1" {...props} />,
    a: (props) => <a className="text-teal-700 underline dark:text-teal-400" {...props} />,
    code: (props) => <code className="rounded bg-neutral-100 px-1 py-0.5 text-sm dark:bg-neutral-800" {...props} />,
    VagasDemo,
    ...components,
  };
}
