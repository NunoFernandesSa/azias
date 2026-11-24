// ---------- components ----------
import Link from "next/link";
import { JSX } from "react";
import { Button } from "../../ui/button";
import { CONTACT } from "@/src/constants/data/contact.constants";
import { SITE_DATA } from "@/src/constants/content/site-data.constants";

/**
 * A card component that displays a Google Maps iframe with the
 * location of Campo de Futebol da Manguela.
 *
 * @returns {JSX.Element} - the MapsCard component
 */
export default function MapsCard(): JSX.Element {
  const mapsCardContent = SITE_DATA.pages.contact.mapsCard;
  const googleMapsLink = CONTACT.mapsHref;

  return (
    <section aria-labelledby="map-card-title" className="space-y-8">
      <div className="space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">
          {mapsCardContent.eyebrow}
        </p>
        <div className="space-y-3">
          <h2
            id="map-card-title"
            className="text-3xl font-bold tracking-tight text-primary md:text-4xl"
          >
            {mapsCardContent.title}
          </h2>
          <p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
            {mapsCardContent.description}
          </p>
        </div>
      </div>

      <div className="space-y-5">
        <iframe
          title={mapsCardContent.iframeTitle}
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2975.3848121857786!2d-8.365324423425053!3d41.77691977174226!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd250f08fdba3cb3%3A0xc741083a73dd31e1!2sCampo%20de%20Futebol%20da%20Manguela!5e0!3m2!1sfr!2spt!4v1767123579062!5m2!1sfr!2spt"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[420px] w-full border border-primary/10"
        />

        <div className="flex justify-end">
          <Button
            asChild
            variant="outline"
            className="rounded-sm text-primary hover:text-primary"
          >
            <Link href={googleMapsLink} target="_blank" rel="noreferrer">
              {SITE_DATA.common.cta.openGoogleMaps}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
