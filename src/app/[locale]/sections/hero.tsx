"use client"

import Link from "next/link"
import { useLocale, useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { SOCIAL_LINKS } from "../../../lib/constants"
import { routePath } from "../../../lib/routes"

const SOCIAL_NAMES: Record<string, string> = { linkedin: "LinkedIn", github: "GitHub", x: "X" }
// Instagram is feit's account, not Pedro's: it stays in the footer and on /apps, not here.
const HERO_SOCIALS = SOCIAL_LINKS.filter(({ icon }) => icon !== "instagram")

/**
 * Portrait first (concept 01H): the name and what Pedro does on the left, the
 * real photograph on the right with what he is working on right now pinned to
 * it. Two actions, the profiles under them; nothing else on the first screen.
 */
export default function Hero() {
  const t = useTranslations("hero")
  const locale = useLocale()

  return (
    <section className="frame grid items-center gap-12 pt-10 pb-20 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:gap-16 lg:py-12">
      <div className="flex flex-col gap-7">
        <h1 className="display-name">
          <span className="line block">Pedro Feiteira</span>
          <span className="line mt-4 block text-[clamp(1.5rem,1rem+1.6vw,2.5rem)] font-medium leading-tight tracking-[-0.025em] text-primary">
            {t("role")}
          </span>
        </h1>
        <p className="rise max-w-[36rem] text-lg leading-relaxed text-muted-foreground lg:text-xl" style={{ animationDelay: "200ms" }}>
          {t("intro")}
        </p>
        <div className="rise flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "280ms" }}>
          <Button asChild size="lg" className="h-14 px-6 text-base font-semibold">
            <Link href={routePath("work", locale)}>{t("primary")}</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-14 px-6 text-base">
            <Link href={routePath("resume", locale)}>{t("secondary")}</Link>
          </Button>
        </div>
        <nav aria-label={t("socialLabel")} className="rise flex gap-2.5" style={{ animationDelay: "360ms" }}>
          {HERO_SOCIALS.map(({ href, icon }) => {
            const mask = `url(/icons/${icon}.svg) center / contain no-repeat`
            return (
              <a
                key={icon}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={SOCIAL_NAMES[icon]}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-foreground transition-[transform,color,border-color] duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              >
                <span aria-hidden="true" className="h-5 w-5 bg-current" style={{ mask, WebkitMask: mask }} />
              </a>
            )
          })}
        </nav>
      </div>

      <div className="rise relative mx-auto w-full max-w-[32rem]" style={{ animationDelay: "120ms" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized webp */}
        <img
          src="/profile-portrait.webp"
          alt={t("profileAlt")}
          width={720}
          height={960}
          className="aspect-[3/4] w-full rounded-[1.5rem] object-cover object-[50%_25%]"
        />
        <div className="absolute inset-x-4 bottom-4 flex flex-col gap-1 rounded-2xl border border-border bg-card/95 p-5 shadow-[0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:inset-x-auto sm:-left-10 sm:bottom-12 sm:w-[22rem]">
          <span className="flex items-center gap-2.5 text-sm font-medium text-primary">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-primary motion-safe:animate-pulse" />
            {t("now.label")}
          </span>
          <span className="text-lg font-semibold">{t("now.title")}</span>
          <span className="text-[15px] text-muted-foreground">{t("now.body")}</span>
        </div>
      </div>
    </section>
  )
}
