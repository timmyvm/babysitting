"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { aud, pricing } from "@/data/pricing";
import { brand, offers } from "@/site.config";

const shareText = `I found a Melbourne babysitter, ${brand.name}. Tell Melody I sent you, and we both get ${aud(pricing.referralCredit)} credit after your first paid booking.`;

/** "Know a family who needs a sitter?" Web Share with a copy-link fallback. No names in the URL. */
export function ShareCard() {
  const [copied, setCopied] = useState(false);
  const url = `${brand.siteUrl}/?utm_source=referral&utm_medium=share`;

  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title: brand.name, text: shareText, url });
        return;
      }
      await navigator.clipboard.writeText(`${shareText} ${url}`);
      setCopied(true);
    } catch {
      // Share sheet dismissed or clipboard blocked: nothing to do.
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(`${shareText} ${url}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="rounded-card bg-surface p-6 shadow-card sm:p-8">
      <div className="flex items-center gap-3">
        <Icon name="gift" className="size-6 text-accent-text" />
        <h2 className="text-title-3 font-semibold text-label">Know a family who needs a sitter?</h2>
      </div>
      <p className="mt-3 text-callout text-label-secondary">{offers.referral.body}</p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Button onClick={share}>
          <Icon name="arrowRight" className="size-4" />
          Share with a friend
        </Button>
        <Button variant="secondary" onClick={copy}>
          {copied ? "Copied" : "Copy the link"}
        </Button>
      </div>
      <p className="mt-3 text-footnote text-label-tertiary" role="status" aria-live="polite">
        {copied ? "Copied. Paste it into a message to a friend." : "They just tell me your first name when they book."}
      </p>
    </div>
  );
}
