"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * A sideways-scrolling card for wide tables on small screens. When the
 * content overflows it shows a right-edge fade and a "Swipe to see more"
 * hint, both of which disappear once the reader reaches the end.
 */
export function ScrollArea({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      setOverflow(el.scrollWidth > el.clientWidth + 2);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, []);

  // The inner scroller is `relative` too, so it's the containing block for
  // sr-only (absolutely positioned) text in the table: clipped here, not by the page.
  return (
    <div className={cn("relative", className)}>
      <div
        ref={ref}
        className="relative overflow-x-auto rounded-card bg-surface shadow-card"
        role="region"
        aria-label={label}
        tabIndex={0}
      >
        {children}
      </div>
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 right-0 w-12 rounded-r-card bg-gradient-to-l from-surface to-transparent transition-opacity duration-200",
          overflow && !atEnd ? "opacity-100" : "opacity-0",
        )}
      />
      {overflow ? (
        <p
          aria-hidden="true"
          className={cn(
            "mt-2 text-right text-footnote text-label-tertiary transition-opacity duration-200",
            atEnd ? "opacity-0" : "opacity-100",
          )}
        >
          Swipe to see more →
        </p>
      ) : null}
    </div>
  );
}
