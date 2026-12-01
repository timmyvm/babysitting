"use client";

import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/Button";

/** Opens the browser's print dialog (hidden when printing). */
export function PrintButton({ label = "Print this page" }: { label?: string }) {
  return (
    <div data-print="hide">
      <Button variant="secondary" onClick={() => window.print()}>
        <Icon name="printer" className="size-4.5" />
        {label}
      </Button>
    </div>
  );
}
