import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"
import { notFound } from "next/navigation"

import { LocalizedLink } from "@/components/localized-link"
import { Reveal } from "@/components/marketing/reveal"
import {
  hostileOccupancySetGroups,
  hostileOccupancySetsDesignRules,
  hostileOccupancySetsPriority,
  hostileOccupancySetsProduction,
} from "@/data/hostile-occupancy-sets"
import {
  hostileOccupancySetGroupsFr,
  hostileOccupancySetsDesignRulesFr,
  hostileOccupancySetsPriorityFr,
  hostileOccupancySetsProductionFr,
} from "@/data/hostile-occupancy-sets-fr"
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
    title: `${dict.nav.sets} — ${dict.metadata.siteTitle}`,
    description: dict.metadata.setsDescription,
    openGraph: {
      title: `${dict.nav.sets} — ${dict.metadata.siteTitle}`,
      description: dict.metadata.setsDescription,
      siteName: dict.metadata.ogSiteName,
      locale: raw === "fr" ? "fr_CA" : "en_CA",
    },
  }
}

export default async function SetsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale: Locale = raw
  const dict = getDictionary(locale)

  const groups =
    locale === "fr" ? hostileOccupancySetGroupsFr : hostileOccupancySetGroups
  const production =
    locale === "fr"
      ? hostileOccupancySetsProductionFr
      : hostileOccupancySetsProduction
  const designRules =
    locale === "fr"
      ? hostileOccupancySetsDesignRulesFr
      : hostileOccupancySetsDesignRules
  const priority =
    locale === "fr" ? hostileOccupancySetsPriorityFr : hostileOccupancySetsPriority

  return (
    <main id="main" className="flex-1">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
        <Reveal className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand">
            {dict.sets.eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {dict.sets.title}
          </h1>
        </Reveal>

        <div className="mt-12 space-y-14 sm:mt-16 sm:space-y-16 lg:space-y-20">
          {groups.map((group, gIdx) => (
            <Reveal key={`${gIdx}-${group.groupHeading}`} delay={0.04 + gIdx * 0.02}>
              <section className="max-w-3xl" aria-labelledby={`sets-group-${gIdx}`}>
                <h2
                  id={`sets-group-${gIdx}`}
                  className="text-sm font-semibold uppercase tracking-[0.28em] text-foreground sm:text-base"
                >
                  {group.groupHeading}
                </h2>
                <div className="mt-8 space-y-12 sm:mt-10 sm:space-y-14">
                  {group.entries.map((entry, eIdx) => (
                    <article key={`${gIdx}-${eIdx}-${entry.title}`}>
                      <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                        {entry.title}
                      </h3>
                      <dl className="mt-5 space-y-4">
                        {entry.fields.map((f) => (
                          <div key={f.key}>
                            <dt className="text-xs font-semibold uppercase tracking-[0.22em] text-brand sm:text-sm">
                              {f.key}
                            </dt>
                            <dd className="mt-1.5 whitespace-pre-line text-base leading-relaxed text-muted-foreground sm:text-lg">
                              {f.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </article>
                  ))}
                </div>
              </section>
            </Reveal>
          ))}

          <Reveal delay={0.22}>
            <section className="max-w-3xl" aria-labelledby="sets-production">
              <h2
                id="sets-production"
                className="text-sm font-semibold uppercase tracking-[0.28em] text-foreground sm:text-base"
              >
                {production.heading}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {production.paragraphs.map((p, i) => (
                  <p key={i} className={i === 1 ? "whitespace-pre-line" : undefined}>
                    {p}
                  </p>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal delay={0.26}>
            <section className="max-w-3xl" aria-labelledby="sets-design-rules">
              <h2
                id="sets-design-rules"
                className="text-sm font-semibold uppercase tracking-[0.28em] text-foreground sm:text-base"
              >
                {designRules.heading}
              </h2>
              <ol className="mt-8 list-none space-y-10 sm:space-y-12">
                {designRules.rules.map((rule, i) => (
                  <li key={i}>
                    <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                      {rule.title}
                    </h3>
                    <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-muted-foreground sm:text-lg">
                      {rule.body}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>

          <Reveal delay={0.3}>
            <section className="max-w-3xl" aria-labelledby="sets-priority">
              <h2
                id="sets-priority"
                className="text-sm font-semibold uppercase tracking-[0.28em] text-foreground sm:text-base"
              >
                {priority.heading}
              </h2>
              <p className="mt-6 text-base font-medium text-foreground sm:text-lg">
                {priority.intro}
              </p>
              <ul className="mt-4 list-inside list-disc space-y-2 text-base text-muted-foreground sm:text-lg">
                {priority.mustHave.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {priority.closing}
              </p>
            </section>
          </Reveal>
        </div>

        <Reveal delay={0.34} className="mt-16 max-w-3xl sm:mt-20">
          <nav
            className="border-t border-border pt-10 sm:pt-12"
            aria-labelledby="sets-end-nav-heading"
          >
            <h2
              id="sets-end-nav-heading"
              className="mb-6 text-sm font-semibold uppercase tracking-[0.28em] text-muted-foreground"
            >
              {dict.sets.endNavHeading}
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
                  href="/cast"
                  className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.28em] text-brand underline-offset-10 transition hover:underline sm:text-base"
                >
                  {dict.nav.cast}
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
