import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is missing." },
        { status: 500 }
      );
    }

    const { appName, website, useCase } = await request.json();

    if (!appName || !website) {
      return NextResponse.json(
        { error: "App name and website are required." },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
You are an OAuth integration research assistant helping developers
connect third-party applications to AI agents.

Create a practical OAuth setup guide for:

Application: ${appName}
Website or developer portal: ${website}
Developer use case: ${useCase || "Not specified"}

Create a JSON response with these fields:

{
  "appName": "",
  "website": "",
  "summary": "",
  "oauthType": "",
  "prerequisites": [],
  "setupSteps": [],
  "requiredScopes": [],
  "callbackRequirements": "",
  "verificationRequirements": [],
  "estimatedEngineeringEffort": "",
  "externalApprovalWait": "",
  "commonBlockers": [],
  "agentCanDo": [],
  "humanMustDo": [],
  "officialDocumentation": [],
  "uncertainties": []
}

Important rules:
- Do not invent official documentation URLs.
- Distinguish confirmed facts from estimates.
- If a requirement is uncertain, explicitly say so.
- Explain whether external review or approval may be required.
- Separate engineering effort from external approval wait.
- Explain which actions an AI agent can prepare and which require a human.
- Use actionable, beginner-friendly setup instructions.
- Return valid JSON only.
`;

let response;

try {
  response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    },
  });
} catch (primaryError) {
  console.warn("Primary Gemini model failed. Trying fallback.");

  response = await ai.models.generateContent({
    model: "gemini-3.1-flash-lite",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    },
  });
}

    const guide = JSON.parse(response.text || "{}");

    return NextResponse.json({
      success: true,
      guide,
    });
  } catch (error) {
    console.error("Guide generation error:", error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}