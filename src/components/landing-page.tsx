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

const WHATSAPP_NUMBER = "249123456789"; // placeholder — replace with real ASKS number
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

const HERO_CONTENT = {
  en: {
    headline: "Empowering Sudan's Future Leaders.",
    subhead:
      "A comprehensive journey from Kindergarten to Secondary Excellence.",
  },
  ar: {
    headline: "تمكين قادة المستقبل في السودان.",
    subhead: "رحلة شاملة من رياض الأطفال إلى التميز الثانوي.",
  },
} as const;

export function LandingPage() {
  const { language } = useLanguage();
  const hero = HERO_CONTENT[language];

  return (
    <>
      <main className="min-h-screen">
        {/* Hero Section */}
        <section
          className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-4 py-16 text-center sm:min-h-[90vh] sm:px-6 md:px-8"
          aria-labelledby="hero-heading"
        >
          {/* Hero background — add hero-placeholder.jpg to /public for a custom image */}
          <div
            className="absolute inset-0 z-0 bg-gradient-to-br from-asks-navy via-asks-navy to-asks-navy/95"
            aria-hidden
          />

          <div className="relative z-10 mx-auto max-w-3xl">
            <h1
              id="hero-heading"
              className="text-3xl font-bold tracking-tight text-white drop-shadow-md sm:text-4xl md:text-5xl lg:text-6xl"
            >
              {hero.headline}
            </h1>
            <p className="mt-4 text-lg text-white/90 sm:text-xl md:mt-6 md:text-2xl">
              {hero.subhead}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-6">
              <Link
                href="#apply"
                className="inline-flex items-center justify-center rounded-lg bg-asks-gold px-6 py-3.5 text-base font-semibold text-asks-navy shadow-lg transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-asks-gold focus:ring-offset-2 focus:ring-offset-asks-navy sm:px-8 sm:py-4"
              >
                Apply for 2026
              </Link>
              <Link
                href="#tour"
                className="inline-flex items-center justify-center rounded-lg border-2 border-white/80 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-asks-navy sm:px-8 sm:py-4"
              >
                Virtual Tour
              </Link>
            </div>
          </div>
        </section>

        {/* Academic Pathway */}
        <section
          className="border-t border-border bg-background px-4 py-16 sm:px-6 md:px-8"
          aria-labelledby="pathway-heading"
        >
          <div className="mx-auto max-w-6xl">
            <h2
              id="pathway-heading"
              className="text-center text-2xl font-bold text-foreground sm:text-3xl md:text-4xl"
            >
              Academic Pathway
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground sm:text-lg">
              From foundation to excellence — one journey, three stages.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <PathwayCard
                title="Kindergarten (Foundation)"
                description="Nurturing curiosity and confidence in our youngest learners."
                icon={<Baby className="h-10 w-10 text-asks-gold" />}
                href="#kindergarten"
              />
              <PathwayCard
                title="Primary (Discovery)"
                description="Building strong foundations in literacy, numeracy, and character."
                icon={<BookOpen className="h-10 w-10 text-asks-gold" />}
                href="#primary"
              />
              <PathwayCard
                title="Secondary (Excellence)"
                description="Rigorous academics and leadership readiness for the next chapter."
                icon={<GraduationCap className="h-10 w-10 text-asks-gold" />}
                href="#secondary"
              />
            </div>
          </div>
        </section>

        {/* Why ASKS? */}
        <section
          className="border-t border-border bg-muted/40 px-4 py-16 sm:px-6 md:px-8"
          aria-labelledby="why-heading"
        >
          <div className="mx-auto max-w-6xl">
            <h2
              id="why-heading"
              className="text-center text-2xl font-bold text-foreground sm:text-3xl md:text-4xl"
            >
              Why ASKS?
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground sm:text-lg">
              Where tradition meets excellence.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <ValueCard
                title="British & Sudanese Curriculum"
                description="A blend of internationally recognised standards and local relevance for a globally minded education."
                icon={<BookMarked className="h-10 w-10 text-asks-gold" />}
              />
              <ValueCard
                title="Islamic Ethos"
                description="Values-led learning in an environment that honours faith, respect, and community."
                icon={<Heart className="h-10 w-10 text-asks-gold" />}
              />
              <ValueCard
                title="State-of-the-art Labs"
                description="Science and technology facilities that inspire hands-on discovery and innovation."
                icon={<FlaskConical className="h-10 w-10 text-asks-gold" />}
              />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border bg-primary px-4 py-12 text-primary-foreground sm:px-6 md:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <h3 className="text-lg font-semibold">Al Salam Kings Schools</h3>
                <p className="mt-2 text-sm opacity-90">Khartoum, Sudan</p>
                <address className="mt-3 flex items-start gap-2 text-sm not-italic opacity-90">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span>
                    Khartoum, Sudan
                    <br />
                    (Address line placeholder)
                  </span>
                </address>
              </div>
              <div>
                <h3 className="text-lg font-semibold">Contact</h3>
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
                <h3 className="text-lg font-semibold">Follow Us</h3>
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
              © {new Date().getFullYear()} Al Salam Kings Schools. All rights
              reserved.
            </p>
          </div>
        </footer>
      </main>

      {/* WhatsApp FAB */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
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
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
}) {
  return (
    <article className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition hover:shadow-md">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10" aria-hidden>
        {icon}
      </div>
      <h3 className="mt-4 text-xl font-semibold text-card-foreground">{title}</h3>
      <p className="mt-2 flex-1 text-muted-foreground">{description}</p>
      <Link
        href={href}
        className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:underline"
      >
        Learn More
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
    <article className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10" aria-hidden>
        {icon}
      </div>
      <h3 className="mt-4 text-xl font-semibold text-card-foreground">{title}</h3>
      <p className="mt-2 text-muted-foreground">{description}</p>
    </article>
  );
}
