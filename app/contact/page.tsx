import { ContactForm } from "@/components/contact/contact-form";
import { Section } from "@/components/layout";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/sections/shared";
import { JsonLd } from "@/components/seo/json-ld";
import { Card } from "@/components/ui";
import { ServiceIcon, type IconName } from "@/components/visuals";
import { contactInfoBlocks, contactIntro } from "@/data/contact";
import { siteBrand } from "@/data/site";
import { routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us: Book a Free Strategy Call",
  description:
    "Contact Deal in Dev to discuss SaaS and CRM development, custom app development or AI automation for your business. Book a free strategy call and get a reply within one business day.",
  path: routes.contact,
});

const calendlyUrl =
  "https://calendly.com/connectcallaiofficial/dealindev-consultation-call?hide_gdpr_banner=1&background_color=04120d&text_color=ecfdf5&primary_color=34d399";

const infoIcons: IconName[] = ["chat", "calendar", "target"];

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Deal in Dev",
  url: `${siteBrand.url}${routes.contact}`,
  mainEntity: {
    "@type": "ProfessionalService",
    "@id": `${siteBrand.url}/#service`,
    name: siteBrand.name,
    email: siteBrand.email,
    areaServed: { "@type": "Country", name: siteBrand.areaServed },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: siteBrand.email,
      areaServed: "US",
      availableLanguage: "English",
    },
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactJsonLd} />
      <PageHero {...contactIntro} breadcrumbs={[{ name: "Contact", path: routes.contact }]} />

      <Section tone="light" aria-label="Contact form and details">
        <Reveal className="mb-8">
          <a
            href="#book-a-call"
            className="focus-ring group flex flex-col items-start justify-between gap-4 rounded-2xl border border-accent/30 bg-accent-soft p-5 transition-colors hover:border-accent sm:flex-row sm:items-center md:p-6"
          >
            <div className="flex items-center gap-4">
              <ServiceIcon name="calendar" className="h-12 w-12 shrink-0" />
              <div className="space-y-1">
                <p className="font-semibold text-foreground">Prefer to talk? Book a free call instantly.</p>
                <p className="text-sm text-foreground-muted">
                  Skip the form and pick a time on our calendar below.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors group-hover:bg-primary-hover">
              View calendar
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4 animate-bounce"
                aria-hidden
              >
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </span>
          </a>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-10">
          <Reveal className="min-w-0">
            <Card className="space-y-8 p-7 shadow-md md:p-10">
              <ContactForm />
            </Card>
          </Reveal>

          <div className="space-y-5">
            {contactInfoBlocks.map((block, index) => (
              <Reveal key={block.title} delay={index * 0.08}>
                <Card className="flex gap-5 p-6">
                  <ServiceIcon name={infoIcons[index] ?? "chat"} className="h-12 w-12" />
                  <div className="min-w-0 space-y-1.5">
                    <h2 className="label text-accent-text">{block.title}</h2>
                    {"href" in block ? (
                      <a
                        href={block.href}
                        className="focus-ring block break-words rounded-sm font-semibold text-foreground transition-colors hover:text-accent-text"
                      >
                        {block.detail}
                      </a>
                    ) : (
                      <p className="font-semibold text-foreground">{block.detail}</p>
                    )}
                    <p className="text-sm leading-relaxed text-foreground-muted">{block.helper}</p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="dark" aria-label="Book a consultation call" id="book-a-call" className="scroll-mt-20">
        <Reveal className="space-y-8">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <p className="label text-accent-text">Book a call</p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Pick a time that works for you
            </h2>
            <p className="text-foreground-muted">
              Schedule a free consultation call directly on our calendar. No back-and-forth emails.
            </p>
          </div>
          <Card className="overflow-hidden p-0 shadow-md">
            <iframe
              src={calendlyUrl}
              title="Book a Deal in Dev consultation call"
              loading="lazy"
              className="h-[700px] w-full border-0"
            />
          </Card>
        </Reveal>
      </Section>
    </>
  );
}
