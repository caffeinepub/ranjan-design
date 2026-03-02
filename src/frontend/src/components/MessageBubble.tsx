import { Building2 } from "lucide-react";
import type React from "react";
import type { Message } from "../backend";

interface Props {
  message: Message;
}

function renderMarkdown(text: string): React.ReactNode {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Safety disclaimer block
    if (line.includes("FOR EDUCATIONAL AND PRELIMINARY DESIGN USE ONLY")) {
      // Collect all disclaimer lines
      const disclaimerLines: string[] = [];
      while (
        i < lines.length &&
        (lines[i].includes("FOR EDUCATIONAL") ||
          lines[i].includes("FINAL DESIGN") ||
          lines[i].includes("LICENSED ENGINEER") ||
          lines[i].trim() === "⚠️ **DISCLAIMER**")
      ) {
        disclaimerLines.push(lines[i]);
        i++;
      }
      elements.push(
        <div
          key={`disclaimer-${i}`}
          className="safety-disclaimer mt-4"
          role="alert"
        >
          🔒{" "}
          {disclaimerLines.filter((l) => !l.includes("DISCLAIMER")).join(" ")}
        </div>,
      );
      continue;
    }

    // Horizontal rule
    if (line.trim() === "---" || line.trim() === "────") {
      elements.push(<hr key={i} className="border-border my-3" />);
      i++;
      continue;
    }

    // Code block (```)
    if (line.startsWith("```")) {
      const lang = line.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      elements.push(
        <div key={`code-${i}`} className="autocad-code my-3">
          {lang && (
            <div className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">
              {lang}
            </div>
          )}
          <pre className="whitespace-pre-wrap break-words">
            {codeLines.join("\n")}
          </pre>
        </div>,
      );
      continue;
    }

    // Headings
    if (line.startsWith("### ")) {
      elements.push(
        <h3
          key={i}
          className="font-display text-base font-bold text-primary mt-4 mb-2"
        >
          {renderInline(line.slice(4))}
        </h3>,
      );
      i++;
      continue;
    }
    if (line.startsWith("## ")) {
      elements.push(
        <h2
          key={i}
          className="font-display text-lg font-bold text-primary mt-4 mb-2 pb-1 border-b border-border"
        >
          {renderInline(line.slice(3))}
        </h2>,
      );
      i++;
      continue;
    }
    if (line.startsWith("# ")) {
      elements.push(
        <h1
          key={i}
          className="font-display text-xl font-bold text-foreground mt-4 mb-2"
        >
          {renderInline(line.slice(2))}
        </h1>,
      );
      i++;
      continue;
    }

    // Table detection
    if (line.includes("|") && i + 1 < lines.length) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].includes("|")) {
        tableLines.push(lines[i]);
        i++;
      }

      // Parse table
      const rows = tableLines.filter((l) => !l.match(/^[\|:\- ]+$/));
      if (rows.length > 0) {
        const headerRow = rows[0]
          .split("|")
          .filter((c) => c.trim() !== "")
          .map((c) => c.trim());
        const bodyRows = rows.slice(1).map((r) =>
          r
            .split("|")
            .filter((c) => c.trim() !== "")
            .map((c) => c.trim()),
        );

        elements.push(
          <div key={`table-${i}`} className="overflow-x-auto my-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr>
                  {headerRow.map((cell, ci) => (
                    <th
                      key={`th-${ci}-${cell.slice(0, 6)}`}
                      className="text-left px-3 py-2 bg-secondary text-secondary-foreground font-semibold border border-border text-xs uppercase tracking-wide"
                    >
                      {renderInline(cell)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bodyRows.map((row, ri) => (
                  <tr
                    key={`tr-${ri}-${row[0]?.slice(0, 6) ?? ri}`}
                    className={ri % 2 === 0 ? "bg-background" : "bg-card"}
                  >
                    {row.map((cell, ci) => (
                      <td
                        key={`td-${ri}-${ci}-${cell.slice(0, 6)}`}
                        className="px-3 py-2 border border-border text-muted-foreground"
                      >
                        {renderInline(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>,
        );
        continue;
      }
    }

    // Bullet list items
    if (
      line.startsWith("- ") ||
      line.startsWith("• ") ||
      line.startsWith("✓ ") ||
      line.startsWith("✗ ") ||
      line.startsWith("⚠️ ")
    ) {
      const listItems: string[] = [];
      while (
        i < lines.length &&
        (lines[i].startsWith("- ") ||
          lines[i].startsWith("• ") ||
          lines[i].startsWith("✓ ") ||
          lines[i].startsWith("✗ ") ||
          lines[i].startsWith("⚠️ "))
      ) {
        listItems.push(lines[i]);
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} className="space-y-1 my-2">
          {listItems.map((item, li) => {
            const content = item
              .replace(/^(?:[-•✓✗]|⚠️)\s+/, "")
              .replace(/^✓ /, "")
              .replace(/^✗ /, "");
            const prefix = item.startsWith("✓")
              ? "✓"
              : item.startsWith("✗")
                ? "✗"
                : item.startsWith("⚠️")
                  ? "⚠️"
                  : "•";
            const prefixColor =
              prefix === "✓"
                ? "text-success"
                : prefix === "✗"
                  ? "text-destructive"
                  : "text-primary";
            return (
              <li
                key={`li-${li}-${item.slice(0, 8)}`}
                className="flex gap-2 text-sm"
              >
                <span className={`${prefixColor} flex-shrink-0 mt-0.5`}>
                  {prefix}
                </span>
                <span className="text-muted-foreground">
                  {renderInline(content)}
                </span>
              </li>
            );
          })}
        </ul>,
      );
      continue;
    }

    // Numbered list
    if (/^\d+\.\s/.test(line)) {
      const listItems: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        listItems.push(lines[i]);
        i++;
      }
      elements.push(
        <ol key={`ol-${i}`} className="space-y-1 my-2 list-none">
          {listItems.map((item, li) => {
            const match = item.match(/^(\d+)\.\s(.*)$/);
            const num = match?.[1] ?? String(li + 1);
            const content = match?.[2] ?? item;
            return (
              <li
                key={`oli-${li}-${item.slice(0, 8)}`}
                className="flex gap-2 text-sm"
              >
                <span className="text-primary flex-shrink-0 font-mono font-bold text-xs mt-1 min-w-[1.5rem]">
                  {num}.
                </span>
                <span className="text-muted-foreground">
                  {renderInline(content)}
                </span>
              </li>
            );
          })}
        </ol>,
      );
      continue;
    }

    // Empty line
    if (line.trim() === "") {
      elements.push(<div key={i} className="h-2" />);
      i++;
      continue;
    }

    // Regular paragraph
    elements.push(
      <p key={i} className="text-sm text-muted-foreground leading-relaxed">
        {renderInline(line)}
      </p>,
    );
    i++;
  }

  return <>{elements}</>;
}

function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        // Using index is safe here: this list is derived from splitting a string literal
        // and is never reordered — items are purely positional
        const key = `inline-${i}-${part.slice(0, 8)}`;
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={key} className="text-foreground font-semibold">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code
              key={key}
              className="font-mono text-xs bg-secondary text-accent px-1.5 py-0.5 rounded"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
          return (
            <em key={key} className="text-muted-foreground italic">
              {part.slice(1, -1)}
            </em>
          );
        }
        return <span key={key}>{part}</span>;
      })}
    </>
  );
}

export function MessageBubble({ message }: Props) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end mb-4 px-4">
        <div className="max-w-[75%] bg-primary text-primary-foreground rounded-2xl rounded-tr-sm px-4 py-3 shadow-sm">
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {message.content}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3 mb-4 px-4">
      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-secondary flex items-center justify-center mt-1">
        <Building2 className="w-4 h-4 text-primary" />
      </div>
      <div className="flex-1 min-w-0 max-w-[85%]">
        <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
          <div className="text-sm leading-relaxed">
            {renderMarkdown(message.content)}
          </div>
        </div>
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex gap-3 mb-4 px-4">
      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
        <Building2 className="w-4 h-4 text-primary" />
      </div>
      <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex items-center gap-1">
        <span className="w-2 h-2 rounded-full bg-primary typing-dot" />
        <span className="w-2 h-2 rounded-full bg-primary typing-dot" />
        <span className="w-2 h-2 rounded-full bg-primary typing-dot" />
      </div>
    </div>
  );
}
