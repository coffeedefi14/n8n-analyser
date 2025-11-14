"use client";

import { useEffect, useId } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import mermaid from "mermaid";

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const id = useId();

  useEffect(() => {
    if (typeof window !== "undefined") {
      mermaid.initialize({
        startOnLoad: false,
        theme: "neutral",
        securityLevel: "loose",
        fontFamily: "inherit",
      });

      setTimeout(() => {
        try {
          const mermaidElements = document.querySelectorAll(`.mermaid-${id}`);
          if (mermaidElements.length > 0) {
            const elements = Array.from(mermaidElements).filter(
              (el): el is HTMLElement => el instanceof HTMLElement
            );
            mermaid.run({
              nodes: elements,
            });
          }
        } catch (error) {
          console.error("Error rendering Mermaid diagrams:", error);
        }
      }, 100);
    }
  }, [content, id]);

  return (
    <div className="prose max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ node, inline, className, children }: any) {
            const match = /language-(\w+)/.exec(className || "");
            if (match && match[1] === "mermaid") {
              let mermaidCode = String(children).replace(/\n$/, "");
              // Regex to find unquoted node labels and add quotes
              mermaidCode = mermaidCode.replace(
                /([a-zA-Z0-9_]+)(\[(.*?)\]|\((.*?)\)|\{(.*?)\})/g,
                (match, id, full, sq, par, br) => {
                  const text = sq || par || br;
                  const quoted =
                    text.trim().startsWith('"') && text.trim().endsWith('"');

                  if (quoted) return match;

                  if (sq) return `${id}["${text.trim()}"]`;
                  if (par) return `${id}("${text.trim()}")`;
                  if (br) return `${id}{"${text.trim()}"}`;

                  return match;
                }
              );
              //console.log("Processed Mermaid Code:", mermaidCode);
              return (
                <div
                  className={`mermaid mermaid-${id} flex justify-center p-4 bg-white rounded-md`}
                >
                  {mermaidCode}
                </div>
              );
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
                className="px-6 py-4 whitespace-nowrap text-sm text-slate-700"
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
