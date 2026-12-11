"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const [query, setQuery] = useState("");
  return (
    <section id="hero" className="rounded-2xl border border-border bg-card px-6 py-12 shadow-2xs sm:px-10 sm:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3 py-1 text-xs font-medium text-indigo-700">OAuth Integration Intelligence</div>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">Make OAuth setup predictable.</h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">Understand setup requirements, engineering effort, approval timelines, and blockers before you build.</p>
        <form action="/guides" method="get" className="mx-auto mt-8 max-w-xl">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted-foreground" />
            <Input name="q" value={query} onChange={(e) => setQuery(e.target.value)} type="search" aria-label="Search OAuth apps" placeholder="Search apps like Google Drive, Slack, or GitHub" className="h-11 rounded-lg bg-background pl-10 pr-4 text-sm shadow-2xs" />
          </div>
        </form>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/generate" className={cn(buttonVariants({ size: "lg" }), "w-full gap-2 rounded-lg sm:w-auto")}><Sparkles className="h-4 w-4" />Generate a Guide</Link>
          <Link href="/guides" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full gap-2 rounded-lg sm:w-auto")}><span>Explore Guides</span><ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}
