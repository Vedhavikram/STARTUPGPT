/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FounderProfile {
  industry: string;
  skills: string[];
  budget: string;
  scale: "local" | "national" | "global";
  type: string;
  customContext?: string;
}

export interface StartupIdea {
  id: string;
  name: string;
  description: string;
  targetCustomers: string;
  problem: string;
  solution: string;
  revenueModel: string;
  marketPotential: string;
  competitors: string;
  usp: string;
  techStack: string[];
  estimatedCost: string;
  timeToBuild: string;
  scalabilityScore: number; // 1-10
  successProbability: number; // 1-10
}

export interface BusinessModelCanvas {
  keyPartners: string[];
  keyActivities: string[];
  keyResources: string[];
  valuePropositions: string[];
  customerRelationships: string[];
  channels: string[];
  customerSegments: string[];
  costStructure: string[];
  revenueStreams: string[];
}

export interface LaunchPlanDay {
  day: number;
  task: string;
  category: "Strategy" | "Product" | "Marketing" | "Legal";
  details: string;
}

export interface MVPRoadmapMilestone {
  title: string;
  duration: string;
  deliverables: string[];
  phase: string;
}

export interface DeepDivePlan {
  businessModelCanvas: BusinessModelCanvas;
  mvpRoadmap: MVPRoadmapMilestone[];
  launchPlan: LaunchPlanDay[];
  marketingStrategy: {
    channels: string[];
    acquisitionPlan: string;
    targetCAC: string;
    sampleOutreachTemplate: string;
  };
  monetizationStrategy: {
    pricingTiers: { tier: string; price: string; features: string[] }[];
    billingFrequency: string;
    upsellOpportunities: string[];
  };
  risksAndMitigation: { risk: string; severity: "Low" | "Medium" | "High"; mitigation: string }[];
}

export interface SWOTQuadrant {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface ValidationReport {
  ideaId: string;
  marketValidation: string;
  swot: SWOTQuadrant;
  investorScore: number; // 1-100
  investorFeedback: string; // YC Partner vibe
  competitorsAnalysis: {
    name: string;
    features: string;
    pricing: string;
    positioning: string;
    weaknessToExploit: string;
  }[];
}

export interface BrandingConcepts {
  domainNames: { domain: string; suffix: string; explanation: string }[];
  brandNames: string[];
  taglines: string[];
  logoConcepts: { style: string; visualElements: string; colors: string; description: string }[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: string;
}
