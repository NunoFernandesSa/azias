"use client";

import { navLinks } from "@/src/constants/data/nav-links";
import { SiteContainer } from "@/src/components/layout/SiteSection";
import { SITE_DATA } from "@/src/constants/content/site-data.constants";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { JSX, useEffect, useRef, useState } from "react";
import { BiChevronRight, BiMenu, BiX } from "react-icons/bi";

export function Navbar(): JSX.Element {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    function handlePointerDown(event: MouseEvent | TouchEvent): void {
      const target = event.target as Node | null;
      if (!target) return;

      if (headerRef.current?.contains(target)) return;
      setIsMenuOpen(false);
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isMenuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-primary/10 bg-white/96 backdrop-blur-xl"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(19,117,208,0.08),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(243,200,74,0.08),_transparent_28%)]"
      />

      <SiteContainer className="relative">
        <div className="flex h-18 items-center justify-between gap-4 lg:h-22">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-12 w-12 overflow-hidden rounded-md border border-primary/10 bg-white p-1 shadow-sm lg:h-14 lg:w-14 lg:p-1.5 xl:h-16 xl:w-16">
              <Image
                src="/images/logo-ada.jpg"
                alt="Logo da A.D. Azias"
                fill
                sizes="(max-width: 1024px) 48px, 72px"
                className="object-cover"
                priority
              />
            </div>

            <div className="min-w-0 space-y-0.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground lg:text-[11px]">
                {SITE_DATA.navigation.officialLabel}
              </p>
              <p className="text-lg font-extrabold tracking-tight text-accent lg:text-[1.25rem] xl:text-[1.4rem]">
                {SITE_DATA.brand.clubName}
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-primary/10 bg-white/92 p-1.5 shadow-sm lg:flex">
            {navLinks.map(({ href, label, id }) => {
              const isActive = pathname === href;

              return (
                <Link
                  key={id}
                  href={href}
                  className={`
                    rounded-full px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] transition-all duration-300 xl:px-5 xl:text-[13px]
                    ${
                      isActive
                        ? "bg-accent text-accent-foreground shadow-sm shadow-accent/30"
                        : "text-primary/70 hover:bg-accent/10 hover:text-accent"
                    }
                  `}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <button
            onClick={() => setIsMenuOpen((current) => !current)}
            className="inline-flex items-center justify-center border border-primary/10 bg-white p-2 text-primary shadow-sm transition-colors hover:bg-muted lg:hidden"
            aria-label={
              isMenuOpen
                ? SITE_DATA.navigation.aria.closeMenu
                : SITE_DATA.navigation.aria.openMenu
            }
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <BiX size={26} /> : <BiMenu size={26} />}
          </button>
        </div>
      </SiteContainer>

      {isMenuOpen ? (
        <div className="animate-fade-in absolute inset-x-0 top-full z-40 h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-primary/8 bg-white/98 backdrop-blur-xl lg:hidden">
          <SiteContainer className="flex min-h-full items-center py-6">
            <div className="w-full rounded-2xl border border-primary/10 bg-white p-2.5 shadow-xl shadow-primary/10">
              <nav className="space-y-1.5">
                {navLinks.map(({ href, label, id }) => {
                  const isActive = pathname === href;

                  return (
                    <Link
                      key={id}
                      href={href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`
                        group flex items-center justify-between rounded-xl px-4 py-4 text-base font-semibold transition-all duration-300
                        ${
                          isActive
                            ? "bg-accent/10 text-accent"
                            : "text-primary hover:bg-muted"
                        }
                      `}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full transition-colors ${
                            isActive
                              ? "bg-accent"
                              : "bg-primary/20 group-hover:bg-accent/60"
                          }`}
                        />
                        {label}
                      </span>
                      <BiChevronRight
                        size={20}
                        className={`transition-transform duration-300 group-hover:translate-x-0.5 ${
                          isActive ? "text-accent" : "text-muted-foreground"
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>
            </div>
          </SiteContainer>
        </div>
      ) : null}
    </header>
  );
}
