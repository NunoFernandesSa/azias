import Link from "next/link";
import { JSX } from "react";
import { BiCalendar, BiMapPin, BiTimer } from "react-icons/bi";

import { Button } from "@/src/components/ui/button";
import { SITE_DATA } from "@/src/constants/content/site-data.constants";
import { MATCHES } from "@/src/constants/data/calendar.constants";
import { TeamLogoAndName } from "../matches/TeamLogoAndName";
import {
  daysUntil,
  normalizeMatch,
  parseDateDDMMYYYY,
} from "../matches/match-utils";

export default function HomeMatchShowcase(): JSX.Element {
  const nextMatchContent = SITE_DATA.home.nextMatch;
  const normalized = MATCHES.map(normalizeMatch)
    .filter((match): match is NonNullable<ReturnType<typeof normalizeMatch>> =>
      Boolean(match),
    )
    .sort((firstMatch, secondMatch) => {
      const firstDate = firstMatch.date
        ? parseDateDDMMYYYY(firstMatch.date)?.getTime()
        : null;
      const secondDate = secondMatch.date
        ? parseDateDDMMYYYY(secondMatch.date)?.getTime()
        : null;

      return (
        (firstDate ?? Number.MAX_SAFE_INTEGER) -
        (secondDate ?? Number.MAX_SAFE_INTEGER)
      );
    });

  const today = new Date();
  const normalizedToday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  const nextMatch =
    normalized.find((match) => {
      const parsedDate = match.date ? parseDateDDMMYYYY(match.date) : null;
      return parsedDate
        ? parsedDate.getTime() >= normalizedToday.getTime()
        : false;
    }) ??
    normalized[0] ??
    null;

  const parsedDate = nextMatch?.date ? parseDateDDMMYYYY(nextMatch.date) : null;
  const remainingDays = parsedDate ? daysUntil(parsedDate) : null;
  const countdownText =
    remainingDays === null || remainingDays < 0
      ? null
      : remainingDays === 0
        ? SITE_DATA.common.labels.today
        : remainingDays === 1
          ? nextMatchContent.countdown.oneDay
          : `${nextMatchContent.countdown.multipleDaysPrefix} ${remainingDays} ${nextMatchContent.countdown.multipleDaysSuffix}`;

  const mapsHref = nextMatch?.address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(nextMatch.address)}`
    : null;

  return (
    <section
      aria-labelledby="home-next-match-title"
      className="border-y border-primary/10 bg-[linear-gradient(180deg,rgba(19,117,208,0.05)_0%,rgba(19,117,208,0.02)_100%)]"
    >
      <div className="grid gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-16">
        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">
              {nextMatchContent.eyebrow}
            </p>
            <h2
              id="home-next-match-title"
              className="text-3xl font-bold tracking-tight text-primary md:text-5xl"
            >
              {nextMatchContent.title}
            </h2>
            {countdownText ? (
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1375d0]">
                {countdownText}
              </p>
            ) : null}
          </div>

          <p className="max-w-xl rounded-md bg-primary/10 p-4 text-base leading-8 md:text-lg">
            {nextMatchContent.description}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="rounded-sm px-7 w-full md:w-1/2"
            >
              <Link href="/calendario">{SITE_DATA.common.cta.viewCalendar}</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="justify-center rounded-sm text-primary hover:bg-transparent hover:text-primary/80 px-7 w-full md:w-1/2"
            >
              <Link
                href="https://desporto.inatel.pt/pt/tournament/1340858/ranking"
                target="_blank"
                rel="noreferrer"
              >
                {nextMatchContent.standingsCta}
              </Link>
            </Button>
          </div>
        </div>

        <div className="space-y-8 rounded-sm border border-[#1375d0]/20 bg-[#1375d0] p-6 text-white shadow-[0_24px_60px_rgba(19,117,208,0.18)] md:p-8">
          {nextMatch ? (
            <>
              <div className="grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
                <TeamLogoAndName
                  teamLogo={nextMatch.home.logo}
                  teamName={nextMatch.home.name}
                />
                <div className="flex items-center justify-center">
                  <span className="text-4xl font-black tracking-[0.3em] text-white/20 md:text-6xl">
                    VS
                  </span>
                </div>
                <TeamLogoAndName
                  teamLogo={nextMatch.away.logo}
                  teamName={nextMatch.away.name}
                />
              </div>

              <div className="grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-2">
                <div className="rounded-sm border border-white/12 bg-white/8 px-4 py-4 flex flex-col gap-3">
                  <div className="">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white flex items-center">
                      <BiCalendar className="mr-2" />
                      <span>{SITE_DATA.common.labels.date}</span>
                    </p>
                    <p className="flex items-center text-base font-semibold text-white">
                      {nextMatch.date || SITE_DATA.common.labels.toBeConfirmed}
                    </p>
                  </div>

                  <div className="">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white flex items-center">
                      <BiTimer className="mr-2" />
                      <span>{SITE_DATA.common.labels.time}</span>
                    </p>
                    <p className="flex items-center text-base font-semibold text-white">
                      {nextMatch.hour
                        ? `${nextMatch.hour}H`
                        : SITE_DATA.common.labels.toBeConfirmed}
                    </p>
                  </div>
                </div>

                <div className="rounded-sm border border-white/12 bg-white/8 px-4 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white flex items-center">
                    <BiMapPin className="mr-2 mt-0.5 shrink-0" />
                    <span>{SITE_DATA.common.labels.location}</span>
                  </p>
                  <p className="mt-3 flex items-start text-base font-semibold text-white">
                    {mapsHref ? (
                      <a
                        href={mapsHref}
                        target="_blank"
                        rel="noreferrer"
                        className="transition-opacity hover:opacity-80 hover:underline"
                      >
                        {nextMatch.address ||
                          SITE_DATA.common.labels.toBeConfirmed}
                      </a>
                    ) : (
                      nextMatch.address || SITE_DATA.common.labels.toBeConfirmed
                    )}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <p className="text-base leading-7 text-white/80">
              {nextMatchContent.emptyState}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
