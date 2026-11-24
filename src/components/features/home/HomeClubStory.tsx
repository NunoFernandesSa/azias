import Image from "next/image";
import Link from "next/link";
import { JSX } from "react";

import { Button } from "@/src/components/ui/button";
import { SITE_DATA } from "@/src/constants/content/site-data.constants";

export default function HomeClubStory(): JSX.Element {
  const clubStory = SITE_DATA.home.clubStory;

  return (
    <section
      aria-labelledby="home-club-story-title"
      className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16"
    >
      <div className="space-y-6">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">
          {clubStory.eyebrow}
        </p>

        <h2
          id="home-club-story-title"
          className="max-w-2xl text-3xl font-bold tracking-tight text-primary md:text-5xl"
        >
          {clubStory.title}
        </h2>

        <p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
          {clubStory.description}
        </p>

        <div className="space-y-5 border-t border-primary/10 pt-6">
          <div className="flex items-center justify-between gap-4 border-b border-primary/8 pb-4">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              {clubStory.sectionLabel}
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary/40">
              {clubStory.sectionCountLabel}
            </p>
          </div>

          {clubStory.pillars.map((pillar) => (
            <div
              key={pillar.id}
              className="grid gap-4 border-b border-primary/8 pb-5 md:grid-cols-[72px_1fr]"
            >
              <div className="flex items-start">
                <span className="text-sm font-semibold uppercase tracking-[0.24em] text-[#1375d0]">
                  {pillar.id}
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-lg font-semibold text-primary">
                  {pillar.title}
                </p>
                <p className="max-w-xl text-sm leading-7 text-muted-foreground md:text-[15px]">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <Button asChild size="lg" className="rounded-sm px-7">
          <Link href="/equipa">{clubStory.cta}</Link>
        </Button>
      </div>

      <div className="relative min-h-[420px] overflow-hidden border border-primary/10">
        <Image
          src="/images/background-images/players_bg.jpeg"
          alt="Jogadores da A.D. Azias em campo"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#102033]/82 via-[#102033]/34 to-transparent"
        />

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <div className="max-w-lg border-t border-white/20 pt-5 text-primary-foreground">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-secondary">
              {clubStory.highlight.eyebrow}
            </p>
            <p className="mt-3 text-2xl font-bold tracking-tight text-white md:text-3xl">
              {clubStory.highlight.title}
            </p>
            <p className="mt-3 text-sm leading-7 text-primary-foreground/80 md:text-base">
              {clubStory.highlight.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
