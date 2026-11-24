import Image from "next/image";
import Link from "next/link";
import { JSX } from "react";
import { BiEnvelope, BiMapPin, BiPhoneCall } from "react-icons/bi";
import { FaFacebook, FaInstagram } from "react-icons/fa";

import { SiteContainer } from "@/src/components/layout/SiteSection";
import { SITE_DATA } from "@/src/constants/content/site-data.constants";
import { CONTACT } from "@/src/constants/data/contact.constants";
import { navLinks } from "@/src/constants/data/nav-links";

export default function Footer(): JSX.Element {
  const currentYear = new Date().getFullYear();
  const footerContent = SITE_DATA.footer;
  const phoneNumber = CONTACT.phoneDisplay;
  const email = CONTACT.email;
  const address = CONTACT.address;

  return (
    <footer className="relative overflow-hidden border-t border-primary/10 bg-[#102033] text-primary-foreground">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.10),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(19,117,208,0.14),_transparent_26%)]"
      />

      <div className="relative">
        <SiteContainer className="py-12 lg:py-14">
          <div className="grid gap-10 border-b border-white/10 pb-8 md:grid-cols-2 xl:grid-cols-[1.2fr_0.8fr_0.9fr_0.9fr]">
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 overflow-hidden border border-white/15 bg-white/10 p-1.5">
                  <Image
                    src="/images/logo-ada.jpg"
                    alt="Logo da A.D. Azias"
                    fill
                    sizes="72px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-secondary">
                    {footerContent.clubLabel}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold">
                    {SITE_DATA.brand.clubNameDisplay}
                  </h2>
                </div>
              </div>

              <p className="max-w-md text-sm leading-7 text-primary-foreground/80">
                {footerContent.description}
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-secondary">
                {footerContent.navigationTitle}
              </p>
              <nav className="mt-4 flex flex-col gap-3">
                {navLinks.map(({ id, href, label }) => (
                  <Link
                    key={id}
                    href={href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-white"
                  >
                    {label}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-secondary">
                {footerContent.contactTitle}
              </p>
              <div className="mt-4 flex flex-col gap-4 text-sm text-primary-foreground/80">
                <Link
                  href={CONTACT.phoneHref}
                  className="flex items-start gap-3 transition-colors hover:text-white"
                >
                  <BiPhoneCall size={18} className="mt-0.5 text-secondary" />
                  <span>{phoneNumber}</span>
                </Link>
                <Link
                  href={`mailto:${email}`}
                  className="flex items-start gap-3 transition-colors hover:text-white"
                >
                  <BiEnvelope size={18} className="mt-0.5 text-secondary" />
                  <span>{email}</span>
                </Link>
                <Link
                  href={CONTACT.mapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 transition-colors hover:text-white"
                >
                  <BiMapPin
                    size={18}
                    className="mt-0.5 shrink-0 text-secondary"
                  />
                  <span>{address}</span>
                </Link>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-secondary">
                {footerContent.communityTitle}
              </p>
              <p className="mt-4 text-sm leading-7 text-primary-foreground/80">
                {footerContent.communityDescription}
              </p>
              <div className="mt-4 flex gap-3">
                <Link
                  href={CONTACT.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook da A.D. Azias"
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-white/10 text-white transition-all hover:bg-white hover:text-primary"
                >
                  <FaFacebook size={20} />
                </Link>
                <Link
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram da A.D. Azias"
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-white/10 text-white transition-all hover:bg-white hover:text-primary"
                >
                  <FaInstagram size={20} />
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-6 text-sm text-primary-foreground/70 md:flex-row md:items-center md:justify-between">
            <p>
              &copy; {currentYear} {SITE_DATA.brand.clubNameDisplay}.{" "}
              {footerContent.copyrightSuffix}
            </p>
            <p>{footerContent.signature}</p>
          </div>
        </SiteContainer>
      </div>
    </footer>
  );
}
