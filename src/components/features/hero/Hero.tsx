import Image from "next/image";
import Link from "next/link";
import { BiCalendar, BiChevronDown, BiPhone } from "react-icons/bi";
import { Button } from "../../ui/button";
import { JSX } from "react";

import { SiteContainer } from "@/src/components/layout/SiteSection";
import { SITE_DATA } from "@/src/constants/content/site-data.constants";

/**
 * Hero cinématique : image plein cadre avec vignette et dégradé pour la profondeur,
 * contenu centré minimaliste, badges flottants (compétition, époque, localisation)
 * et indicateur de scroll animé.
 */
export default function Hero(): JSX.Element {
  const heroBg = "/images/hero/hero-img.jpg";
  const heroContent = SITE_DATA.home.hero;
  const { brand } = SITE_DATA;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh items-center overflow-hidden bg-[#102033]"
    >
      <Image
        src={heroBg}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="absolute inset-0 object-cover object-center brightness-[0.5]"
        priority
      />

      {/* Vignette cinématographique */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_28%,rgba(16,32,51,0.92)_100%)]"
      />
      {/* Profondeur en bas pour la lisibilité */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-[#102033] via-[#102033]/45 to-transparent"
      />

      {/* Badges flottants */}
      <SiteContainer className="absolute inset-x-0 top-0 z-20 pt-8">
        <div className="flex items-center justify-between text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-white/70">
          <span>{brand.competitionLabel}</span>
          <span className="hidden sm:block">
            {brand.season} · {brand.location}
          </span>
        </div>
      </SiteContainer>

      {/* Contenu central */}
      <SiteContainer className="relative z-10 py-24">
        <div className="animate-fade-in flex flex-col items-center text-center">
          <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.32em] text-white/80">
            <span aria-hidden="true" className="h-px w-8 bg-white/40 sm:w-12" />
            {heroContent.eyebrow}
            <span aria-hidden="true" className="h-px w-8 bg-white/40 sm:w-12" />
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-5xl font-bold uppercase tracking-tight text-white sm:text-7xl lg:text-8xl xl:text-[8.5rem]"
          >
            {heroContent.title}
          </h1>

          <span
            aria-hidden="true"
            className="mt-8 h-px w-24 bg-linear-to-r from-transparent via-accent to-transparent"
          />

          <p className="mt-8 max-w-2xl text-lg font-medium italic text-white/85 md:text-2xl">
            {brand.slogan}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              variant="default"
              size="lg"
              className="w-full rounded-full px-8 sm:w-auto"
            >
              <Link href="/calendario">
                <BiCalendar />
                {heroContent.primaryCta}
              </Link>
            </Button>

            <Button
              asChild
              variant="ghost"
              size="lg"
              className="w-full rounded-full border border-white/25 bg-white/5 px-8 text-white backdrop-blur-sm hover:bg-white hover:text-primary sm:w-auto"
            >
              <Link href="/contacto">
                <BiPhone />
                {heroContent.secondaryCta}
              </Link>
            </Button>
          </div>
        </div>
      </SiteContainer>

      {/* Indicateur de scroll */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-6 z-10 flex flex-col items-center gap-2 text-white/60"
      >
        <span className="h-8 w-px bg-linear-to-b from-transparent to-white/50" />
        <BiChevronDown className="size-5 animate-bounce" />
      </div>
    </section>
  );
}
