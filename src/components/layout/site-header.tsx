"use client";
import { useState } from "react";
import Link from "next/link";
import { KeyRound, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-200 bg-indigo-50 text-indigo-600"><KeyRound className="h-4 w-4" /></span>
          <span className="text-[15px] font-semibold">{siteConfig.name}</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {siteConfig.navItems.map((item) => <Link key={item.label} href={item.href} className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground hover:bg-secondary/80 hover:text-foreground">{item.label}</Link>)}
        </nav>
        <div className="flex items-center md:hidden"><Button type="button" variant="ghost" size="icon" onClick={() => setMobileMenuOpen((p) => !p)} aria-expanded={mobileMenuOpen} aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}>{mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}</Button></div>
      </div>
      {mobileMenuOpen && <div className="border-t border-border bg-background md:hidden"><nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6" aria-label="Mobile">{siteConfig.navItems.map((item) => <Link key={item.label} href={item.href} onClick={() => setMobileMenuOpen(false)} className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary/80 hover:text-foreground">{item.label}</Link>)}</nav></div>}
    </header>
  );
}
