"use client";

import { useState } from "react";

type Props = {
  code: string;
  language?: string;
};

export function CodeBlock({ code, language }: Props) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(code);
    } else {
      const input = document.createElement("textarea");
      input.value = code;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      data-testid="code-block"
      className="my-4 overflow-hidden rounded border"
    >
      <div className="flex items-center justify-between border-b px-3 py-2 text-xs">
        <span>{language ?? "code"}</span>
        <button
          type="button"
          data-testid="copy-code-button"
          className="rounded border px-2 py-1"
          onClick={copy}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-auto p-3 text-sm">
        <code>{code}</code>
      </pre>
    </div>
  );
}
