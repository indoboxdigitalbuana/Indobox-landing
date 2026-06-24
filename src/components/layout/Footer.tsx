import Link from "next/link";
import Image from "next/image";
import { CONTACT, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/8 bg-indobox-black">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Image
              src="/images/logo.png"
              alt="Indobox Cinema"
              width={140}
              height={48}
              className="mb-4 h-10 w-auto"
            />
            <p className="text-sm leading-relaxed text-white/50">
              Platform mini cinema untuk masyarakat, investor, dan production house.
              <span className="mt-1 block font-semibold text-indobox-gold">
                #ScreenForAll
              </span>
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Navigasi
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 transition-colors hover:text-indobox-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Kontak
            </h3>
            <ul className="space-y-2 text-sm text-white/50">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="transition-colors hover:text-indobox-gold"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li>{CONTACT.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/8 pt-6 text-center text-xs text-white/40">
          © {new Date().getFullYear()} Indobox Cinema. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
