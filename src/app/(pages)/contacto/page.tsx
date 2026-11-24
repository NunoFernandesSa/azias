import type { Metadata } from "next";
// ----------- components -----------
import PageIntro from "@/src/components/common/PageIntro";
import ContactCard from "@/src/components/features/contact/ContactCard";
import MapsCard from "@/src/components/features/contact/MapsCard";
import { SiteSection } from "@/src/components/layout/SiteSection";
import { SITE_DATA } from "@/src/constants/content/site-data.constants";

export const metadata: Metadata = {
  title: SITE_DATA.seo.contact.title,
  description: SITE_DATA.seo.contact.description,
  openGraph: {
    title: SITE_DATA.seo.contact.title,
    description: SITE_DATA.seo.contact.description,
  },
};

export default function ContactPage() {
  const contactPageContent = SITE_DATA.pages.contact;

  return (
    <SiteSection className="pt-28 md:pt-32" size="wide">
      <PageIntro
        eyebrow={contactPageContent.eyebrow}
        title={contactPageContent.title}
        description={contactPageContent.description}
      />

      <div className="grid gap-14 pt-12 md:pt-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <ContactCard />
        <MapsCard />
      </div>
    </SiteSection>
  );
}
