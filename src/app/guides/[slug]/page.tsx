import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, ShieldCheck, Clock3, CircleAlert } from "lucide-react";
import { getGuide, guides } from "@/data/guides";

export function generateStaticParams() { return guides.map(g => ({ slug: g.id })); }

export default async function GuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  return <div className="mx-auto max-w-4xl space-y-8">
    <Link href="/guides" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4"/>All guides</Link>
    <header className="space-y-3"><div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">{guide.complexity} complexity</span><span className="rounded-full border px-3 py-1 text-xs text-muted-foreground">Curated sample guide</span></div><h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{guide.name} OAuth setup</h1><p className="max-w-2xl text-muted-foreground">{guide.summary}</p><div className="flex flex-wrap gap-3 pt-2"><a href={guide.developerPortal} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white">Developer portal <ExternalLink className="h-4 w-4"/></a><a href={guide.docs} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium">OAuth docs <ExternalLink className="h-4 w-4"/></a></div></header>
    <section className="grid gap-4 md:grid-cols-3"><div className="rounded-xl border bg-card p-5"><Clock3 className="h-5 w-5 text-indigo-600"/><p className="mt-3 text-xs text-muted-foreground">Engineering effort</p><p className="mt-1 font-semibold">{guide.effort}</p><p className="mt-2 text-xs text-muted-foreground">Indicative estimate; actual effort depends on use case.</p></div><div className="rounded-xl border bg-card p-5"><ShieldCheck className="h-5 w-5 text-indigo-600"/><p className="mt-3 text-xs text-muted-foreground">Approval / verification</p><p className="mt-1 text-sm font-semibold">{guide.approval}</p></div><div className="rounded-xl border bg-card p-5"><CircleAlert className="h-5 w-5 text-amber-600"/><p className="mt-3 text-xs text-muted-foreground">External wait</p><p className="mt-1 text-sm font-semibold">{guide.approvalTiming}</p></div></section>
    <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
  <h2 className="text-sm font-semibold text-amber-900">
    Provider Requirements and Estimates — Verify Before Implementation
  </h2>
  <p className="mt-2 text-sm leading-6 text-amber-800">
    This curated guide is intended for developer planning. OAuth scopes,
    app verification requirements, review processes, and provider
    documentation may change or depend on your specific use case.
    Engineering effort and external approval timelines are indicative
    estimates, not guarantees. Confirm all requirements using the
    provider’s official documentation before implementation.
  </p>
  <p className="mt-2 text-sm text-amber-800">
    <strong>Evidence note:</strong> {guide.confidence}
  </p>
</div>
    <section className="rounded-xl border bg-card p-6"><h2 className="text-xl font-semibold">Prerequisites</h2><ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">{guide.prerequisites.map(x=><li key={x}>{x}</li>)}</ul></section>
    <section className="rounded-xl border bg-card p-6"><h2 className="text-xl font-semibold">Setup checklist</h2><p className="mt-2 text-sm text-muted-foreground">Follow these steps in order. Effort estimates cover engineering work, not provider review time.</p><div className="mt-6 space-y-5">{guide.steps.map((s,i)=><div key={s.title} className="flex gap-4 border-b pb-5 last:border-0 last:pb-0"><div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-semibold text-indigo-700">{i+1}</div><div className="flex-1"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-semibold">{s.title}</h3><span className="text-xs text-muted-foreground">{s.effort}</span></div><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p><span className="mt-2 inline-block rounded-full border px-2 py-0.5 text-[11px] text-muted-foreground">{s.evidence}</span>{s.link&&<p className="mt-2"><a href={s.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:underline">Read documentation <ExternalLink className="h-3 w-3"/></a></p>}</div></div>)}</div></section>
    <section className="rounded-xl border bg-card p-6"><h2 className="text-xl font-semibold">Scopes and permissions</h2><ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">{guide.scopes.map(x=><li key={x}>{x}</li>)}</ul></section>
    <section className="rounded-xl border bg-card p-6"><h2 className="text-xl font-semibold">Potential blockers</h2><div className="mt-4 space-y-4">{guide.blockers.map(b=><div key={b.title} className="rounded-lg bg-muted/60 p-4"><h3 className="font-semibold">{b.title}</h3><p className="mt-1 text-sm text-muted-foreground">{b.detail}</p><p className="mt-2 text-sm"><strong>Suggested resolution:</strong> {b.resolution}</p></div>)}</div></section>
    <section className="grid gap-4 md:grid-cols-2"><div className="rounded-xl border bg-card p-6"><h2 className="font-semibold">What an agent can help with</h2><ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">{guide.agentCan.map(x=><li key={x}>{x}</li>)}</ul></div><div className="rounded-xl border bg-card p-6"><h2 className="font-semibold">What a developer must do</h2><ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">{guide.humanMust.map(x=><li key={x}>{x}</li>)}</ul></div></section>
    <section className="rounded-xl border bg-card p-6"><h2 className="text-xl font-semibold">Sources</h2><ul className="mt-4 space-y-3">{guide.sources.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:underline">{s.title}<ExternalLink className="h-3.5 w-3.5"/></a><p className="break-all text-xs text-muted-foreground">{s.url}</p></li>)}</ul><p className="mt-5 rounded-md bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">{guide.caveat}</p></section>
    <div className="flex justify-between"><Link href="/guides" className="text-sm font-medium text-muted-foreground hover:text-foreground">← Browse guides</Link><Link href="/generate" className="text-sm font-medium text-indigo-600 hover:underline">Generate another guide →</Link></div>
  </div>;
}
