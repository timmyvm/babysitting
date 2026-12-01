"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { mainNav } from "@/site.config";
import { cn } from "@/lib/cn";

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Translucent sticky navigation ("material" with backdrop blur) and an
 * accessible mobile menu (button with aria-expanded, Escape to close).
 *
 * `pathname` marks the current page with aria-current. The layout renders
 * <NavWithPathname> inside Suspense with <Nav pathname={null}> as the
 * fallback, so routes with unknown dynamic params still prerender.
 */
export function Nav({ pathname }: { pathname: string | null }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Lets the sticky mobile "Book" bar hide while the menu is open (see globals.css).
  useEffect(() => {
    const root = document.documentElement;
    if (open) root.dataset.menuOpen = "true";
    else delete root.dataset.menuOpen;
    return () => {
      delete root.dataset.menuOpen;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      data-print="hide"
      className="sticky top-0 z-50 border-b border-separator bg-material backdrop-blur-xl backdrop-saturate-150"
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />

        <ul className="hidden items-center gap-1 md:flex">
          {mainNav.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-full px-3.5 text-callout transition-colors",
                    active ? "font-semibold text-label" : "text-label-secondary hover:text-label",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          {/* Small screens use the sticky MobileBookBar instead. */}
          <div className="hidden sm:block">
            <ButtonLink href="/book">Book</ButtonLink>
          </div>
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-label hover:bg-fill md:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} />
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </nav>

      <div
        id={menuId}
        hidden={!open}
        className="border-t border-separator bg-canvas/95 backdrop-blur-xl md:hidden"
      >
        <ul className="mx-auto max-w-6xl px-5 py-3">
          {mainNav.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={close}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 items-center justify-between border-b border-separator text-title-3",
                    active ? "font-semibold text-label" : "text-label",
                  )}
                >
                  {link.label}
                  <Icon name="chevronRight" className="size-5 text-label-tertiary" />
                </Link>
              </li>
            );
          })}
          <li className="pt-4 pb-2">
            <ButtonLink href="/book" onClick={close} size="lg" className="w-full">
              Check availability
            </ButtonLink>
          </li>
        </ul>
      </div>
    </header>
  );
}

export function NavWithPathname() {
  const pathname = usePathname();
  return <Nav pathname={pathname} />;
}
