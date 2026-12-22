import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/data";
import { links, rulesVersion } from "@/content/links";
import {
  finalLinks,
  finalists,
  finalDates,
  missionText,
  missions,
  missionRules,
  checklist,
  finalDayRules,
  finalScoring,
} from "@/content/final";
import { SectionHeading, LinkButton } from "@/components/ui";

export const metadata: Metadata = {
  title: "決賽專區",
  description: `${site.name}決賽專區：晉級名單、神秘任務題目、最終世界檔繳交、決賽當天流程與規定，晉級隊伍需要的資源都在這裡。`,
  alternates: { canonical: "/final" },
};

const toc = [
  { href: "#teams", label: "晉級名單" },
  { href: "#mission", label: "神秘任務" },
  { href: "#todo", label: "準備清單" },
  { href: "#day", label: "決賽當天" },
  { href: "#resources", label: "資源下載" },
];

function Dots({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2 text-sm leading-relaxed text-ink/80">
      {items.map((t) => (
        <li key={t} className="flex gap-2">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary-500" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function TeamList({ title, teams }: { title: string; teams: readonly string[] }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <p className="mb-4 inline-block rounded-lg bg-primary-100 px-3 py-1 text-sm font-black text-primary-700">
        {title}
      </p>
      <ul className="grid gap-x-6 gap-y-2 text-sm text-ink/80 sm:grid-cols-2">
        {teams.map((t) => {
          const [no, ...name] = t.split(" ");
          return (
            <li key={t} className="flex gap-3">
              <span className="shrink-0 font-mono text-xs leading-6 text-ink/40">{no}</span>
              <span className="font-bold text-secondary-700">{name.join(" ")}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function FinalPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <SectionHeading eyebrow="FINALS" title="決賽專區" center={false} />
      <p className="mt-4 leading-relaxed text-ink/70">
        恭喜晉級！決賽在 <span className="font-bold text-primary-600">2027 年 1 月 17 日（日）</span>
        線上舉行。題目、繳交期限、當天流程和要用的檔案，都整理在這一頁。
      </p>

      {/* 重要日期 */}
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {finalDates.map((d) => (
          <li key={d.label} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-3xl font-black text-primary-500">{d.date}</p>
            <p className="mt-2 font-bold text-secondary-700">{d.label}</p>
            <p className="mt-1 text-sm text-ink/60">{d.note}</p>
          </li>
        ))}
      </ol>

      {/* 頁內導覽 */}
      <nav aria-label="決賽專區目錄" className="mt-8 flex flex-wrap gap-2">
        {toc.map((t) => (
          <a
            key={t.href}
            href={t.href}
            className="rounded-lg bg-secondary-50 px-4 py-2 text-sm font-bold text-secondary-600 transition-colors hover:bg-secondary-100"
          >
            {t.label}
          </a>
        ))}
      </nav>

      {/* 晉級名單 */}
      <section id="teams" className="mt-16 scroll-mt-20">
        <h2 className="mb-2 text-xl font-black text-secondary-700">晉級名單</h2>
        <p className="mb-6 leading-relaxed text-ink/70">共 25 隊，依隊伍編號排列，不代表名次。</p>
        <div className="grid gap-5">
          <TeamList title={`國小組（${finalists.elementary.length} 隊）`} teams={finalists.elementary} />
          <TeamList title={`國高中組（${finalists.junior.length} 隊）`} teams={finalists.junior} />
        </div>
      </section>

      {/* 神秘任務 */}
      <section id="mission" className="mt-16 scroll-mt-20">
        <h2 className="mb-2 text-xl font-black text-secondary-700">決賽題目：神秘任務（三選一）</h2>
        <p className="mb-6 leading-relaxed text-ink/70">
          從下面三個任務選一個，加進你們原本的作品。可以看一分鐘的題目影片，也可以直接讀影片下方的文字說明，內容相同。
        </p>
        <div className="aspect-video overflow-hidden rounded-2xl bg-secondary-700">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${finalLinks.missionVideo}?rel=0`}
            title="2026 麥塊盃決賽神秘任務公告"
            className="h-full w-full"
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <p className="mb-3 font-black text-secondary-700">題目說明（文字版）</p>
          <div className="space-y-3 leading-relaxed text-ink/80">
            {missionText.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {missions.map((m) => (
            <div key={m.no} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <p className="inline-block rounded-lg bg-primary-500 px-3 py-1 text-sm font-black text-white">
                {m.no}
              </p>
              <p className="mt-3 text-lg font-black text-secondary-700">{m.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">{m.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-2xl bg-secondary-50/60 p-6">
          <p className="mb-3 font-black text-secondary-700">怎麼計分</p>
          <Dots items={missionRules} />
        </div>
      </section>

      {/* 準備清單 */}
      <section id="todo" className="mt-16 scroll-mt-20">
        <h2 className="mb-2 text-xl font-black text-secondary-700">決賽前的準備清單</h2>
        <p className="mb-6 leading-relaxed text-ink/70">照順序做完這六件事，決賽當天就能安心上場。</p>
        <ol className="grid gap-4 md:grid-cols-2">
          {checklist.map((c, i) => (
            <li key={c.title} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary-500 font-black text-white">
                {i + 1}
              </span>
              <div>
                <p className="font-black text-secondary-700">{c.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink/70">{c.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl bg-secondary-700 p-6 text-white sm:p-8">
          <div className="mr-auto">
            <p className="text-xl font-black">繳交最終世界檔</p>
            <p className="mt-1 text-sm text-white/80">
              截止時間：2027 年 1 月 16 日（六）23:59，決賽以這份世界檔為準。
            </p>
          </div>
          <LinkButton href={finalLinks.submitFinalWorld} pendingLabel="繳交方式即將公告">
            前往繳交
          </LinkButton>
        </div>
      </section>

      {/* 決賽當天 */}
      <section id="day" className="mt-16 scroll-mt-20">
        <h2 className="mb-2 text-xl font-black text-secondary-700">決賽當天</h2>
        <p className="mb-6 leading-relaxed text-ink/70">
          以下是重點整理，完整規定請看{" "}
          <Link href="/rules#final" className="font-bold text-secondary-600 underline">
            簡章「線上決賽」
          </Link>
          。
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          {finalDayRules.map((r) => (
            <div key={r.title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <p className="mb-3 font-black text-secondary-700">{r.title}</p>
              <Dots items={r.items} />
            </div>
          ))}
        </div>
        <p className="mt-5 rounded-xl bg-primary-50 px-6 py-4 text-sm leading-relaxed text-ink/80">
          <span className="font-bold text-primary-700">名次怎麼算：</span>
          {finalScoring}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mr-auto">
            <p className="font-black text-secondary-700">簡報順序與會議室</p>
            <p className="mt-1 text-sm text-ink/70">賽前一週抽籤後公告在這裡，也會通知指導老師。</p>
          </div>
          <LinkButton href={finalLinks.presentationOrder} variant="secondary" pendingLabel="賽前一週公告">
            查看順序
          </LinkButton>
        </div>
      </section>

      {/* 資源 */}
      <section id="resources" className="mt-16 scroll-mt-20">
        <h2 className="mb-6 text-xl font-black text-secondary-700">資源下載與聯絡</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <LinkButton href={links.rulesPdf} download={rulesVersion.downloadName} variant="outline">
            簡章 PDF（{rulesVersion.label}）
          </LinkButton>
          <LinkButton href="/rules#scoring" variant="outline">
            評分標準
          </LinkButton>
          <LinkButton href="/submit#blackboard" variant="outline">
            黑板怎麼寫
          </LinkButton>
          <LinkButton href="/rules#popular" variant="outline">
            網路人氣獎辦法
          </LinkButton>
          <LinkButton href={links.facebook} variant="outline">
            官方 Facebook
          </LinkButton>
          <LinkButton href={links.line} variant="outline">
            LINE 官方帳號
          </LinkButton>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-ink/60">
          有問題請透過官方 LINE 或 Facebook 詢問。本頁內容如有更新，以最新公告為準。
        </p>
      </section>
    </div>
  );
}
