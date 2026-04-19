import type { Metadata } from "next"
import { Archivo_Black } from "next/font/google"
import { ArrowUpRight, Film, Mail, MapPin } from "lucide-react"
import { notFound } from "next/navigation"

import { CanadianMapleLeaf } from "@/components/marketing/canadian-maple-leaf"
import { PortfolioCard } from "@/components/marketing/portfolio-card"
import { Reveal } from "@/components/marketing/reveal"
import { LocalizedLink } from "@/components/localized-link"
import { isLocale, type Locale } from "@/i18n/config"
import { getDictionary, getLocalizedScreenplays } from "@/i18n/dictionary"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

const heroLogo = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
})

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale: raw } = await params
  if (!isLocale(raw)) return {}
  const dict = getDictionary(raw)
  return {
    title: dict.metadata.siteTitle,
    description: dict.metadata.homeDescription,
  }
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale: Locale = raw
  const dict = getDictionary(locale)
  const screenplays = getLocalizedScreenplays(locale)
  const [heroTitleLine1, ...heroTitleRest] = site.name.split(" ")
  const heroTitleLine2 = heroTitleRest.join(" ") || heroTitleLine1

  return (
    <main id="main" className="flex-1">
      <section>
        <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-8 pt-6 sm:gap-12 sm:px-6 sm:pb-10 sm:pt-10 lg:gap-14 lg:pb-12 lg:pt-14">
          <Reveal>
            <div className="w-full max-w-6xl overflow-visible">
              <h1 className="flex w-fit min-h-0 min-w-0 max-w-full flex-col leading-none">
                <span
                  className={cn(
                    heroLogo.className,
                    "text-[clamp(5.5rem,28vw,17.5rem)] tracking-[-0.03em] text-foreground"
                  )}
                >
                  {heroTitleLine1}
                </span>
                <span
                  className={cn(
                    heroLogo.className,
                    "-mt-[0.04em] text-[clamp(3.75rem,17vw,11.5rem)] tracking-[-0.03em] text-foreground sm:-mt-[0.06em]"
                  )}
                >
                  {heroTitleLine2}
                </span>
              </h1>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div
              className="flex items-center gap-3 text-sm sm:gap-4 sm:text-base"
              lang={dict.home.heroLang}
            >
              <div className="min-w-0 space-y-1.5">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand sm:text-base">
                  {dict.home.heroLine1}
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground sm:text-sm">
                  {dict.home.heroLine2}
                </p>
              </div>
              <CanadianMapleLeaf className="h-11 w-auto shrink-0 text-brand sm:h-14 lg:h-16" />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="max-w-3xl space-y-10 sm:space-y-12">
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
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-24 px-4 pb-24 pt-10 sm:px-6 sm:pb-28 sm:pt-12 lg:pb-32 lg:pt-14">
          <Reveal className="space-y-6">
            <div className="flex items-center gap-4 text-brand">
              <Film className="size-7 shrink-0 sm:size-8" aria-hidden />
              <span className="text-sm font-semibold uppercase tracking-[0.32em] sm:text-base">
                {dict.home.screenplayEyebrow}
              </span>
            </div>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-3xl space-y-3">
                <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                  {dict.home.screenplayTitle}
                </h2>
                <p className="text-lg text-muted-foreground sm:text-xl">
                  {dict.home.screenplayBlurb}
                </p>
              </div>
              <LocalizedLink
                locale={locale}
                href="/scripts/hostile-occupancy"
                className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.28em] text-brand underline-offset-10 transition hover:underline sm:text-base"
              >
                {dict.home.screenplayCta}
                <ArrowUpRight className="size-5 sm:size-6" aria-hidden />
              </LocalizedLink>
            </div>
          </Reveal>
          <div className="grid max-w-2xl gap-5">
            {screenplays.map((project, index) => (
              <PortfolioCard
                key={project.href}
                locale={locale}
                project={project}
                delay={0.28 + index * 0.06}
              />
            ))}
          </div>

          <div className="grid gap-16 lg:grid-cols-2">
            <Reveal className="space-y-6">
              <span className="text-sm font-semibold uppercase tracking-[0.32em] text-brand sm:text-base">
                {dict.home.aboutEyebrow}
              </span>
              <div className="space-y-4">
                <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                  {dict.home.aboutTitle}
                </h2>
                <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                  {dict.home.aboutBody}
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">
                  {dict.home.aboutRoles}
                </p>
              </div>
              <LocalizedLink
                locale={locale}
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.28em] text-brand underline-offset-10 transition hover:underline sm:text-base"
              >
                {dict.home.aboutCta}
                <ArrowUpRight className="size-5 sm:size-6" aria-hidden />
              </LocalizedLink>
            </Reveal>

            <Reveal className="space-y-6">
              <span className="text-sm font-semibold uppercase tracking-[0.32em] text-brand sm:text-base">
                {dict.home.contactEyebrow}
              </span>
              <div className="space-y-4">
                <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                  {dict.home.contactTitle}
                </h2>
                <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                  {dict.home.contactBody}
                </p>
              </div>
              <div className="flex flex-col gap-4 text-base sm:text-lg">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-3 font-medium text-foreground transition hover:text-brand"
                >
                  <Mail className="size-5 shrink-0 text-brand sm:size-6" aria-hidden />
                  {site.email}
                </a>
                <span className="inline-flex items-center gap-3 text-muted-foreground">
                  <MapPin className="size-5 shrink-0 text-brand sm:size-6" aria-hidden />
                  {dict.home.contactLocation}
                </span>
              </div>
              <LocalizedLink
                locale={locale}
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.28em] text-brand underline-offset-10 transition hover:underline sm:text-base"
              >
                {dict.home.contactCta}
                <ArrowUpRight className="size-5 sm:size-6" aria-hidden />
              </LocalizedLink>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  )
}
