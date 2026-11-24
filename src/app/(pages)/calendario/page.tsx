import type { Metadata } from "next";
import PageIntro from "@/src/components/common/PageIntro";
import CalendarSection from "@/src/components/features/calendar/CalendarSection";
import { SiteSection } from "@/src/components/layout/SiteSection";
import { SITE_DATA } from "@/src/constants/content/site-data.constants";
import { JSX } from "react";

export const metadata: Metadata = {
  title: SITE_DATA.seo.calendar.title,
  description: SITE_DATA.seo.calendar.description,
  openGraph: {
    title: SITE_DATA.seo.calendar.title,
    description: SITE_DATA.seo.calendar.description,
  },
};

/**
 * @description Calendar page component
 * @returns JSX.Element
 */
export default function CalendarPage(): JSX.Element {
  const calendarPageContent = SITE_DATA.pages.calendar;

  return (
    <SiteSection className="pt-28 md:pt-32" size="wide">
      <PageIntro
        eyebrow={calendarPageContent.eyebrow}
        title={calendarPageContent.title}
        description={calendarPageContent.description}
      />

      <div className="pt-12 md:pt-16">
        <CalendarSection />
      </div>
    </SiteSection>
  );
}
