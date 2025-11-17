"use client";

import React from "react";

interface JsonToMarkdownProps {
  data: any;
}

const formatKey = (key: string) => {
  return key.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
};

const renderMarkdown = (data: any, level: number): React.ReactNode => {
  if (data === null || data === undefined) {
    return null;
  }

  if (Array.isArray(data)) {
    return (
      <ul style={{ marginLeft: `${level * 20}px` }}>
        {data.map((item, index) => (
          <li key={index}>{renderMarkdown(item, level + 1)}</li>
        ))}
      </ul>
    );
  }

  if (typeof data === "object") {
    return (
      <ul style={{ marginLeft: `${level * 20}px` }}>
        {Object.entries(data).map(([key, value]) => (
          <li key={key}>
            <strong>{formatKey(key)}:</strong>
            {typeof value === "string" || typeof value === "number" || typeof value === "boolean" ? (
              ` ${value}`
            ) : (
              renderMarkdown(value, level + 1)
            )}
          </li>
        ))}
      </ul>
    );
  }

  return ` ${data}`;
};

export function JsonToMarkdown({ data }: JsonToMarkdownProps) {
  if (!data) {
    return null;
  }

  // The initial call to renderMarkdown starts at level 0
  const analysisData = data.analysis || data;

  return <div className="markdown-body">{renderMarkdown(analysisData, 0)}</div>;
}
