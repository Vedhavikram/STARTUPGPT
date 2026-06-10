/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";
import { 
  generateIdeasFallback, 
  generateDeepDiveFallback, 
  validateIdeaFallback, 
  generateBrandingFallback, 
  generateChatAdvisorFallback 
} from "./serverFallback";

// Load environment variables
dotenv.config({ path: ['.env'] });

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini Client
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

let ai: GoogleGenAI | null = null;
if (GEMINI_API_KEY) {
  ai = new GoogleGenAI({
    apiKey: GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("WARNING: GEMINI_API_KEY is not defined. AI features will require you to add your API key in Secrets panel.");
}

// Global helper to check key on request
function verifyAIClient(): GoogleGenAI {
  if (!ai) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required to execute this analysis. Please configure your key in Secrets.");
    }
    ai = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return ai;
}

/**
 * Intelligent helper to execute API calls with exponential backoff retries.
 */
async function callGeminiWithRetry<T>(
  apiCall: () => Promise<T>,
  retries = 3,
  delay = 1000
): Promise<T> {
  let lastError: any = null;
  for (let attempt = 1; attempt <= retries + 1; attempt++) {
    try {
      return await apiCall();
    } catch (error: any) {
      lastError = error;
      
      // Robust error parsing for @google/genai SDK error structures
      const errStatus = error?.status || error?.error?.status || error?.statusCode || error?.error?.code || null;
      let errMessage = error?.message || "";
      if (error?.error?.message) {
        errMessage += " " + error.error.message;
      }
      
      // Full serialized check
      let errorStr = "";
      try {
        errorStr = typeof error === 'string' 
          ? error 
          : (error instanceof Error ? error.message : JSON.stringify(error) || String(error));
      } catch (e) {
        errorStr = String(error);
      }
      
      // Log failure with correct details
      console.warn(`[Gemini API] Call failed (Attempt ${attempt}/${retries + 1}). Error details:`, errMessage || errorStr || error);
      
      const is503 = errStatus === 503 || errStatus === 'UNAVAILABLE' || errorStr.includes("503") || errorStr.toLowerCase().includes("high demand") || errorStr.includes("UNAVAILABLE");
      const isQuota = errStatus === 429 || errStatus === 'RESOURCE_EXHAUSTED' || errorStr.includes("429") || errorStr.toLowerCase().includes("quota") || errorStr.includes("RESOURCE_EXHAUSTED");
      const isTransient = is503 || isQuota || errStatus === 500 || errStatus === 504 || errorStr.includes("500") || errorStr.includes("504") || errorStr.toLowerCase().includes("fetch");
      
      if (attempt <= retries && isTransient) {
        const backoff = delay * Math.pow(2, attempt - 1);
        console.log(`[Gemini API] Recognized transient error. Retrying in ${backoff}ms...`);
        await new Promise((resolve) => setTimeout(resolve, backoff));
      } else {
        throw error;
      }
    }
  }
  throw lastError;
}

// -------------------------------------------------------------
// SECURE BACKEND API ENDPOINTS
// -------------------------------------------------------------

/**
 * Health check endpoint
 */
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", aiConfigured: !!(process.env.GEMINI_API_KEY || ai) });
});

/**
 * Generate 10 personalized startup ideas
 */
app.post("/api/startup/generate-ideas", async (req, res) => {
  try {
    const { profile } = req.body;
    if (!profile) {
      return res.status(400).json({ error: "Founder profile is required" });
    }

    try {
      const client = verifyAIClient();

      const systemPrompt = `You are StartupGPT, a world-class startup builder, venture capitalist, and expert Y Combinator Partner with 20+ years of tech investment experience.
Your goal is to suggest 10 innovative, highly profitable, and realistic startup ideas customized to the founder's input profiles.

Avoid cliché ideas (like simple CRM, basic note taking apps, typical task managers). Build high-potential startup opportunities prioritizing AI (Machine Learning, agentic tools), Agriculture tech, Education tech, Healthcare/Bio, FinTech, Sustainability/CleanTech, Productivity, and Emerging Technologies.

Analyze the profile parameters:
- Industry of interest: ${profile.industry}
- Available skills: ${profile.skills.join(", ")}
- Available startup budget estimate: ${profile.budget}
- Target customers/reach: ${profile.scale} (local, national, or global)
- High-level business format: ${profile.type} (e.g. SaaS, mobile app, marketplace, etc.)
- Custom context: ${profile.customContext || "None provided."}

Return an array of EXACTLY 10 custom startup ideas. You MUST format the output as a valid JSON object matching this schema:
{
  "ideas": [
    {
      "id": "unique-id-slug",
      "name": "🚀 Creative name",
      "description": "📝 Solid one-line description",
      "targetCustomers": "🎯 Target customers definition",
      "problem": "😖 Detailed description of the real painful problem being solved",
      "solution": "💡 Proposed software or business solution",
      "revenueModel": "💰 Detailed description of the pricing framework and monetization strategy",
      "marketPotential": "📈 Market size potential (e.g., TAM details, CAGR)",
      "competitors": "⚔ Direct and indirect competitors",
      "usp": "🌟 Absolute Unique Selling Proposition (USP)",
      "techStack": ["Stack Element 1", "Stack Element 2", "Stack Element 3"],
      "estimatedCost": "💵 Estimated cash budget required to launch MVP",
      "timeToBuild": "⏳ Estimated weeks to code and launch initial version",
      "scalabilityScore": 8, // Integer 1-10 rate how easy it spans globally
      "successProbability": 7 // Integer 1-10 realistic evaluation of survival rate
    }
  ]
}

No markdown outside the JSON block. Always return ONLY valid JSON.`;

      const response = await callGeminiWithRetry(() => client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: "Generate 10 startup ideas based on the system instructions.",
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json",
          temperature: 0.85,
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              ideas: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                    targetCustomers: { type: Type.STRING },
                    problem: { type: Type.STRING },
                    solution: { type: Type.STRING },
                    revenueModel: { type: Type.STRING },
                    marketPotential: { type: Type.STRING },
                    competitors: { type: Type.STRING },
                    usp: { type: Type.STRING },
                    techStack: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING }
                    },
                    estimatedCost: { type: Type.STRING },
                    timeToBuild: { type: Type.STRING },
                    scalabilityScore: { type: Type.INTEGER },
                    successProbability: { type: Type.INTEGER }
                  },
                  required: [
                    "id", "name", "description", "targetCustomers", "problem", "solution",
                    "revenueModel", "marketPotential", "competitors", "usp", "techStack",
                    "estimatedCost", "timeToBuild", "scalabilityScore", "successProbability"
                  ]
                }
              }
            },
            required: ["ideas"]
          }
        }
      }));

      const resultText = response.text || "{}";
      const parsed = JSON.parse(resultText);
      res.json(parsed);
    } catch (apiError: any) {
      console.warn("Gemini API call failed after retries. Activating StartupGPT premium offline generator backup:", apiError.message || apiError);
      const fallbackPayload = generateIdeasFallback(profile);
      res.json(fallbackPayload);
    }
  } catch (error: any) {
    console.error("Critical error in generate-ideas:", error);
    res.status(500).json({ error: error.message || "Failed to generate startup ideas" });
  }
});

/**
 * Generate deep-dive plans for the selected best idea
 * Includes Business Model Canvas, MVP Roadmap, 30-Day launch checklist, Marketing plans, Monetization tiers, Risks.
 */
app.post("/api/startup/generate-deep-dive", async (req, res) => {
  try {
    const { idea, profile } = req.body;
    if (!idea) {
      return res.status(400).json({ error: "Startup idea details are required" });
    }

    try {
      const client = verifyAIClient();

      const systemPrompt = `You are StartupGPT, a 20+ year serial entrepreneur, startup mentor, and Y Combinator validator.
      
Create a complete, investor-ready, deep-dive business and execution blueprint for this startup idea:
- Name: ${idea.name}
- Concept: ${idea.description}
- Problem: ${idea.problem}
- Solution: ${idea.solution}
- USP: ${idea.usp}
- Target Audience: ${idea.targetCustomers}
- Founder parameters: Industry: ${profile.industry}, Budget limit: ${profile.budget}, Reach: ${profile.scale}

Output MUST be a valid JSON object matching the exact structure below:
{
  "businessModelCanvas": {
    "keyPartners": ["Partner 1 (explanation)", "Partner 2"],
    "keyActivities": ["Activity 1 (focus)", "Activity 2"],
    "keyResources": ["Resource 1 (IP/Tech)", "Resource 2"],
    "valuePropositions": ["Core Value Proposition 1", "Value Proposition 2"],
    "customerRelationships": ["Relationship strategy 1", "Relationship strategy 2"],
    "channels": ["Channel 1 (distribution)", "Channel 2"],
    "customerSegments": ["Segment 1 (ideal profile)", "Segment 2"],
    "costStructure": ["Estimated major cost driver 1", "Cost driver 2"],
    "revenueStreams": ["Monetization flow 1", "Monetization flow 2"]
  },
  "mvpRoadmap": [
    {
      "title": "Phase 1: Define & Scope",
      "duration": "Week 1",
      "deliverables": ["Deliverable A", "Deliverable B"],
      "phase": "Foundation"
    },
    {
      "title": "Phase 2: Core Engineering",
      "duration": "Weeks 2-3",
      "deliverables": ["Deliverable C", "Deliverable D"],
      "phase": "Product Development"
    },
    {
      "title": "Phase 3: Beta & Feedback",
      "duration": "Week 4",
      "deliverables": ["Deliverable E", "Deliverable F"],
      "phase": "Release Preparation"
    }
  ],
  "launchPlan": [
    { "day": 1, "task": "Formulate core specifications", "category": "Strategy", "details": "Draft a lean product document." },
    { "day": 5, "task": "Landing page setup", "category": "Marketing", "details": "Publish simple site with early interest registration form." },
    { "day": 10, "task": "Database and backend schema setup", "category": "Product", "details": "Configure cloud storage or basic database rules." },
    { "day": 15, "task": "Build core interactive feature", "category": "Product", "details": "Implement the must-have software loop." },
    { "day": 20, "task": "Validate terms and local compliance", "category": "Legal", "details": "Set up terms of service and simple privacy statement." },
    { "day": 25, "task": "Pre-launch outreach & campaign preparation", "category": "Marketing", "details": "Queue up 50 direct outbound calls or target list contacts." },
    { "day": 30, "task": "Grand Launch and announcement", "category": "Strategy", "details": "Broadcast on Product Hunt, HackerNews, or local networking circles." }
  ],
  "marketingStrategy": {
    "channels": [
      "Organic Search / SEO",
      "Cold Email Outbound Campaigns",
      "Partner Channels & Influencer Gigs"
    ],
    "acquisitionPlan": "Step-by-step description of how to securely acquire the first 100 beta testers or customers organically.",
    "targetCAC": "$5 - $25 per user estimated",
    "sampleOutreachTemplate": "Dear [First Name], I noticed you handle [Role]..."
  },
  "monetizationStrategy": {
    "pricingTiers": [
      { "tier": "Hobbyist / Free", "price": "$0 / limited use", "features": ["Feature A", "Basic Support"] },
      { "tier": "Founder / Pro", "price": "$29 / month", "features": ["Feature A", "Premium API", "Dedicated dashboard"] },
      { "tier": "Enterprise", "price": "Custom / Annually", "features": ["SLA guarantees", "Custom security modules"] }
    ],
    "billingFrequency": "Monthly subscription with 20% discount on Annual terms.",
    "upsellOpportunities": ["Add-on features", "Dedicated integrations consulting"]
  },
  "risksAndMitigation": [
    { "risk": "High churn during initial 30 days due to MVP bugs", "severity": "Medium", "mitigation": "Hold weekly direct feedback check-ins." },
    { "risk": "Security threat on unencrypted client-side keys", "severity": "High", "mitigation": "Proxy all critical requests via server-side handlers." }
  ]
}

Make sure lists have 3-5 rich items. Day-by-day launch plan should have at least 6 milestone days spanning 1 to 30. Return ONLY valid JSON format.`;

      const response = await callGeminiWithRetry(() => client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: "Generate deep dive launch blueprint based on the system instructions.",
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json",
          temperature: 0.8
        }
      }));

      const resultText = response.text || "{}";
      const parsed = JSON.parse(resultText);
      res.json(parsed);
    } catch (apiError: any) {
      console.warn("Gemini API call failed after retries. Activating StartupGPT premium offline generator backup:", apiError.message || apiError);
      const fallbackPayload = generateDeepDiveFallback(idea, profile);
      res.json(fallbackPayload);
    }
  } catch (error: any) {
    console.error("Error generating deep-dive startup plan:", error);
    res.status(500).json({ error: error.message || "Failed to generate execution plan" });
  }
});

/**
 * Validate an idea using Market Validation, SWOT, Competitor Analysis, and Investor Attractiveness.
 */
app.post("/api/startup/validate-idea", async (req, res) => {
  try {
    const { idea, profile } = req.body;
    if (!idea) {
      return res.status(400).json({ error: "Startup idea details are required" });
    }

    try {
      const client = verifyAIClient();

      const systemPrompt = `You are an elite VC investment committee analyst and Y Combinator General Partner.
Review this startup idea:
- Name: ${idea.name}
- Concept: ${idea.description}
- Target Customers: ${idea.targetCustomers}
- Problem: ${idea.problem}
- Solution: ${idea.solution}

Provide an authentic, highly detailed, realistic audit. Your feedback should hold the exact intellectual rigor, critical skepticism, and positive reinforcement model of a YC Demo Day.

Return an object in JSON format containing:
{
  "ideaId": "${idea.id}",
  "marketValidation": "Full analysis of the market space, demand cues, potential growth indicators, and macro validation.",
  "swot": {
    "strengths": ["Strength A (why this fits founder)", "Strength B"],
    "weaknesses": ["Painful blocker 1", "Painful blocker 2"],
    "opportunities": ["Opportunity metric 1", "Macro shift opportunity"],
    "threats": ["Ecosystem threat 1", "Platform dependency risk"]
  },
  "investorScore": 82, // Integer 0 to 100 representing investor attractiveness
  "investorFeedback": "Raw constructive partner review. Write in Y Combinator style: clean, highly analytical, objective, pointing out structural flaws but giving actionable paths.",
  "competitorsAnalysis": [
    {
      "name": "Competitor/Alternative Alpha",
      "features": "What they do well or poorly",
      "pricing": "Estimated cost structure of competition",
      "positioning": "How they define their niche",
      "weaknessToExploit": "Direct gap this MVP can leverage"
    },
    {
      "name": "Competitor/Alternative Beta",
      "features": "What they do well or poorly",
      "pricing": "Estimated cost structure of competition",
      "positioning": "How they define their niche",
      "weaknessToExploit": "Direct gap this MVP can leverage"
    }
  ]
}

Ensure the output is 100% valid JSON. Do not write text surrounding the JSON block.`;

      const response = await callGeminiWithRetry(() => client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: "Validate this startup idea according to the system instructions.",
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json",
          temperature: 0.8
        }
      }));

      const resultText = response.text || "{}";
      const parsed = JSON.parse(resultText);
      res.json(parsed);
    } catch (apiError: any) {
      console.warn("Gemini API call failed after retries. Activating StartupGPT premium offline generator backup:", apiError.message || apiError);
      const fallbackPayload = validateIdeaFallback(idea, profile);
      res.json(fallbackPayload);
    }
  } catch (error: any) {
    console.error("Error validating startup idea:", error);
    res.status(500).json({ error: error.message || "Failed to validate startup idea" });
  }
});

/**
 * Generate Brand, Logo Concepts, Domain name candidates, Taglines
 */
app.post("/api/startup/generate-branding", async (req, res) => {
  try {
    const { idea } = req.body;
    if (!idea) {
      return res.status(400).json({ error: "Startup idea details are required" });
    }

    try {
      const client = verifyAIClient();

      const systemPrompt = `You are a high-end brand strategist, copywriter, and creative design director.
Brainstorm and craft premium brand positioning, catchy taglines, domain name candidates, and logo concepts for this startup:
- Proposed Name: ${idea.name}
- Concept: ${idea.description}
- Solution: ${idea.solution}

Generate high-quality positioning content. Format output as a valid JSON object matching the schema below:
{
  "brandNames": ["Brand Option 1", "Brand Option 2", "Brand Option 3"],
  "taglines": ["Catchy high impact tagline A", "Tagline B", "Tagline C"],
  "domainNames": [
    { "domain": "brandname", "suffix": ".com", "explanation": "Perfect classic branding with high authority." },
    { "domain": "brandname", "suffix": ".ai", "explanation": "Modern AI/Tech focus that instantly sets expectation." },
    { "domain": "getbrandname", "suffix": ".co", "explanation": "Action-oriented domain alternative." }
  ],
  "logoConcepts": [
    {
      "style": "Minimalist Monoline",
      "visualElements": "Outline of a seed sprouting into a digital signal wave",
      "colors": "Interstellar Navy (#0B192C) paired with Neon Sage (#10B981)",
      "description": "Clean, highly professional modern tech vector symbol."
    },
    {
      "style": "Modern Brutalist",
      "visualElements": "Bold geometric block symbols interlocking together to make a star",
      "colors": "Charcoal Black (#1F1F1F) paired with Volt Orange (#F97316)",
      "description": "High contrast, youth-centric, standout visual identity."
    }
  ]
}

No markdown outside the JSON. Return ONLY the JSON object.`;

      const response = await callGeminiWithRetry(() => client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: "Generate logo design styles and domain assets according to instructions.",
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json",
          temperature: 0.9
        }
      }));

      const resultText = response.text || "{}";
      const parsed = JSON.parse(resultText);
      res.json(parsed);
    } catch (apiError: any) {
      console.warn("Gemini API call failed after retries. Activating StartupGPT premium offline generator backup:", apiError.message || apiError);
      const fallbackPayload = generateBrandingFallback(idea);
      res.json(fallbackPayload);
    }
  } catch (error: any) {
    console.error("Error generating branding concepts:", error);
    res.status(500).json({ error: error.message || "Failed to generate branding options" });
  }
});

/**
 * Chat endpoint with Startup Advisor (StartupGPT co-founder chat)
 */
app.post("/api/startup/advisor-chat", async (req, res) => {
  try {
    const { profile, idea, messages } = req.body;
    if (!profile || !messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Profile and messages array are required" });
    }

    try {
      const client = verifyAIClient();

      // Context description for the chat system instructions
      let contextDescription = `Active Founder Profile:
- Industry Focus: ${profile.industry}
- Founder Skills: ${profile.skills.join(", ")}
- Available Budget: ${profile.budget}
- Growth Reach: ${profile.scale}
- Business Type: ${profile.type}
- Custom Background: ${profile.customContext || "None"}`;

      if (idea) {
        contextDescription += `\n\nCurrently Selected Business Concept:
- Startup Name: ${idea.name}
- Headline: ${idea.description}
- Problem Solved: ${idea.problem}
- Proposed Solution: ${idea.solution}
- USP: ${idea.usp}
- Revenue Model: ${idea.revenueModel}
- Estimated MVP Launch Cost: ${idea.estimatedCost}
- Est. Coding Time: ${idea.timeToBuild}`;
      }

      const systemInstruction = `You are StartupGPT, a world-class startup consultant, veteran venture capitalist, and expert serial entrepreneur with 20+ years of high-stakes building experience.
Your current role is the user's strategic AI Co-founder and Chief Advisor.
Your tone is professional, business-critical, encouraging, highly scannable, and extremely practical. Avoid flowery corporate buzzwords or generic motivational speaking. Give concrete, metrics-driven, Y-Combinator level feedback.

Here is the context of what you are working on together:
${contextDescription}

When answering constraints:
- Speak directly, use scannable formats, bullets, and bold terms where helpful.
- Reference their exact skills and budget constraints! Do not advice they spend $50k on ads if their budget is under $1k. Help them recruit, leverage organic code, pre-sell, or cold-outreach instead!
- If they ask for plans, outline actionable day-by-day or week-by-week strategies.
- Maintain consistency. Don't invent unrelated startup ideas mid-chat unless they specifically ask to shift gears.`;

      // Map conversation history to Gemini parts format
      const contentsPayload = messages.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.content }]
      }));

      const response = await callGeminiWithRetry(() => client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contentsPayload,
        config: {
          systemInstruction,
          temperature: 0.75
        }
      }));

      const replyContent = response.text || "I was unable to formulate a response at this time. Could you rephrase your inquiry?";
      res.json({ reply: replyContent });
    } catch (apiError: any) {
      console.warn("Gemini API call failed after retries. Activating StartupGPT premium offline advisor chat backup:", apiError.message || apiError);
      const lastUserMessage = messages[messages.length - 1]?.content || "";
      const fallbackReply = generateChatAdvisorFallback(profile, idea, lastUserMessage);
      res.json({ reply: fallbackReply });
    }
  } catch (error: any) {
    console.error("Error in advisor chat:", error);
    res.status(500).json({ error: error.message || "Advisor server encountered an error" });
  }
});


// -------------------------------------------------------------
// EXPORT APP FOR VERCEL AND LOCAL SERVER
// -------------------------------------------------------------

export default app;
