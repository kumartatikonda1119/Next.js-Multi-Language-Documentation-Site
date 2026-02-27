import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CodeBlock } from "@/components/code-block";
import { slugify } from "@/lib/slugify";

function childrenToText(children: ReactNode): string {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) return children.map(childrenToText).join("");
  if (children && typeof children === "object" && "props" in children) {
    const node = children as { props?: { children?: ReactNode } };
    return childrenToText(node.props?.children ?? "");
  }
  return "";
}

type Props = {
  content: string;
};

export function DocMarkdown({ content }: Props) {
  return (
    <div
      data-testid="doc-content"
      className="prose prose-sm max-w-none dark:prose-invert"
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => {
            const text = childrenToText(children);
            return <h1 id={slugify(text)}>{children}</h1>;
          },
          h2: ({ children }) => {
            const text = childrenToText(children);
            return <h2 id={slugify(text)}>{children}</h2>;
          },
          h3: ({ children }) => {
            const text = childrenToText(children);
            return <h3 id={slugify(text)}>{children}</h3>;
          },
          code: ({ className, children }) => {
            const code = String(children).replace(/\n$/, "");
            const language = className?.replace("language-", "");
            const inline = !className && !code.includes("\n");

            if (inline) {
              return <code>{children}</code>;
            }

            return <CodeBlock code={code} language={language} />;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
