import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"
import { notFound } from "next/navigation"

import { LocalizedLink } from "@/components/localized-link"
import { Reveal } from "@/components/marketing/reveal"
import { isLocale, type Locale } from "@/i18n/config"
import { getDictionary } from "@/i18n/dictionary"
import { site } from "@/lib/site"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale: raw } = await params
  if (!isLocale(raw)) return {}
  const dict = getDictionary(raw)
  return {
    title: `${dict.nav.about} — ${dict.metadata.siteTitle}`,
    description: dict.metadata.aboutDescription,
    openGraph: {
      title: `${dict.nav.about} — ${dict.metadata.siteTitle}`,
      description: dict.metadata.aboutDescription,
      siteName: dict.metadata.ogSiteName,
      locale: raw === "fr" ? "fr_CA" : "en_CA",
    },
  }
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale: Locale = raw
  const dict = getDictionary(locale)

  return (
    <main id="main" className="flex-1">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
        <Reveal className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand">
            {dict.about.pageEyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {dict.about.title}
          </h1>
        </Reveal>

        <Reveal delay={0.06} className="mt-12 max-w-3xl space-y-10 sm:mt-16 sm:space-y-12">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand sm:text-base">
              {dict.about.loglineHeading}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {dict.about.logline}
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand sm:text-base">
              {dict.about.descriptionHeading}
            </h2>
            <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {dict.about.descriptionParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand sm:text-base">
              {dict.about.synopsisHeading}
            </h2>
            <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {dict.about.synopsisParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.09} className="mt-16 max-w-3xl sm:mt-20">
          <nav
            className="border-t border-border pt-10 sm:pt-12"
            aria-labelledby="about-end-nav-heading"
          >
            <h2
              id="about-end-nav-heading"
              className="mb-6 text-sm font-semibold uppercase tracking-[0.28em] text-muted-foreground"
            >
              {dict.about.endNavHeading}
            </h2>
            <ul className="flex flex-col gap-5 sm:gap-6">
              <li>
                <LocalizedLink
                  locale={locale}
                  href="/"
                  className="inline-flex text-sm font-semibold uppercase tracking-[0.28em] text-brand underline-offset-10 transition hover:underline sm:text-base"
                >
                  ← {dict.nav.home}
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink
                  locale={locale}
                  href={site.screenplays[0].href}
                  className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.28em] text-brand underline-offset-10 transition hover:underline sm:text-base"
                >
                  {dict.home.screenplayCta}
                  <ArrowUpRight className="size-5 sm:size-6" aria-hidden />
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink
                  locale={locale}
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.28em] text-brand underline-offset-10 transition hover:underline sm:text-base"
                >
                  {dict.home.contactCta}
                  <ArrowUpRight className="size-5 sm:size-6" aria-hidden />
                </LocalizedLink>
              </li>
            </ul>
          </nav>
        </Reveal>
      </div>
    </main>
  )
}
