"use client"

import { useLocale, useTranslations } from "next-intl"
import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { IDENTITY } from "../../../lib/constants"
import { Block } from "./components/common/Block"

/** feit's two apps. Their pages, support and privacy live on feitxyz.com. */
const FEIT_APPS = ["x", "y"] as const
const FEIT_SITE = "https://feitxyz.com"

/** feitxyz.com speaks pt and en, the same two languages as this site. */
const feitPath = (app: string, locale: string) => `${FEIT_SITE}/${locale}/${app}/`

export type Status = "live" | "pending" | "done"

/**
 * State is a mark, not a hue: filled accent is running in production, an
 * outlined accent is on its way, ink is finished work.
 */
export function StatusMark({ status, label }: { status: Status; label: string }) {
  const mark = {
    live: "bg-primary",
    pending: "border border-primary",
    done: "bg-foreground/70",
  }[status]

  return (
    <span className="mt-1 flex items-center gap-2 text-[13px] text-muted-foreground">
      <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${mark}`} />
      {label}
    </span>
  )
}

/** The home's list: one ruled row per app, each going to its page on feitxyz.com. */
export function AppPanels() {
  const t = useTranslations("apps")
  const locale = useLocale()

  return (
    <ul className="border-b border-rule/15">
      {FEIT_APPS.map((app) => (
        <li key={app}>
          <a
            href={feitPath(app, locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative grid grid-cols-[4rem_1fr_auto] items-start gap-x-5 border-t border-rule/15 py-6 transition-colors duration-500 hover:bg-primary/[0.04] hairline-draw sm:grid-cols-[5rem_1fr_auto] lg:py-8"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized icons */}
            <img src={`/apps/feit-${app}-icon.png`} alt="" width={256} height={256} className="h-16 w-16 rounded-[22%] sm:h-20 sm:w-20" />
            <span className="grid gap-x-10 gap-y-2 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <span className="flex flex-col gap-1">
                <span className="text-3xl font-semibold tracking-tight lg:text-4xl">{t(`${app}.name`)}</span>
                <span className="text-lg">{t(`${app}.tagline`)}</span>
              </span>
              <span className="flex flex-col gap-1 md:pt-2">
                <span className="text-[15px] text-muted-foreground">{t(`${app}.description`)}</span>
                <StatusMark status="pending" label={t("status")} />
              </span>
            </span>
            <ArrowUpRight
              className="mt-2 h-6 w-6 text-muted-foreground transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </a>
        </li>
      ))}
    </ul>
  )
}

/**
 * The showcase on /apps and /work: each app in its real screen, what it does
 * in one line, and the way to its page on feitxyz.com.
 */
export default function Apps() {
  const t = useTranslations("apps")
  const locale = useLocale()

  return (
    <Block id="apps" title={t("title")} intro={t("description")}>
      <ul className="grid gap-12 md:grid-cols-2 md:gap-8">
        {FEIT_APPS.map((app) => (
          <li key={app} id={`feit-${app}`} className="flex flex-col gap-6">
            <a
              href={feitPath(app, locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-[2rem] border-[6px] border-foreground/90 bg-card shadow-[0_20px_40px_rgba(0,0,0,0.25)] max-w-[17rem] md:max-w-[20rem]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized webp */}
              <img
                src={`/apps/feit-${app}-screen.webp`}
                alt={t(`${app}.screenAlt`)}
                width={603}
                height={1226}
                className="aspect-[603/1226] w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.02]"
              />
            </a>
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized icons */}
              <img src={`/apps/feit-${app}-icon.png`} alt="" width={256} height={256} className="h-14 w-14 rounded-[22%]" />
              <div className="flex flex-col">
                <h3 className="text-2xl font-semibold tracking-tight">{t(`${app}.name`)}</h3>
                <StatusMark status="pending" label={t("status")} />
              </div>
            </div>
            <div className="flex max-w-[34rem] flex-col gap-2">
              <p className="text-xl font-medium">{t(`${app}.tagline`)}</p>
              <p className="text-muted-foreground">{t(`${app}.description`)}</p>
            </div>
            <a
              href={feitPath(app, locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 self-start py-2 font-medium text-primary underline decoration-primary/40 hover:decoration-primary"
            >
              {t(`${app}.cta`)}
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-14 flex flex-col gap-3 border-t border-rule/15 pt-8 sm:flex-row">
        <Button asChild size="lg" className="h-12 font-semibold">
          <a href={`${FEIT_SITE}/${locale}/`} target="_blank" rel="noopener noreferrer">
            {t("visit")}
          </a>
        </Button>
        <Button asChild size="lg" variant="outline" className="h-12">
          <a href={IDENTITY.instagram} target="_blank" rel="noopener noreferrer">
            {t("follow")}
          </a>
        </Button>
      </div>
    </Block>
  )
}
