"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { MermaidDiagram } from "./mermaid-diagram";

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="prose max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ node, inline, className, children }: any) {
            const match = /language-(\w+)/.exec(className || "");
            if (match && match[1] === "mermaid") {
              const mermaidCode = String(children).replace(/\n$/, "");
              return <MermaidDiagram content={mermaidCode} />;
            }
            return !inline && match ? (
              <pre className="bg-slate-900 text-white p-4 rounded-md">
                <code className={className}>{children}</code>
              </pre>
            ) : (
              <code className={className}>{children}</code>
            );
          },
          table({ node, children }: any) {
            return (
              <div className="overflow-x-auto my-6 border border-slate-200 rounded-lg">
                <table className="min-w-full divide-y divide-slate-200">
                  {children}
                </table>
              </div>
            );
          },
          thead({ node, children }: any) {
            return <thead className="bg-slate-50">{children}</thead>;
          },
          th({ node, isHeader, style, align, children }: any) {
            return (
              <th
                className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider"
                style={style}
              >
                {children}
              </th>
            );
          },
          tr({ node, isHeader, children }: any) {
            return (
              <tr className="even:bg-white odd:bg-slate-50">{children}</tr>
            );
          },
          td({ node, isHeader, style, align, children }: any) {
            return (
              <td
                className="px-6 py-4 whitespace-nowrap text-sm text-foreground"
                style={style}
              >
                {children}
              </td>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
