"use client";

import { useEffect, useId } from "react";
import mermaid from "mermaid";

interface MermaidDiagramProps {
  content: string;
}

export function MermaidDiagram({ content }: MermaidDiagramProps) {
  const id = `mermaid-${useId()}`;

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: "neutral",
      securityLevel: "loose",
      fontFamily: "inherit",
    });

    const mermaidElement = document.getElementById(id);
    if (mermaidElement) {
      try {
        mermaid.run({
          nodes: [mermaidElement],
        });
      } catch (error) {
        console.error("Error rendering Mermaid diagram:", error);
        mermaidElement.innerHTML = `<pre>Error rendering diagram:\n${content}</pre>`;
      }
    }
  }, [content, id]);

  return (
    <div id={id} className="mermaid flex justify-center p-4 rounded-md">
      {content}
    </div>
  );
}
