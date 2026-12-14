
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, Trash2, ExternalLink, FileText } from "lucide-react";
import { jsPDF } from "jspdf";

type SavedGuide = {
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
  savedAt?: string;
};

export default function MyGuidesPage() {
  const [guides, setGuides] = useState<SavedGuide[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("oauth-launchpad-guides");

    if (stored) {
      try {
        setGuides(JSON.parse(stored));
      } catch {
        setGuides([]);
      }
    }

    setLoaded(true);
  }, []);

  function removeGuide(index: number) {
    const updated = guides.filter((_, i) => i !== index);

    setGuides(updated);

    localStorage.setItem(
      "oauth-launchpad-guides",
      JSON.stringify(updated)
    );
  }
  function downloadGuidePDF(guide: SavedGuide) {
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

    pdf.setFont("helvetica", isHeading ? "bold" : "normal");
    pdf.setFontSize(isHeading ? 13 : 10);

    pdf.text(lines, margin, y);
    y += lines.length * lineHeight + 4;
  }

  function addSection(title: string, items?: string[]) {
    if (!items?.length) return;

    addText(title, true);

    items.forEach((item) => {
      addText(`- ${item}`);
    });

    y += 3;
  }

  const appName = guide.appName || "OAuth Application";

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(20);

  const titleLines = pdf.splitTextToSize(
    `OAuth Setup Guide: ${appName}`,
    maxWidth
  );

  pdf.text(titleLines, margin, y);
  y += titleLines.length * 10 + 4;

  addText(`Website: ${guide.website || "Not specified"}`);

  if (guide.savedAt) {
    addText(
      `Saved on: ${new Date(guide.savedAt).toLocaleDateString()}`
    );
  }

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
addText("Verification Requirements", true);
addText(String(guide.verificationRequirements || "Not specified"));
y += 3;
  addSection("Common Blockers", guide.commonBlockers);
  addSection("What the AI Agent Can Do", guide.agentCanDo);
  addSection("What a Human Must Do", guide.humanMustDo);
  addSection("Uncertainties", guide.uncertainties);
  addSection("Official Documentation", guide.officialDocumentation);

  addText("Important Disclaimer", true);

  addText(
    "This guide is AI-generated and has not been independently " +
      "verified. Confirm OAuth scopes, approval requirements, and " +
      "documentation URLs with the official provider before implementation."
  );

  const fileName = `${appName
    .replace(/[^a-z0-9]/gi, "-")
    .toLowerCase()}-oauth-guide.pdf`;

  pdf.save(fileName);
}

  function GuideSection({
    title,
    items,
  }: {
    title: string;
    items?: string[];
  }) {
    if (!items?.length) return null;

    return (
      <div className="mt-4">
        <h3 className="font-medium">{title}</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
         {(Array.isArray(items) ? items : [items]).map((item, i) => (
  <li key={i}>{String(item)}</li>
))}
        </ul>
      </div>
    );
  }

  if (!loaded) {
    return (
      <main className="mx-auto max-w-4xl p-8">
        Loading saved guides...
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl space-y-8">
      <header>
        <div className="flex items-center gap-2 text-indigo-600">
          <Bookmark className="h-5 w-5" />
          <span className="text-sm font-semibold">
            PERSONAL LIBRARY
          </span>
        </div>

        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          My OAuth Guides
        </h1>

        <p className="mt-3 text-muted-foreground">
          Your saved OAuth setup guides, available in this browser.
        </p>
      </header>
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
  <h2 className="text-sm font-semibold text-amber-900">
    AI-Generated Guides — Verify Before Implementation
  </h2>
  <p className="mt-2 text-sm leading-6 text-amber-800">
    Saved guides contain AI-generated OAuth guidance that has not been
    independently verified. Scopes, provider requirements, approval
    processes, documentation links, and timelines may be incomplete
    or change over time. Confirm all details with the provider’s
    official documentation before implementation.
  </p>
</div>

      {guides.length === 0 ? (
        <section className="rounded-xl border p-8 text-center">
          <FileText className="mx-auto h-10 w-10 text-muted-foreground" />

          <h2 className="mt-4 text-xl font-semibold">
            No saved guides yet
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Generate an OAuth guide and save it here for later reference.
          </p>

          <Link
            href="/generate"
            className="mt-5 inline-flex rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Generate a guide
          </Link>
        </section>
      ) : (
        <div className="space-y-5">
          <p className="text-sm text-muted-foreground">
            {guides.length} saved guide{guides.length !== 1 ? "s" : ""}
          </p>

          {guides.map((guide, index) => (
            <details
              key={`${guide.appName}-${index}`}
              className="rounded-xl border bg-card p-5"
            >
              <summary className="cursor-pointer list-none">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold">
                      {guide.appName || "Unnamed application"}
                    </h2>

                    <p className="mt-1 text-sm text-muted-foreground">
                      {guide.summary || "OAuth integration setup guide"}
                    </p>

                    {guide.savedAt && (
                      <p className="mt-2 text-xs text-muted-foreground">
                        Saved on{" "}
                        {new Date(guide.savedAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>

                  <FileText className="h-5 w-5 text-indigo-600" />
                </div>
              </summary>

              <div className="mt-5 border-t pt-4">
                <p className="text-sm">
                  <strong>OAuth type:</strong>{" "}
                  {guide.oauthType || "Not specified"}
                </p>

                <p className="mt-2 text-sm">
                  <strong>Engineering effort:</strong>{" "}
                  {guide.estimatedEngineeringEffort || "Not specified"}
                </p>

                <p className="mt-2 text-sm">
                  <strong>Approval wait:</strong>{" "}
                  {guide.externalApprovalWait || "Not specified"}
                </p>

                <p className="mt-2 text-sm">
                  <strong>Callback requirements:</strong>{" "}
                  {guide.callbackRequirements || "Not specified"}
                </p>

                <GuideSection title="Prerequisites" items={guide.prerequisites} />
                <GuideSection title="Setup steps" items={guide.setupSteps} />
                <GuideSection title="Required scopes" items={guide.requiredScopes} />
                <GuideSection title="Verification requirements" items={guide.verificationRequirements} />
                <GuideSection title="Common blockers" items={guide.commonBlockers} />
                <GuideSection title="What the AI agent can do" items={guide.agentCanDo} />
                <GuideSection title="What a human must do" items={guide.humanMustDo} />
                <GuideSection title="Uncertainties" items={guide.uncertainties} />

                {guide.officialDocumentation?.length ? (
                  <div className="mt-4">
                    <h3 className="font-medium">Documentation</h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                      {guide.officialDocumentation.map((doc, i) => (
                        <li key={i}>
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
                  </div>
                ) : null}

                <div className="mt-5 flex flex-wrap gap-3">
                  {guide.website && (
                    <a
                      href={guide.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Provider website
                    </a>
                  )}
                  <button
  onClick={() => downloadGuidePDF(guide)}
  className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm hover:bg-muted"
>
  <FileText className="h-4 w-4" />
  Download PDF
</button>

                  <button
                    onClick={() => removeGuide(index)}
                    className="inline-flex items-center gap-2 rounded-md border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove guide
                  </button>
                </div>
              </div>
            </details>
          ))}
        </div>
      )}

      <Link
        href="/generate"
        className="inline-flex rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Generate another guide
      </Link>
    </main>
  );
}
