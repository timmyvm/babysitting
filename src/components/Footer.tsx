import Link from "next/link";
import { Icon } from "@/components/icons";
import { LogoMark } from "@/components/Logo";
import { Container } from "@/components/ui/Section";
import { gstLine } from "@/data/pricing";
import { getCredentialStatuses } from "@/lib/credentials";
import { brand, contact, footerNav, location } from "@/site.config";

export async function Footer() {
  const credentials = await getCredentialStatuses();
  const abn = credentials.abn;

  return (
    <footer data-print="hide" className="border-t border-separator bg-canvas-alt pb-24 md:pb-0">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <LogoMark />
              <span className="text-[1.0625rem] font-semibold tracking-tight text-label">{brand.name}</span>
            </div>
            <p className="mt-4 text-footnote text-label-secondary">{brand.canonicalDescription}</p>

            {contact.email || contact.phone || contact.instagram ? (
              <ul className="mt-5 space-y-1 text-footnote">
                {contact.phone ? (
                  <li>
                    <a
                      href={`tel:${contact.phone.replace(/\s/g, "")}`}
                      className="inline-flex min-h-11 items-center gap-2 text-label hover:text-accent-text"
                    >
                      <Icon name="phone" className="size-4" />
                      {contact.phone}
                    </a>
                  </li>
                ) : null}
                {contact.email ? (
                  <li>
                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-flex min-h-11 items-center gap-2 text-label hover:text-accent-text"
                    >
                      <Icon name="mail" className="size-4" />
                      {contact.email}
                    </a>
                  </li>
                ) : null}
                {contact.instagram ? (
                  <li>
                    <a
                      href={contact.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 text-label hover:text-accent-text"
                    >
                      <Icon name="instagram" className="size-4" />
                      Instagram
                    </a>
                  </li>
                ) : null}
              </ul>
            ) : null}
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerNav.map((group) => (
              <div key={group.title}>
                <h2 className="text-footnote font-semibold text-label">{group.title}</h2>
                <ul className="mt-3 space-y-0.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-11 items-center text-footnote text-label-secondary hover:text-label sm:min-h-9"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-separator pt-6 text-footnote text-label-tertiary sm:flex-row sm:items-center sm:justify-between">
          <p>
            {brand.name} · {location.city}, {location.regionName}
            {abn.isVerified && abn.number ? (
              <>
                {" · "}
                <a
                  href={abn.howToVerify.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-label"
                >
                  ABN {abn.number}
                </a>
              </>
            ) : null}
          </p>
          <p>{gstLine}</p>
        </div>
      </Container>
    </footer>
  );
}
