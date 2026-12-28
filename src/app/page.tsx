import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { MarqueeBand } from "@/components/marquee-band";
import { WorkSection } from "@/components/work-section";
import { AboutSection } from "@/components/about-section";
import { StackSection } from "@/components/stack-section";
import { DailySignalSection } from "@/components/daily-signal-section";
import { ContactSection } from "@/components/contact-section";
import { SiteFooter } from "@/components/site-footer";
import { PROFILE } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site";

export default function Home() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    alternateName: "Sarveshwaran K",
    url: siteUrl,
    mainEntityOfPage: siteUrl,
    image: new URL(PROFILE.avatar, siteUrl).toString(),
    jobTitle: "Software & Game Developer",
    description:
      "Software and game developer from Coimbatore, Tamil Nadu, building real-time data platforms, AI tools, security systems and interactive experiences.",
    email: `mailto:${PROFILE.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Sri Ramakrishna Engineering College",
    },
    knowsAbout: [
      "Full-Stack Development",
      "Artificial Intelligence",
      "Security Engineering",
      "Real-Time Data Visualisation",
      "Game Development",
    ],
    sameAs: [PROFILE.github, PROFILE.linkedin, PROFILE.x, PROFILE.threads],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />
      <main id="main" data-page-content className="relative">
        <Hero />
        <MarqueeBand />
        <WorkSection />
        <AboutSection />
        <StackSection />
        <DailySignalSection />
        <ContactSection />
      </main>
      <div data-page-content>
        <SiteFooter />
      </div>
    </>
  );
}
