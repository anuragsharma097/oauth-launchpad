import { HeroSection } from "@/components/home/hero-section";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { PopularGuidesSection } from "@/components/home/popular-guides-section";
import Link from "next/link";

export default function HomePage() {
  return <div className="space-y-12 sm:space-y-16">
    <HeroSection />
    <PopularGuidesSection />
    <HowItWorksSection />
    <section className="rounded-2xl border bg-indigo-50/50 px-6 py-10 text-center sm:px-10">
      <p className="text-sm font-semibold text-indigo-600">NEED ANOTHER APP?</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight">Start with a provider you haven't explored yet.</h2>
      <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">Prepare a research request and see what a complete OAuth guide should investigate.</p>
      <Link href="/generate" className="mt-5 inline-flex rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700">Generate a Guide</Link>
    </section>
  </div>;
}
