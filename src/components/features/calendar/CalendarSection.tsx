import { MATCHES } from "@/src/constants/data/calendar.constants";
import { Match } from "@/src/constants/data/types";
import { BiCalendar, BiMapPin, BiTrophy } from "react-icons/bi";
import { JSX } from "react";
import { TEAMS } from "@/src/constants/data/teams.constants";
import { SITE_DATA } from "@/src/constants/content/site-data.constants";

type CalendarMatch = {
  id: string;
  roundLabel: string;
  championship: string;
  jornada: number;
  date: string;
  hour: string;
  address: string;
  homeTeam: string;
  awayTeam: string;
  isHome: boolean | null;
  homeScore: number | null;
  awayScore: number | null;
  isPlayed: boolean;
};

function parseDate(value: string): Date | null {
  if (!value) return null;

  const isoMatch = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) {
    const [, year, month, day] = isoMatch;
    const parsed = new Date(Number(year), Number(month) - 1, Number(day));
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }

  const strictMatch = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (strictMatch) {
    const [, day, month, year] = strictMatch;
    const parsed = new Date(Number(year), Number(month) - 1, Number(day));
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function formatDate(value: string): string {
  const parsed = parseDate(value);
  if (!parsed) return value || SITE_DATA.common.labels.toBeConfirmed;

  return new Intl.DateTimeFormat("pt-PT", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

function formatTime(value: string | null | undefined): string {
  if (!value) return "";
  return value.slice(0, 5);
}

function normalizeCalendarItem(item: Match): CalendarMatch {
  const isHome = item.homeTeam.documentId === TEAMS.azias.documentId;
  return {
    id: item.documentId,
    roundLabel: item.round,
    championship: item.competition.name,
    jornada: item.roundNumber ?? 0,
    date: item.date ?? "",
    hour: formatTime(item.time),
    address: item.venue ? `${item.venue.name}, ${item.venue.city}` : "",
    homeTeam: item.homeTeam.name,
    awayTeam: item.awayTeam.name,
    isHome,
    homeScore: item.homeScore ?? null,
    awayScore: item.awayScore ?? null,
    isPlayed: item.status === "played",
  };
}

function getVenueLabel(isHome: boolean | null): string {
  if (isHome === null) return SITE_DATA.calendarSection.list.venueUnknown;
  return isHome
    ? SITE_DATA.calendarSection.list.venueHome
    : SITE_DATA.calendarSection.list.venueAway;
}

function getScoreLabel(match: CalendarMatch): string {
  if (!match.isPlayed) return SITE_DATA.calendarSection.list.scorePending;
  return `${match.homeScore ?? "-"} - ${match.awayScore ?? "-"}`;
}

export default function CalendarSection(): JSX.Element {
  const calendarContent = SITE_DATA.calendarSection;
  const matches = MATCHES.map(normalizeCalendarItem).sort((a, b) => {
    const dateA = parseDate(a.date)?.getTime() ?? Number.MAX_SAFE_INTEGER;
    const dateB = parseDate(b.date)?.getTime() ?? Number.MAX_SAFE_INTEGER;
    return dateA - dateB;
  });

  const homeMatches = matches.filter((match) => match.isHome === true).length;
  const awayMatches = matches.filter((match) => match.isHome === false).length;
  const playedMatches = matches.filter((match) => match.isPlayed).length;
  const nextMatch = matches.find((match) => {
    const parsedDate = parseDate(match.date);
    if (!parsedDate) return false;

    const today = new Date();
    const normalizedToday = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
    );

    return parsedDate.getTime() >= normalizedToday.getTime();
  });
  const latestResult = [...matches].reverse().find((match) => match.isPlayed);
  const seasonOverview = [
    { label: calendarContent.aside.overview.matches, value: matches.length },
    { label: calendarContent.aside.overview.home, value: homeMatches },
    { label: calendarContent.aside.overview.away, value: awayMatches },
    { label: calendarContent.aside.overview.played, value: playedMatches },
  ];

  return (
    <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <aside className="space-y-10 lg:sticky lg:top-28 lg:self-start">
        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">
            {calendarContent.aside.eyebrow}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-primary md:text-4xl">
            {calendarContent.aside.title}
          </h2>
          <p className="text-base leading-8 text-muted-foreground md:text-lg">
            {calendarContent.aside.description}
          </p>
        </div>

        <div className="space-y-5 border-t border-primary/10 pt-6">
          {seasonOverview.map((item) => (
            <div
              key={item.label}
              className="flex items-end justify-between border-b border-primary/8 pb-4"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {item.label}
              </p>
              <p className="text-3xl font-bold tracking-tight text-primary">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-5 border-t border-primary/10 pt-6">
          <div className="rounded-lg bg-accent/10 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary/70">
              {calendarContent.aside.nextMatch.eyebrow}
            </p>
            <p className="mt-2 text-lg font-bold text-primary">
              {nextMatch
                ? `${nextMatch.homeTeam} vs ${nextMatch.awayTeam}`
                : calendarContent.aside.nextMatch.emptyTitle}
            </p>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              {nextMatch
                ? `${formatDate(nextMatch.date)}${nextMatch.hour ? ` às ${nextMatch.hour}` : ""}`
                : calendarContent.aside.nextMatch.emptyDescription}
            </p>
          </div>

          <div className="rounded-lg bg-primary/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary/70">
              {calendarContent.aside.latestResult.eyebrow}
            </p>
            <p className="mt-2 text-lg font-bold text-primary">
              {latestResult
                ? `${latestResult.homeTeam} ${getScoreLabel(latestResult)} ${latestResult.awayTeam}`
                : calendarContent.aside.latestResult.emptyTitle}
            </p>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              {latestResult
                ? `${formatDate(latestResult.date)} · ${latestResult.championship}`
                : calendarContent.aside.latestResult.emptyDescription}
            </p>
          </div>
        </div>
      </aside>

      <div className="border-t border-primary/10 lg:border-l lg:border-t-0 lg:pl-10">
        {matches.map((match, index) => (
          <article
            key={match.id}
            className={`grid gap-5 border-b border-primary/10 px-4 py-10 md:grid-cols-[9.5rem_1fr] md:gap-8 ${
              index === 0 ? "pt-0" : ""
            } ${index % 2 === 1 ? "bg-accent/20" : ""}`}
          >
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70">
                {match.jornada > 0
                  ? `Jornada ${match.jornada}`
                  : match.roundLabel}
              </p>
              <p className="text-2xl font-bold leading-tight tracking-tight text-primary">
                {formatDate(match.date)}
              </p>
              <p className="text-sm font-medium text-muted-foreground">
                {match.hour
                  ? `${match.hour}H`
                  : calendarContent.list.hourFallback}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  <BiTrophy />
                  {match.championship}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {getVenueLabel(match.isHome)}
                </span>
              </div>

              <div className="grid gap-3 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
                <p className="text-xl font-bold tracking-tight text-primary lg:text-2xl">
                  {match.homeTeam}
                </p>

                <div className="flex items-center justify-start lg:justify-center">
                  <span className="border-b border-primary/25 px-3 py-1 text-sm font-bold uppercase tracking-[0.24em] text-primary">
                    {getScoreLabel(match)}
                  </span>
                </div>

                <p className="text-xl font-bold tracking-tight text-primary lg:text-2xl lg:text-right">
                  {match.awayTeam}
                </p>
              </div>

              <div className="grid gap-3 text-sm text-muted-foreground md:grid-cols-[1fr_auto] md:items-start">
                <p className="flex items-start">
                  <BiMapPin className="mr-2 mt-0.5 shrink-0 text-primary" />
                  <span>
                    {match.address || calendarContent.list.venueFallback}
                  </span>
                </p>
                <p className="flex items-center text-primary/75">
                  <BiCalendar className="mr-2" />
                  {match.isPlayed
                    ? calendarContent.list.played
                    : calendarContent.list.scheduled}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
