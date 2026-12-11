"use client";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { guides } from "@/data/guides";
import Link from "next/link";

export default function GuidesPage() {
  const [query, setQuery] = useState("");
  const [complexity, setComplexity] = useState("All");
  const [approval, setApproval] = useState("All");
  const results = useMemo(() => guides.filter(g => {
    const q = query.toLowerCase();
    const matches = !q || [g.name, g.summary, g.complexity, g.approval].some(v => v.toLowerCase().includes(q));
    const c = complexity === "All" || g.complexity === complexity;
    const a = approval === "All" || (approval === "Review may apply" ? /may|verification|review|admin/i.test(g.approval) : !/may|verification|review|admin/i.test(g.approval));
    return matches && c && a;
  }), [query, complexity, approval]);
  return <div className="space-y-8">
    <header><p className="text-sm font-semibold text-indigo-600">GUIDE LIBRARY</p><h1 className="mt-2 text-3xl font-semibold tracking-tight">OAuth setup guides</h1><p className="mt-2 max-w-2xl text-muted-foreground">Provider-specific checklists, effort estimates, approval considerations and common blockers.</p></header>
    <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
  <h2 className="text-sm font-semibold text-amber-900">
    Curated Example Guides — Reference Only
  </h2>
  <p className="mt-2 text-sm leading-6 text-amber-800">
    These guides provide sample OAuth setup workflows and planning
    estimates. Provider requirements, scopes, review processes, and
    documentation may change or vary by app and use case. Verify all
    details against the provider’s official documentation before
    implementation.
  </p>
</div>

<div className="flex flex-col gap-3 rounded-xl border bg-card p-4 sm:flex-row">
      <div className="relative flex-1"><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search apps or OAuth requirements" className="h-10 w-full rounded-md border bg-background pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300"/></div>
      <div className="flex items-center gap-2"><SlidersHorizontal className="h-4 w-4 text-muted-foreground"/><select value={complexity} onChange={e=>setComplexity(e.target.value)} className="h-10 rounded-md border bg-background px-3 text-sm"><option>All</option><option>Low</option><option>Medium</option><option>High</option></select><select value={approval} onChange={e=>setApproval(e.target.value)} className="h-10 rounded-md border bg-background px-3 text-sm"><option>All</option><option>Review may apply</option><option>No central review assumed</option></select></div>
    </div>
    <p className="text-sm text-muted-foreground">{results.length} guide{results.length!==1?"s":""} found</p>
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{results.map(g=><Link key={g.id} href={`/guides/${g.id}`} className="group rounded-xl border bg-card p-5 transition hover:border-indigo-200 hover:shadow-sm"><div className="flex items-center justify-between"><span className="font-semibold">{g.name}</span><span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs text-indigo-700">{g.complexity}</span></div><p className="mt-3 text-sm text-muted-foreground">{g.summary}</p><div className="mt-4 border-t pt-3 text-xs text-muted-foreground"><span className="font-medium text-foreground">{g.effort}</span><span className="ml-2">· Review conditions vary</span></div><p className="mt-4 text-sm font-medium text-indigo-600">Open guide →</p></Link>)}</div>
    {results.length===0 && <div className="rounded-xl border border-dashed p-10 text-center"><h2 className="font-semibold">No guide found</h2><p className="mt-2 text-sm text-muted-foreground">Try another search or generate a research guide for an unfamiliar app.</p><Link href="/generate" className="mt-4 inline-flex rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white">Generate a guide</Link></div>}
  </div>;
}
