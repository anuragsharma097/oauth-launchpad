
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {   Sparkles,
  Loader2,
  FileText,
  AlertTriangle,
  Bookmark,
  Check, 
} from "lucide-react";
import { jsPDF } from "jspdf";

type Guide = {
  appName?: string;
  website?: string;
  summary?: string;
  oauthType?: string;
  prerequisites?: string[];
  setupSteps?: string[];
  requiredScopes?: string[];
  callbackRequirements?: string;
  verificationRequirements?: string[];
  estimatedEngineeringEffort?: string;
  externalApprovalWait?: string;
  commonBlockers?: string[];
  agentCanDo?: string[];
  humanMustDo?: string[];
  officialDocumentation?: string[];
  uncertainties?: string[];
};

export default function GeneratePage() {
  const [appName, setAppName] = useState("");
  const [url, setUrl] = useState("");
  const [useCase, setUseCase] = useState("");
  const [guide, setGuide] = useState<Guide | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  function saveGuide() {
  if (!guide) return;

  const savedGuides = JSON.parse(
    localStorage.getItem("oauth-launchpad-guides") || "[]"
  );

  const newGuide = {
    ...guide,
    website: guide.website || url,
    savedAt: new Date().toISOString(),
  };

  const alreadySaved = savedGuides.some(
    (item: Guide) => item.appName === newGuide.appName
  );

  if (alreadySaved) {
    alert("A guide for this app is already saved.");
    return;
  }

  savedGuides.push(newGuide);

  localStorage.setItem(
    "oauth-launchpad-guides",
    JSON.stringify(savedGuides)
  );

  setSaved(true);
  alert("OAuth guide saved successfully!");
}
function downloadGuidePDF() {
  if (!guide) return;

  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const margin = 15;
  const maxWidth = pageWidth - margin * 2;
  let y = 20;

  function addText(text: string, isHeading = false) {
    const lines = pdf.splitTextToSize(text, maxWidth);
    const lineHeight = isHeading ? 8 : 6;

    if (y + lines.length * lineHeight > pageHeight - 15) {
      pdf.addPage();
      y = 20;
    }

    if (isHeading) {
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(13);
    } else {
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(10);
    }

    pdf.text(lines, margin, y);
    y += lines.length * lineHeight + 4;
  }

  function addSection(title: string, items?: string[]) {
    if (!items?.length) return;

    addText(title, true);

    items.forEach((item) => {
      addText(`• ${item}`);
    });

    y += 3;
  }

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(20);
  pdf.text(`OAuth Setup Guide: ${guide.appName || appName}`, margin, y);

  y += 12;

  addText(`Website: ${guide.website || url}`);
  addText(`Generated on: ${new Date().toLocaleDateString()}`);
  addText("");

  addText("Overview", true);
  addText(guide.summary || "No summary available.");

  addText("Key Information", true);
  addText(`OAuth Type: ${guide.oauthType || "Not specified"}`);
  addText(
    `Engineering Effort: ${
      guide.estimatedEngineeringEffort || "Not specified"
    }`
  );
  addText(
    `External Approval Wait: ${
      guide.externalApprovalWait || "Not specified"
    }`
  );
  addText(
    `Callback Requirements: ${
      guide.callbackRequirements || "Not specified"
    }`
  );

  y += 3;

  addSection("Prerequisites", guide.prerequisites);
  addSection("Setup Steps", guide.setupSteps);
  addSection("Required Scopes", guide.requiredScopes);
  addSection(
    "Verification Requirements",
    guide.verificationRequirements
  );
  addSection("Common Blockers", guide.commonBlockers);
  addSection("What the AI Agent Can Do", guide.agentCanDo);
  addSection("What a Human Must Do", guide.humanMustDo);
  addSection("Uncertainties", guide.uncertainties);
  addSection("Official Documentation", guide.officialDocumentation);

  addText("Important Disclaimer", true);
  addText(
    "This guide is AI-generated and has not been independently verified. " +
      "Confirm OAuth scopes, approval requirements, and documentation URLs " +
      "with the official provider before implementation."
  );

  const fileName = `${(guide.appName || appName)
    .replace(/[^a-z0-9]/gi, "-")
    .toLowerCase()}-oauth-guide.pdf`;

  pdf.save(fileName);
}
  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setGuide(null);

    if (!appName.trim() || !url.trim()) {
      setError("Please enter both the application name and website.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/generate-guide", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          appName,
          website: url,
          useCase,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Guide generation failed.");
      }

      console.log("API guide response:", data.guide);

console.log(
  "Array fields:",
  Object.entries(data.guide).map(([key, value]) => ({
    key,
    type: typeof value,
    isArray: Array.isArray(value),
  }))
);

console.log("Generated guide:", data.guide);
const rawGuide = data.guide;

const normalizeArray = (value: unknown): string[] => {
  if (Array.isArray(value)) {
    return value.map(String);
  }

  if (typeof value === "string" && value.trim()) {
    return [value];
  }

  return [];
};

const normalizedGuide: Guide = {
  ...rawGuide,
  prerequisites: normalizeArray(rawGuide.prerequisites),
  setupSteps: normalizeArray(rawGuide.setupSteps),
  requiredScopes: normalizeArray(rawGuide.requiredScopes),
  verificationRequirements: normalizeArray(rawGuide.verificationRequirements),
  commonBlockers: normalizeArray(rawGuide.commonBlockers),
  agentCanDo: normalizeArray(rawGuide.agentCanDo),
  humanMustDo: normalizeArray(rawGuide.humanMustDo),
  officialDocumentation: normalizeArray(rawGuide.officialDocumentation),
  uncertainties: normalizeArray(rawGuide.uncertainties),
};

setGuide(normalizedGuide);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function Section({
  title,
  items,
}: {
  title: string;
  items?: string[] | string;
}) {
  const normalizedItems = Array.isArray(items)
    ? items
    : typeof items === "string"
      ? [items]
      : [];

  if (normalizedItems.length === 0) return null;

  return (
    <section>
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
        {normalizedItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header>
        <p className="text-sm font-semibold text-indigo-600">
          AI RESEARCH AGENT
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Generate an OAuth setup guide
        </h1>
        <p className="mt-3 text-muted-foreground">
          Enter an app name and developer website to generate an AI-assisted
          OAuth integration guide.
        </p>
      </header>

      <form
        onSubmit={submit}
        className="space-y-5 rounded-xl border bg-card p-6 sm:p-8"
      >
        <label className="block">
          <span className="text-sm font-medium">Application name</span>
          <input
            value={appName}
            onChange={(e) => setAppName(e.target.value)}
            placeholder="e.g. Notion, HubSpot, Linear"
            className="mt-2 h-11 w-full rounded-md border bg-background px-3 text-sm"
            required
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium">
            Application website or developer portal
          </span>
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="mt-2 h-11 w-full rounded-md border bg-background px-3 text-sm"
            required
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium">
            What are you building? (optional)
          </span>
          <textarea
            value={useCase}
            onChange={(e) => setUseCase(e.target.value)}
            rows={3}
            placeholder="e.g. Let an AI agent read and update customer records"
            className="mt-2 w-full rounded-md border bg-background p-3 text-sm"
          />
        </label>

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-10 items-center gap-2 rounded-md bg-indigo-600 px-4 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating guide...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Generate OAuth guide
            </>
          )}
        </button>

       <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
  <h2 className="text-sm font-semibold text-amber-900">
    AI-Generated Guidance — Not Independently Verified
  </h2>

  <p className="mt-2 text-sm leading-6 text-amber-800">
    OAuth Launchpad uses Gemini to generate a structured starting guide
    based on your application and use case. Generated instructions,
    scopes, documentation links, and approval requirements may be
    incomplete or inaccurate. Verify provider-specific details against
    official documentation before implementation.
  </p>
</div>
      </form>

      {guide && (
        <div className="space-y-4">
          <button
  onClick={saveGuide}
  disabled={saved}
  className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
>
  {saved ? (
    <>
      <Check className="h-4 w-4" />
      Guide Saved
    </>
  ) : (
    <>
      <Bookmark className="h-4 w-4" />
      Save Guide
    </>
  )}
</button>
<button
  onClick={downloadGuidePDF}
  className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium hover:bg-muted"
>
  <FileText className="h-4 w-4" />
  Download PDF
</button>
          <section className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-6">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-indigo-600" />
              <h2 className="text-xl font-semibold">
                OAuth guide: {guide.appName || appName}
              </h2>
            </div>

            <p className="mt-3 text-sm text-muted-foreground">
              {guide.summary}
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border bg-white p-4">
                <p className="text-sm font-medium">
                  OAuth type
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {guide.oauthType || "Not specified"}
                </p>
              </div>

              <div className="rounded-lg border bg-white p-4">
                <p className="text-sm font-medium">
                  Engineering effort
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {guide.estimatedEngineeringEffort || "Not specified"}
                </p>
              </div>

              <div className="rounded-lg border bg-white p-4">
                <p className="text-sm font-medium">
                  External approval wait
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {guide.externalApprovalWait || "Not specified"}
                </p>
              </div>

              <div className="rounded-lg border bg-white p-4">
                <p className="text-sm font-medium">
                  Callback requirements
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {guide.callbackRequirements || "Not specified"}
                </p>
              </div>
            </div>
          </section>

          <Section title="Prerequisites" items={guide.prerequisites} />
          <Section title="Setup steps" items={guide.setupSteps} />
          <Section title="Required scopes" items={guide.requiredScopes} />
          <Section
            title="Verification requirements"
            items={guide.verificationRequirements}
          />
          <Section title="Common blockers" items={guide.commonBlockers} />
          <Section title="What the AI agent can do" items={guide.agentCanDo} />
          <Section title="What a human must do" items={guide.humanMustDo} />
          <Section title="Uncertainties" items={guide.uncertainties} />

          {guide.officialDocumentation?.length ? (
            <section className="rounded-xl border bg-card p-5">
              <h2 className="font-semibold">Documentation references</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
                {guide.officialDocumentation.map((doc, index) => (
                  <li key={index}>
                    <a
                      href={doc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all text-indigo-600 underline"
                    >
                      {doc}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            AI-generated information is not independently verified. Confirm
            OAuth scopes, approval requirements, and URLs with the provider.
          </div>
        </div>
      )}

      <section className="rounded-xl border bg-card p-6">
        <h2 className="font-semibold">Explore existing guides</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Browse the currently available provider guides.
        </p>
        <Link
          href="/guides"
          className="mt-4 inline-flex rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white"
        >
          Browse available guides
        </Link>
      </section>
    </div>
  );
}
