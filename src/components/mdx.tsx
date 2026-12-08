import { MDXContent } from "@content-collections/mdx/react";
import type { ComponentProps } from "react";
import { JobsDemo } from "@/components/jobs-demo";
import type { Dictionary } from "@/i18n/dictionaries";

type Props = { code: string; t: Dictionary };

export function Mdx({ code, t }: Props) {
  return (
    <MDXContent
      code={code}
      components={{
        h2: (p: ComponentProps<"h2">) => <h2 className="mt-10 mb-3 text-xl font-semibold" {...p} />,
        h3: (p: ComponentProps<"h3">) => <h3 className="mt-6 mb-2 text-lg font-semibold" {...p} />,
        p: (p: ComponentProps<"p">) => <p className="my-3 leading-7 text-neutral-700 dark:text-neutral-300" {...p} />,
        ul: (p: ComponentProps<"ul">) => <ul className="my-3 list-disc space-y-1 pl-6" {...p} />,
        ol: (p: ComponentProps<"ol">) => <ol className="my-3 list-decimal space-y-1 pl-6" {...p} />,
        a: (p: ComponentProps<"a">) => <a className="text-teal-800 underline dark:text-teal-300" {...p} />,
        pre: (p: ComponentProps<"pre">) => (
          <pre className="my-4 overflow-x-auto rounded-lg bg-neutral-100 p-4 text-sm dark:bg-neutral-900" {...p} />
        ),
        code: (p: ComponentProps<"code">) => (
          <code className="rounded bg-neutral-100 px-1 py-0.5 text-[0.9em] [pre_&]:bg-transparent [pre_&]:p-0 dark:bg-neutral-800" {...p} />
        ),
        table: (p: ComponentProps<"table">) => (
          <div className="my-4 overflow-x-auto">
            <table className="w-full border-collapse text-sm [&_td]:border [&_td]:p-2 [&_th]:border [&_th]:p-2 [&_th]:text-left" {...p} />
          </div>
        ),
        JobsDemo: () => <JobsDemo t={t.demo} />,
      }}
    />
  );
}
