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
    title: `${dict.nav.cast} — ${dict.metadata.siteTitle}`,
    description: dict.metadata.castDescription,
    openGraph: {
      title: `${dict.nav.cast} — ${dict.metadata.siteTitle}`,
      description: dict.metadata.castDescription,
      siteName: dict.metadata.ogSiteName,
      locale: raw === "fr" ? "fr_CA" : "en_CA",
    },
  }
}

export default async function CastPage({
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
            {dict.cast.eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {dict.cast.title}
          </h1>
        </Reveal>

        <div className="mt-12 space-y-14 sm:mt-16 sm:space-y-16 lg:space-y-20">
          {dict.cast.sections.map((section, sIdx) => (
            <Reveal key={`${sIdx}-${section.heading}`} delay={0.04 + sIdx * 0.03}>
              <section className="max-w-3xl" aria-labelledby={`cast-section-${sIdx}`}>
                <h2
                  id={`cast-section-${sIdx}`}
                  className="text-sm font-semibold uppercase tracking-[0.28em] text-foreground sm:text-base"
                >
                  {section.heading}
                </h2>
                <ul className="mt-8 space-y-12 sm:mt-10 sm:space-y-14">
                  {section.members.map((m, mIdx) => (
                    <li key={`${sIdx}-${mIdx}-${m.credit}`}>
                      <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                        {m.credit}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
                        {m.bio}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12} className="mt-16 max-w-3xl sm:mt-20">
          <nav
            className="border-t border-border pt-10 sm:pt-12"
            aria-labelledby="cast-end-nav-heading"
          >
            <h2
              id="cast-end-nav-heading"
              className="mb-6 text-sm font-semibold uppercase tracking-[0.28em] text-muted-foreground"
            >
              {dict.cast.endNavHeading}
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
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.28em] text-brand underline-offset-10 transition hover:underline sm:text-base"
                >
                  {dict.nav.about}
                  <ArrowUpRight className="size-5 sm:size-6" aria-hidden />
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
