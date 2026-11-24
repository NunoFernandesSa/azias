// ---------- React/Next ----------
import Image from "next/image";
import { JSX } from "react";

// ---------- Components ----------
import CaptainBadge from "./CaptainBadge";

// ---------- Types ----------
import { PlayerProps } from "@/src/types/team-props";

// ---------- Utils ----------
import { cn } from "@/lib/utils";
import { SITE_DATA } from "@/src/constants/content/site-data.constants";

/**
 * A card component for a player.
 * @param {string} imageUrl - image URL of the player
 * @param {string} props.name - name of the player
 * @param {number} props.age - age of the player
 * @param {boolean} props.isCaptain - whether the player is the captain or not
 * @param {object} props.stats - additional stats of the player
 * @param {string} props.className - additional CSS classes for the component
 * @returns {JSX.Element} - the player card component
 */
export default function PlayerCard({
  imageUrl,
  name,
  number,
  age,
  isCaptain,
  stats,
  className,
}: PlayerProps): JSX.Element {
  const playerCardContent = SITE_DATA.pages.team.cards;
  const hasNumber = typeof number === "number" && number > 0;
  const statItems = [
    { label: playerCardContent.stats.matches, value: stats?.matches },
    { label: playerCardContent.stats.goals, value: stats?.goals },
    { label: playerCardContent.stats.assists, value: stats?.assists },
  ].filter((item) => item.value !== undefined);

  return (
    <article
      className={cn(
        "group relative isolate border-b border-primary/10 pb-5 text-primary transition-all duration-300",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 z-10 text-8xl font-black text-primary/50 transition-transform duration-500 group-hover:scale-110"
      >
        {hasNumber ? String(number).padStart(2, "0") : "00"}
      </div>

      {/* ----- Captain badge ----- */}
      {isCaptain && <CaptainBadge />}

      {/* ----- Container image ----- */}
      <div className="relative aspect-[4/5] w-full overflow-hidden border border-primary/10 bg-muted/30">
        {/* ----- Gradient overlay ----- */}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-primary/82 via-primary/18 to-transparent" />
        {/* ----- Player image ----- */}
        <Image
          src={imageUrl}
          alt={name}
          sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw"
          quality={90}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          width={480}
          height={640}
        />
      </div>

      {/* ----- Content ----- */}
      <div className="relative z-10 space-y-5 pt-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary/65 sm:text-[11px]">
              {playerCardContent.playerEyebrow}
            </p>
            <div className="mt-2 flex flex-col items-start gap-2">
              <h3 className="break-words text-lg font-bold leading-tight tracking-tight text-primary md:text-xl">
                {name}
              </h3>
            </div>
          </div>

          {age ? (
            <span className="shrink-0 border border-primary/10 px-3 py-1 text-[11px] font-semibold text-primary/75 sm:text-xs">
              {age} {SITE_DATA.common.labels.ageSuffix}
            </span>
          ) : null}
        </div>

        {statItems.length > 0 ? (
          <div className="grid grid-cols-3 gap-3 border-t border-primary/10 pt-4">
            {statItems.map((item) => (
              <div
                key={item.label}
                className="flex min-h-[72px] flex-col justify-center text-left"
              >
                <div className="text-xl font-bold text-primary md:text-2xl">
                  {item.value}
                </div>
                <div className="mt-1 flex min-h-[24px] w-full items-center text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground leading-tight sm:text-[11px]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
