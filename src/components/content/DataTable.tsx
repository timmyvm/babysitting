import type { ReactNode } from "react";
import { ScrollArea } from "@/components/content/ScrollArea";
import { cn } from "@/lib/cn";

export interface DataRow {
  /** Row header (rendered as <th scope="row">). */
  header: ReactNode;
  cells: ReactNode[];
  highlight?: boolean;
  key?: string;
}

/**
 * An accessible comparison table: caption, column headers and row headers.
 * Scrolls sideways inside its card on small screens (never the page), with a
 * fade and a "Swipe to see more" hint while there's more to see.
 */
export function DataTable({
  caption,
  captionVisible = false,
  columns,
  rows,
  minWidth = "36rem",
  className,
}: {
  caption: string;
  captionVisible?: boolean;
  /** Column headers, including the row-header column (use "" for none). */
  columns: ReactNode[];
  rows: DataRow[];
  minWidth?: string;
  className?: string;
}) {
  return (
    <ScrollArea label={caption} className={className}>
      <table className="w-full text-left text-callout" style={{ minWidth }}>
        <caption
          className={
            captionVisible ? "px-5 pt-5 text-left text-footnote font-semibold text-label sm:px-7" : "sr-only"
          }
        >
          {caption}
        </caption>
        <thead className="bg-fill/60 text-footnote font-semibold text-label-secondary">
          <tr>
            {columns.map((col, i) => (
              <th key={i} scope="col" className={cn("px-5 py-3 align-bottom", i === 0 && "sm:pl-7", i === columns.length - 1 && "sm:pr-7")}>
                {col === "" ? <span className="sr-only">Option</span> : col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-separator">
          {rows.map((row, r) => (
            <tr key={row.key ?? r} className={row.highlight ? "bg-accent-soft/60" : undefined}>
              <th scope="row" className="px-5 py-4 align-top font-semibold text-label sm:pl-7">
                {row.header}
              </th>
              {row.cells.map((cell, c) => (
                <td
                  key={c}
                  className={cn("px-5 py-4 align-top text-label-secondary", c === row.cells.length - 1 && "sm:pr-7")}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollArea>
  );
}
