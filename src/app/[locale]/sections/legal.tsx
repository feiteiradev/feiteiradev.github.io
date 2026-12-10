"use client"

import { useTranslations } from "next-intl"

type Section = { heading: string; body: string }

/**
 * The policy page is a reading layout: the left rail carries
 * where you are, the right carries the text at a comfortable measure.
 * The blocks are an array in the messages, so adding one is a copy edit.
 */
function Document({ namespace, rail, children }: { namespace: string; rail: React.ReactNode; children?: React.ReactNode }) {
  const t = useTranslations(namespace)

  return (
    <div className="frame grid12 gap-y-10 py-12 lg:py-20">
      <aside className="col-span-4 md:col-span-8 lg:col-span-3">
        <div className="lg:sticky lg:top-24">{rail}</div>
      </aside>

      <article className="axis-col col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-4 lg:pl-8">
        <h1 className="max-w-[24ch] text-3xl font-semibold leading-[1.1] tracking-tight lg:text-5xl">{t("statement")}</h1>
        <p className="tabular mt-5 text-sm text-muted-foreground">{t("updated")}</p>

        {children}

        <div className="mt-14 flex flex-col">
          {(t.raw("sections") as Section[]).map((section) => (
            <section key={section.heading} className="border-t border-rule/15 py-8">
              <h2 className="mb-3 text-xl font-semibold tracking-tight">{section.heading}</h2>
              <p className="max-w-[65ch] whitespace-pre-line leading-relaxed text-muted-foreground">{section.body}</p>
            </section>
          ))}
        </div>
      </article>
    </div>
  )
}

/** The site's own policy: the contact form. The apps' policies are on feitxyz.com. */
export function Privacy() {
  const t = useTranslations("privacy")
  return <Document namespace="privacy" rail={<p className="text-2xl font-semibold tracking-tight">{t("title")}</p>} />
}
