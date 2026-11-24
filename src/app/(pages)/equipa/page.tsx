// ---------- React/Next ----------
import type { Metadata } from "next";
import { JSX } from "react";

// ---------- Components ----------
import PageIntro from "@/src/components/common/PageIntro";
import CoachCard from "@/src/components/features/team/CoachCard";
import PlayerCard from "@/src/components/features/team/PlayerCard";
import { PlayersSection } from "@/src/components/features/team/PlayerSection";
import { SiteSection } from "@/src/components/layout/SiteSection";
import { SITE_DATA } from "@/src/constants/content/site-data.constants";

// ---------- Constants ----------
import {
  Coachs,
  Defenders,
  Forwards,
  Goalkeepers,
  Midfielders,
} from "@/src/constants/data/team.constants";

export const metadata: Metadata = {
  title: SITE_DATA.seo.team.title,
  description: SITE_DATA.seo.team.description,
  openGraph: {
    title: SITE_DATA.seo.team.title,
    description: SITE_DATA.seo.team.description,
  },
};

/**
 * A page that displays the team's players, coaches and other staff for the 2025/2026 season.
 * @returns {JSX.Element} - the team page component
 */
export default function TeamPage(): JSX.Element {
  const coaches = Coachs.filter(({ name }) => name.trim().length > 0);
  const teamPageContent = SITE_DATA.pages.team;
  const squadSections = [
    {
      sectionName: teamPageContent.sections.goalkeepers.title,
      description: teamPageContent.sections.goalkeepers.description,
      players: Goalkeepers,
    },
    {
      sectionName: teamPageContent.sections.defenders.title,
      description: teamPageContent.sections.defenders.description,
      players: Defenders,
    },
    {
      sectionName: teamPageContent.sections.midfielders.title,
      description: teamPageContent.sections.midfielders.description,
      players: Midfielders,
    },
    {
      sectionName: teamPageContent.sections.forwards.title,
      description: teamPageContent.sections.forwards.description,
      players: Forwards,
    },
  ];

  return (
    <SiteSection className="pt-28 md:pt-32" size="wide">
      <div className="space-y-12">
        <PageIntro
          eyebrow={teamPageContent.eyebrow}
          title={teamPageContent.title}
          description={teamPageContent.description}
        />

        {squadSections.map(({ sectionName, description, players }) => (
          <PlayersSection
            key={sectionName}
            sectionName={sectionName}
            description={description}
            count={players.length}
          >
            {players.map((player) => (
              <PlayerCard key={player.id} {...player} />
            ))}
          </PlayersSection>
        ))}

        {coaches.length > 0 ? (
          <PlayersSection
            sectionName={teamPageContent.sections.coaches.title}
            eyebrowLabel={teamPageContent.sections.coaches.eyebrow}
            description={teamPageContent.sections.coaches.description}
            count={coaches.length}
          >
            {coaches.map((coach, index) => (
              <CoachCard
                key={`${coach.name}-${index}`}
                imageUrl={coach.imageUrl}
                name={coach.name}
                job={coach.job}
                age={coach.age}
              />
            ))}
          </PlayersSection>
        ) : null}
      </div>
    </SiteSection>
  );
}
