/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { FounderProfile } from "../types";
import { ArrowRight, Lightbulb, Code, DollarSign, Globe, Layers, ArrowLeft } from "lucide-react";

interface OnboardingFormProps {
  onSubmit: (profile: FounderProfile) => void;
  isGenerating: boolean;
}

const PRESET_INDUSTRIES = [
  "Artificial Intelligence",
  "Healthcare & BioTech",
  "FinTech & DeFi",
  "Sustainability & ClimateTech",
  "AgriTech & Food",
  "EduTech & Lifelong Learning",
  "Productivity & SaaS",
  "E-Commerce & Logistics",
];

const PRESET_SKILLS = [
  "Software Development",
  "Product Management",
  "Marketing & Growth",
  "Sales & Business Dev",
  "UI/UX Design",
  "Finance & Operations",
  "Deep Tech / ML Research",
  "Agriculture Practitioner",
  "Clinical Specialist",
];

const PRESET_BUDGETS = [
  "Bootstrapped (< $1,000)",
  "Lean Startup ($1,000 - $5,000)",
  "Seed Budget ($5,000 - $20,000)",
  "VC/Angel Intended ($20,000+)",
];

const PRESET_TYPES = [
  "SaaS Platform",
  "AI Copilot / Agent",
  "Marketplace (B2B/B2C)",
  "Mobile App",
  "E-Commerce",
  "Service-Based Business",
  "Hardware Startup",
];

export default function OnboardingForm({ onSubmit, isGenerating }: OnboardingFormProps) {
  const [step, setStep] = useState<number>(1);
  const [industry, setIndustry] = useState<string>("");
  const [skills, setSkills] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>("");
  const [scale, setScale] = useState<"local" | "national" | "global">("global");
  const [type, setType] = useState<string>("");
  const [customContext, setCustomContext] = useState<string>("");
  const [formError, setFormError] = useState<string | null>(null);

  const handleToggleSkill = (skill: string) => {
    if (skills.includes(skill)) {
      setSkills(skills.filter((s) => s !== skill));
    } else {
      setSkills([...skills, skill]);
    }
  };

  const handleLoadTemplate1 = () => {
    setIndustry("Healthcare & BioTech");
    setSkills(["Software Development", "UI/UX Design", "Product Management"]);
    setBudget("Lean Startup ($1,000 - $5,000)");
    setScale("national");
    setType("AI Copilot / Agent");
    setCustomContext("Help doctors simplify patients' clinical intake paperwork using speech-to-text.");
    setFormError(null);
    setStep(4);
  };

  const handleLoadTemplate2 = () => {
    setIndustry("Sustainability & ClimateTech");
    setSkills(["Sales & Business Dev", "Marketing & Growth", "Finance & Operations"]);
    setBudget("Bootstrapped (< $1,000)");
    setScale("local");
    setType("Marketplace (B2B/B2C)");
    setCustomContext("Connecting local restaurants to composting facilities or low-cost organic farms.");
    setFormError(null);
    setStep(4);
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!industry || !budget || !type) {
      setFormError("Please configure all parameters (Industry, Budget, Business type) before creating the board.");
      return;
    }
    setFormError(null);
    onSubmit({
      industry,
      skills: skills.length > 0 ? skills : ["Generalist"],
      budget,
      scale,
      type,
      customContext,
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden max-w-4xl mx-auto" id="onboarding-form-card">
      {/* Quick Templates Header */}
      <div className="bg-gradient-to-r from-indigo-900 to-slate-950 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-white">
        <div className="flex items-center gap-2">
          <Lightbulb className="text-yellow-400 w-5 h-5 animate-pulse" />
          <div>
            <h3 className="font-semibold text-sm">Need a quick test?</h3>
            <p className="text-xs text-indigo-200">Load high-potential founder templates instantly</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleLoadTemplate1}
            className="text-xs bg-white/10 hover:bg-white/20 text-white rounded-lg px-3 py-1.5 transition font-medium border border-white/10"
            id="template-btn-ai-health"
          >
            🩺 AI Health Copilot
          </button>
          <button
            type="button"
            onClick={handleLoadTemplate2}
            className="text-xs bg-white/10 hover:bg-white/20 text-white rounded-lg px-3 py-1.5 transition font-medium border border-white/10"
            id="template-btn-greentech"
          >
            🌱 Sustainable Marketplace
          </button>
        </div>
      </div>

      <div className="p-8">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-semibold text-indigo-600">STEP {step} OF 4</span>
            <span className="font-medium">
              {step === 1 && "Target Industry"}
              {step === 2 && "Your Superpowers"}
              {step === 3 && "Budget & Geography"}
              {step === 4 && "Business Format & Goals"}
            </span>
          </div>
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            ></div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {formError && (
            <div className="p-4 bg-rose-50 border border-rose-150 text-rose-900 rounded-xl text-xs font-semibold animate-fadeIn flex justify-between items-center gap-2">
              <span>⚠️ {formError}</span>
              <button 
                type="button" 
                onClick={() => setFormError(null)} 
                className="text-[10px] uppercase tracking-wider bg-rose-100 hover:bg-rose-200 px-2 py-0.5 rounded transition text-rose-800"
              >
                Clear
              </button>
            </div>
          )}

          {/* STEP 1: INDUSTRY */}
          {step === 1 && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-start gap-2.5">
                <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-950 font-sans tracking-tight">
                    What industry makes your heart beat?
                  </h2>
                  <p className="text-sm text-slate-500">
                    Choose one that fits your expertise, curiosity, or network.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {PRESET_INDUSTRIES.map((ind) => (
                  <button
                    key={ind}
                    type="button"
                    onClick={() => setIndustry(ind)}
                    className={`flex items-center p-3.5 rounded-xl border text-left text-sm font-medium transition duration-150 ${
                      industry === ind
                        ? "border-indigo-600 bg-indigo-50/50 text-indigo-950 shadow-sm"
                        : "border-slate-200 hover:border-slate-300 text-slate-600 hover:bg-slate-50"
                    }`}
                    id={`industry-preset-${ind.replace(/\s+/g, "-").toLowerCase()}`}
                  >
                    <span className="flex-1">{ind}</span>
                    {industry === ind && (
                      <span className="w-2 h-2 rounded-full bg-indigo-600 block"></span>
                    )}
                  </button>
                ))}
              </div>

              <div className="pt-2">
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Or input a custom industry
                </label>
                <input
                  type="text"
                  placeholder="e.g., Space Logistics, Pet Tech, Retirement Communities..."
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 text-slate-800 text-sm"
                  id="custom-industry-input"
                />
              </div>
            </div>
          )}

          {/* STEP 2: SKILLS */}
          {step === 2 && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-start gap-2.5">
                <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-950 font-sans tracking-tight">
                    What are your primary superpowers?
                  </h2>
                  <p className="text-sm text-slate-500">
                    We will format technical complexity and tech stacks around your real skills. Select all that apply.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                {PRESET_SKILLS.map((skill) => {
                  const selected = skills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => handleToggleSkill(skill)}
                      className={`p-3 rounded-xl border text-center text-xs font-semibold transition ${
                        selected
                          ? "border-indigo-600 bg-indigo-50/50 text-indigo-950 font-bold"
                          : "border-slate-150 hover:border-slate-300 text-slate-600 hover:bg-slate-50"
                      }`}
                      id={`skill-preset-${skill.replace(/\s+/g, "-").toLowerCase()}`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                  Your team size / other co-founders setup
                </label>
                <input
                  type="text"
                  placeholder="e.g., Solo founder, have a veteran marketing buddy, team of 2 developers..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 text-slate-800 text-sm"
                  id="team-setup-input"
                />
              </div>
            </div>
          )}

          {/* STEP 3: BUDGET & GEOGRAPHY */}
          {step === 3 && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-start gap-2.5">
                <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-950 font-sans tracking-tight">
                    Budget Allocation & Customer Scope
                  </h2>
                  <p className="text-sm text-slate-500">
                    Specify your available seed capital and your geographic target launch boundaries.
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Startup Budget Estimations
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PRESET_BUDGETS.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBudget(b)}
                        className={`flex items-center p-3.5 rounded-xl border text-left text-xs font-semibold transition ${
                          budget === b
                            ? "border-indigo-600 bg-indigo-50/50 text-indigo-950 shadow-sm"
                            : "border-slate-200 hover:border-slate-300 text-slate-600 hover:bg-slate-50"
                        }`}
                        id={`budget-preset-${b.replace(/[^\w]/g, "-").toLowerCase()}`}
                      >
                        <span className="flex-1">{b}</span>
                        {budget === b && (
                          <span className="w-2 h-2 rounded-full bg-indigo-600 block"></span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Target Geographic Footprint
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {(["local", "national", "global"] as const).map((lv) => (
                      <button
                        key={lv}
                        type="button"
                        onClick={() => setScale(lv)}
                        className={`flex flex-col items-center justify-center p-4 rounded-xl border text-center transition ${
                          scale === lv
                            ? "border-indigo-600 bg-indigo-50/50 text-indigo-950"
                            : "border-slate-200 hover:border-slate-300 text-slate-600 hover:bg-slate-50"
                        }`}
                        id={`geography-scale-${lv}`}
                      >
                        <Globe className={`w-5 h-5 mb-1 ${scale === lv ? "text-indigo-600" : "text-slate-400"}`} />
                        <span className="text-xs font-semibold uppercase tracking-wider capitalize">{lv}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: BUSINESS TYPE & CUSTOM DETAILS */}
          {step === 4 && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-start gap-2.5">
                <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-950 font-sans tracking-tight">
                    Business Model Format & Ideas Grounding
                  </h2>
                  <p className="text-sm text-slate-500">
                    Select your preferred starting layout, then sketch any custom requirements.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Business Model Type
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {PRESET_TYPES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setType(t)}
                        className={`p-2.5 rounded-xl border text-center text-xs font-semibold transition truncate ${
                          type === t
                            ? "border-indigo-600 bg-indigo-50/50 text-indigo-950"
                            : "border-slate-150 hover:border-slate-350 text-slate-600 hover:bg-slate-50"
                        }`}
                        id={`type-preset-${t.replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Special Niche Request, Blocker, or Context (Optional)
                    </label>
                    <span className="text-[10px] text-slate-400 font-mono">Max 250 chars</span>
                  </div>
                  <textarea
                    rows={3}
                    maxLength={250}
                    placeholder="e.g., 'I want to help small organic farms cut food waste' or 'Must leverage WhatsApp automation because my clients are offline.'"
                    value={customContext}
                    onChange={(e) => setCustomContext(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 text-slate-800 text-sm font-sans"
                    id="custom-context-textarea"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ACTIONS FOOTER */}
          <div className="flex items-center justify-between pt-6 border-t border-slate-100">
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-800 px-4 py-2 rounded-xl transition"
                id="onboarding-back-btn"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            ) : (
              <div></div>
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={step === 1 && !industry}
                className="flex items-center gap-1.5 text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white px-5 py-2.5 rounded-xl transition shadow-sm"
                id="onboarding-next-btn"
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={isGenerating || !industry || !budget || !type}
                className="flex items-center gap-2 text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl transition shadow-md disabled:bg-emerald-800/10 disabled:text-emerald-300"
                id="onboarding-generate-btn"
              >
                {isGenerating ? "Analyzing & Generating 10 Ideas..." : "Generate 10 Investor-ready Ideas"}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
