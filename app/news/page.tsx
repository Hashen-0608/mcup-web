import type { Metadata } from "next";
import { news, site } from "@/content/data";
import { LinkButton, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "最新消息",
  description: `${site.name}最新消息與公告：報名連結、各項表單與賽事通知將於此陸續發布。`,
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <SectionHeading eyebrow="NEWS" title="最新消息" center={false} />
      <div className="mt-10 space-y-8">
        {news.map((item) => (
          <article key={item.slug} id={item.slug} className="scroll-mt-20 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <time className="text-sm font-bold text-primary-600">{item.date}</time>
            <h2 className="mt-2 text-xl font-black text-secondary-700">{item.title}</h2>
            <div className="mt-4 space-y-3">
              {item.body.map((p, i) => (
                <p key={i} className="leading-relaxed text-ink/80">
                  {p}
                </p>
              ))}
            </div>
            {item.video && (
              <div className="mt-6 aspect-video overflow-hidden rounded-xl bg-secondary-700">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${item.video}?rel=0`}
                  title={item.title}
                  className="h-full w-full"
                  loading="lazy"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
            {item.sections?.map((s) => (
              <section key={s.heading} className="mt-6">
                <h3 className="font-black text-secondary-700">{s.heading}</h3>
                <ul className={s.columns ? "mt-2 grid gap-x-6 gap-y-2 sm:grid-cols-2" : "mt-2 space-y-2"}>
                  {s.items.map((text) => (
                    <li key={text} className="flex gap-2 leading-relaxed text-ink/80">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary-500" />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            {item.links && (
              <div className="mt-8 flex flex-wrap gap-3">
                {item.links.map((l) => (
                  <LinkButton key={l.href} href={l.href} variant={l.href === item.links![0].href ? "primary" : "outline"}>
                    {l.label}
                  </LinkButton>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
