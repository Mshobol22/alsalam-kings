"use client";

import Link from "next/link";
import {
  Baby,
  BookOpen,
  GraduationCap,
  BookMarked,
  Heart,
  FlaskConical,
  MapPin,
  Phone,
  MessageCircle,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";
import { useLanguage } from "@/components/language-context";
import { translations } from "@/lib/translations";

const WHATSAPP_NUMBER = "249123456789";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

// High-quality Unsplash placeholders (use ?w=1920&q=80 for optimal loading)
const UNSPLASH = {
  hero:
    "https://images.unsplash.com/photo-1562774053-701939374585?w=1920&q=80", // college building
  gallery: [
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80", // students learning
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80", // classroom
    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80", // school building
  ],
} as const;

export function LandingPage() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <>
      <main className="min-h-screen">
        {/* Hero Section — background image + dark overlay */}
        <section
          id="home"
          className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-4 py-16 text-center sm:min-h-[90vh] sm:px-6 md:px-8"
          aria-labelledby="hero-heading"
        >
          <div
            className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${UNSPLASH.hero})` }}
            aria-hidden
          />
          <div
            className="absolute inset-0 z-[1] bg-gradient-to-br from-asks-navy/90 via-asks-navy/85 to-asks-navy/80"
            aria-hidden
          />
          <div className="relative z-10 mx-auto max-w-3xl">
            <h1
              id="hero-heading"
              className="text-3xl font-bold tracking-tight text-white drop-shadow-md sm:text-4xl md:text-5xl lg:text-6xl"
            >
              {t.hero_title}
            </h1>
            <p className="mt-4 text-lg text-white/90 sm:text-xl md:mt-6 md:text-2xl">
              {t.hero_subhead}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-6">
              <Link
                href="#apply"
                className="inline-flex items-center justify-center rounded-lg bg-asks-gold px-6 py-3.5 text-base font-semibold text-asks-navy shadow-lg transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-asks-gold focus:ring-offset-2 focus:ring-offset-asks-navy sm:px-8 sm:py-4"
              >
                {t.hero_cta_apply}
              </Link>
              <Link
                href="#tour"
                className="inline-flex items-center justify-center rounded-lg border-2 border-white/80 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-asks-navy sm:px-8 sm:py-4"
              >
                {t.hero_cta_tour}
              </Link>
            </div>
          </div>
        </section>

        {/* Admissions */}
        <section
          id="admissions"
          className="border-t border-border bg-background px-4 py-12 sm:px-6 md:px-8"
          aria-labelledby="admissions-heading"
        >
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="admissions-heading"
              className="text-2xl font-bold text-foreground sm:text-3xl"
            >
              {t.admissions_heading}
            </h2>
            <p className="mt-4 text-muted-foreground sm:text-lg">
              {t.admissions_subhead}
            </p>
            <Link
              href="#apply"
              className="mt-6 inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition hover:opacity-90"
            >
              {t.hero_cta_apply}
            </Link>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="border-t border-border bg-muted/30 px-4 py-12 sm:px-6 md:px-8"
          aria-labelledby="about-heading"
        >
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="about-heading"
              className="text-2xl font-bold text-foreground sm:text-3xl"
            >
              {t.about_heading}
            </h2>
            <p className="mt-4 text-muted-foreground sm:text-lg">
              {t.about_body}
            </p>
          </div>
        </section>

        {/* Academic Pathway / Programs */}
        <section
          id="academics"
          className="border-t border-border bg-background px-4 py-16 sm:px-6 md:px-8"
          aria-labelledby="pathway-heading"
        >
          <div className="mx-auto max-w-6xl">
            <h2
              id="pathway-heading"
              className="text-center text-2xl font-bold text-foreground sm:text-3xl md:text-4xl"
            >
              {t.programs_heading}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground sm:text-lg">
              {t.programs_subhead}
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <PathwayCard
                title={t.program_kinder_title}
                description={t.program_kinder_desc}
                icon={<Baby className="h-10 w-10 text-asks-gold" />}
                href="#kindergarten"
                learnMore={t.learn_more}
              />
              <PathwayCard
                title={t.program_primary_title}
                description={t.program_primary_desc}
                icon={<BookOpen className="h-10 w-10 text-asks-gold" />}
                href="#primary"
                learnMore={t.learn_more}
              />
              <PathwayCard
                title={t.program_secondary_title}
                description={t.program_secondary_desc}
                icon={<GraduationCap className="h-10 w-10 text-asks-gold" />}
                href="#secondary"
                learnMore={t.learn_more}
              />
            </div>
          </div>
        </section>

        {/* Why Choose Us — pattern background */}
        <section
          id="why"
          className="relative border-t border-border px-4 py-16 sm:px-6 md:px-8"
          aria-labelledby="why-heading"
        >
          <div
            className="absolute inset-0 z-0 bg-muted/50"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
            aria-hidden
          />
          <div className="relative z-10 mx-auto max-w-6xl">
            <h2
              id="why-heading"
              className="text-center text-2xl font-bold text-foreground sm:text-3xl md:text-4xl"
            >
              {t.why_heading}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground sm:text-lg">
              {t.why_subhead}
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <ValueCard
                title={t.why_curriculum_title}
                description={t.why_curriculum_desc}
                icon={<BookMarked className="h-10 w-10 text-asks-gold" />}
              />
              <ValueCard
                title={t.why_ethos_title}
                description={t.why_ethos_desc}
                icon={<Heart className="h-10 w-10 text-asks-gold" />}
              />
              <ValueCard
                title={t.why_labs_title}
                description={t.why_labs_desc}
                icon={<FlaskConical className="h-10 w-10 text-asks-gold" />}
              />
            </div>
          </div>
        </section>

        {/* Gallery — Unsplash placeholders */}
        <section
          id="gallery"
          className="border-t border-border bg-background px-4 py-16 sm:px-6 md:px-8"
          aria-labelledby="gallery-heading"
        >
          <div className="mx-auto max-w-6xl">
            <h2
              id="gallery-heading"
              className="text-center text-2xl font-bold text-foreground sm:text-3xl"
            >
              {t.nav_gallery}
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
              {UNSPLASH.gallery.map((src, i) => (
                <div
                  key={i}
                  className="aspect-[4/3] overflow-hidden rounded-xl bg-muted shadow-sm"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt=""
                    className="h-full w-full object-cover"
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer / Contact */}
        <footer
          id="contact"
          className="border-t border-border bg-primary px-4 py-12 text-primary-foreground sm:px-6 md:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <h3 className="text-lg font-semibold">{t.footer_school_name}</h3>
                <p className="mt-2 text-sm opacity-90">{t.footer_location}</p>
                <address className="mt-3 flex items-start gap-2 text-sm not-italic opacity-90">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span>{t.footer_address_placeholder}</span>
                </address>
              </div>
              <div>
                <h3 className="text-lg font-semibold">{t.footer_contact}</h3>
                <ul className="mt-3 space-y-2 text-sm opacity-90">
                  <li>
                    <a
                      href="tel:+249123456789"
                      className="flex items-center gap-2 transition hover:underline"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden />
                      +249 123 456 789
                    </a>
                  </li>
                  <li>
                    <a
                      href="tel:+249987654321"
                      className="flex items-center gap-2 transition hover:underline"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden />
                      +249 987 654 321
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold">{t.footer_follow}</h3>
                <nav className="mt-3 flex gap-4" aria-label="Social links">
                  <a
                    href="#facebook"
                    className="rounded-full p-2 transition hover:bg-white/10"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a
                    href="#twitter"
                    className="rounded-full p-2 transition hover:bg-white/10"
                    aria-label="Twitter"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                  <a
                    href="#instagram"
                    className="rounded-full p-2 transition hover:bg-white/10"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a
                    href="#linkedin"
                    className="rounded-full p-2 transition hover:bg-white/10"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                </nav>
              </div>
            </div>
            <p className="mt-10 border-t border-white/20 pt-8 text-center text-sm opacity-80">
              © {new Date().getFullYear()} {t.footer_school_name}. {t.footer_copyright}
            </p>
          </div>
        </footer>
      </main>

      {/* WhatsApp FAB — use logical position for RTL */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 end-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle className="h-7 w-7" aria-hidden />
      </a>
    </>
  );
}

function PathwayCard({
  title,
  description,
  icon,
  href,
  learnMore,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  learnMore: string;
}) {
  return (
    <article className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition hover:scale-[1.02] hover:shadow-md">
      <div
        className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
        aria-hidden
      >
        {icon}
      </div>
      <h3 className="mt-4 text-xl font-semibold text-card-foreground">{title}</h3>
      <p className="mt-2 flex-1 text-muted-foreground">{description}</p>
      <Link
        href={href}
        className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:underline"
      >
        {learnMore}
        <span className="sr-only"> — {title}</span>
      </Link>
    </article>
  );
}

function ValueCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <article className="rounded-xl border border-border bg-card/95 p-6 shadow-sm backdrop-blur">
      <div
        className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
        aria-hidden
      >
        {icon}
      </div>
      <h3 className="mt-4 text-xl font-semibold text-card-foreground">{title}</h3>
      <p className="mt-2 text-muted-foreground">{description}</p>
    </article>
  );
}
