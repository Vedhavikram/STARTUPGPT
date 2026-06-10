/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { DeepDivePlan } from "../types";
import { Checklist, CheckSquare, Square, Calendar, Target, DollarSign, AlertOctagon, CheckCircle, Copy, Check } from "lucide-react";

interface LaunchPlanRoadmapProps {
  plan: DeepDivePlan;
}

export default function LaunchPlanRoadmap({ plan }: LaunchPlanRoadmapProps) {
  const [activeTab, setActiveTab] = useState<"checklist" | "roadmap" | "marketing" | "pricing" | "risks">("checklist");
  const [checkedDays, setCheckedDays] = useState<number[]>([]);
  const [copied, setCopied] = useState<boolean>(false);

  const toggleDay = (day: number) => {
    if (checkedDays.includes(day)) {
      setCheckedDays(checkedDays.filter((d) => d !== day));
    } else {
      setCheckedDays([...checkedDays, day]);
    }
  };

  const handleCopyPitch = () => {
    if (plan.marketingStrategy.sampleOutreachTemplate) {
      navigator.clipboard.writeText(plan.marketingStrategy.sampleOutreachTemplate);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden" id="launch-plan-container">
      {/* Tab Selectors */}
      <div className="bg-slate-50 border-b border-slate-100 flex flex-wrap" id="launch-plan-tabs">
        <button
          onClick={() => setActiveTab("checklist")}
          className={`px-5 py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition flex items-center gap-1.5 ${
            activeTab === "checklist" ? "border-indigo-600 text-indigo-700 bg-white" : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
          id="launch-tab-30day"
        >
          <CheckSquare className="w-4 h-4" />
          30-Day Launch Plan
        </button>
        <button
          onClick={() => setActiveTab("roadmap")}
          className={`px-5 py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition flex items-center gap-1.5 ${
            activeTab === "roadmap" ? "border-indigo-600 text-indigo-700 bg-white" : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
          id="launch-tab-roadmap"
        >
          <Calendar className="w-4 h-4" />
          MVP Roadmap
        </button>
        <button
          onClick={() => setActiveTab("marketing")}
          className={`px-5 py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition flex items-center gap-1.5 ${
            activeTab === "marketing" ? "border-indigo-600 text-indigo-700 bg-white" : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
          id="launch-tab-marketing"
        >
          <Target className="w-4 h-4" />
          Marketing & Acquisition
        </button>
        <button
          onClick={() => setActiveTab("pricing")}
          className={`px-5 py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition flex items-center gap-1.5 ${
            activeTab === "pricing" ? "border-indigo-600 text-indigo-700 bg-white" : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
          id="launch-tab-monetization"
        >
          <DollarSign className="w-4 h-4" />
          Monetization Strategy
        </button>
        <button
          onClick={() => setActiveTab("risks")}
          className={`px-5 py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition flex items-center gap-1.5 ${
            activeTab === "risks" ? "border-indigo-600 text-indigo-700 bg-white" : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
          id="launch-tab-risks"
        >
          <AlertOctagon className="w-4 h-4" />
          Risks & Mitigation
        </button>
      </div>

      <div className="p-6">
        {/* TAB 1: 30-DAY LAUNCH PLAN CHECKLIST */}
        {activeTab === "checklist" && (
          <div className="space-y-4 animate-fadeIn" id="tab-content-checklist">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-sm font-bold text-slate-900">Step-by-Step Launch Timeline</h4>
                <p className="text-xs text-slate-500">Day 1 to launch day 30 actions formulated by your VC board.</p>
              </div>
              <span className="text-xs font-mono bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full font-bold">
                {checkedDays.length} / {plan.launchPlan.length} COMPLETED
              </span>
            </div>

            <div className="space-y-3">
              {plan.launchPlan.map((step) => {
                const isChecked = checkedDays.includes(step.day);
                return (
                  <div
                    key={step.day}
                    onClick={() => toggleDay(step.day)}
                    className={`flex items-start gap-4 p-4 rounded-xl border transition cursor-pointer select-none ${
                      isChecked ? "bg-slate-50 border-slate-200" : "bg-white border-slate-150 hover:border-slate-350"
                    }`}
                  >
                    <button type="button" className="mt-0.5 text-indigo-600 flex-shrink-0 focus:outline-none">
                      {isChecked ? (
                        <CheckCircle className="w-5 h-5 text-emerald-500 fill-emerald-50" />
                      ) : (
                        <div className="w-5 h-5 rounded border border-slate-300 hover:border-slate-400"></div>
                      )}
                    </button>

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-extrabold text-slate-900 font-mono bg-slate-100 px-2 py-0.5 rounded">
                          DAY {step.day}
                        </span>
                        <span
                          className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${
                            step.category === "Product"
                              ? "bg-sky-50 text-sky-700 border-sky-100"
                              : step.category === "Marketing"
                              ? "bg-purple-50 text-purple-700 border-purple-100"
                              : step.category === "Strategy"
                              ? "bg-amber-50 text-amber-700 border-amber-100"
                              : "bg-red-50 text-red-700 border-red-100"
                          }`}
                        >
                          {step.category}
                        </span>
                      </div>
                      <h5 className={`text-xs font-bold text-slate-900 ${isChecked ? "line-through text-slate-400" : ""}`}>
                        {step.task}
                      </h5>
                      <p className={`text-xs mt-1 leading-relaxed ${isChecked ? "text-slate-400" : "text-slate-600"}`}>
                        {step.details}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: MVP ROADMAP TIMELINE */}
        {activeTab === "roadmap" && (
          <div className="space-y-6 animate-fadeIn" id="tab-content-roadmap">
            <div>
              <h4 className="text-sm font-bold text-slate-900">Weekly Coding & Engineering Deliverables</h4>
              <p className="text-xs text-slate-500">Milestones required to launch a clean functional product without scope creep.</p>
            </div>

            <div className="relative border-l-2 border-slate-100 pl-6 ml-3 space-y-6">
              {plan.mvpRoadmap.map((milestone, idx) => (
                <div key={idx} className="relative">
                  {/* Point icon */}
                  <span className="absolute -left-[31px] top-1 bg-white border-2 border-indigo-600 rounded-full w-4.5 h-4.5 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span>
                  </span>

                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-150">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-indigo-600 tracking-wider">
                          {milestone.duration}
                        </span>
                        <h5 className="text-xs font-extrabold text-slate-900 leading-tight">
                          {milestone.title}
                        </h5>
                      </div>
                      <span className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full">
                        {milestone.phase}
                      </span>
                    </div>

                    <div className="mt-3">
                      <span className="text-[9px] font-extrabold text-slate-400 block uppercase tracking-wider mb-1.5">
                        Core Deliverables List
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {milestone.deliverables.map((del, dIdx) => (
                          <div key={dIdx} className="flex items-center gap-1.5 text-xs text-slate-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0"></span>
                            <span>{del}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: MARKETING & CAC */}
        {activeTab === "marketing" && (
          <div className="space-y-6 animate-fadeIn" id="tab-content-marketing">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <span className="text-[10px] font-extrabold text-slate-400 block uppercase tracking-wider">Acquisition Budget (CAC)</span>
                <span className="text-lg font-black text-indigo-700 font-mono mt-1 block">
                  {plan.marketingStrategy.targetCAC}
                </span>
                <p className="text-[10px] text-slate-500 mt-1">Estimated Customer Acquisition Cost for early organic and cold outbound tracks.</p>
              </div>

              <div className="md:col-span-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <span className="text-[10px] font-extrabold text-slate-400 block uppercase tracking-wider">High Priority Channels</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {plan.marketingStrategy.channels.map((chan, i) => (
                    <span key={i} className="text-xs font-bold text-slate-700 bg-white border border-slate-200 px-3 py-1 rounded-lg">
                      📣 {chan}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h5 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 mb-2">Acquisition Roadmap</h5>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 border border-slate-100 rounded-xl leading-relaxed">
                {plan.marketingStrategy.acquisitionPlan}
              </p>
            </div>

            {/* Outreach Pitch Canvas */}
            {plan.marketingStrategy.sampleOutreachTemplate && (
              <div className="bg-slate-900 rounded-xl p-5 text-slate-200 border border-slate-850">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                    📬 High Converting Outbound Pitch
                  </span>
                  <button
                    onClick={handleCopyPitch}
                    className="flex items-center gap-1 text-[10px] font-bold bg-white/10 hover:bg-white/20 text-white rounded bg-slate-800 px-2.5 py-1.5 transition"
                    id="copy-pitch-btn"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        Copied Pitch!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        Copy Template
                      </>
                    )}
                  </button>
                </div>
                <pre className="text-xs font-mono whitespace-pre-wrap leading-relaxed text-slate-300 bg-slate-950 p-4 rounded-lg overflow-x-auto max-h-60 border border-white/5">
                  {plan.marketingStrategy.sampleOutreachTemplate}
                </pre>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: PRICING & MONETIZATION TIERS */}
        {activeTab === "pricing" && (
          <div className="space-y-6 animate-fadeIn" id="tab-content-pricing">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-slate-900 font-sans tracking-tight">Structured Monetization Strategy</h4>
                <p className="text-xs text-slate-500">Tiered packages and billing configurations proposed for scaling.</p>
              </div>
              <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-100">
                🔄 {plan.monetizationStrategy.billingFrequency}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              {plan.monetizationStrategy.pricingTiers.map((tier, i) => (
                <div
                  key={i}
                  className={`rounded-xl border p-5 flex flex-col justify-between ${
                    tier.tier.toLowerCase().includes("pro") || tier.tier.toLowerCase().includes("founder")
                      ? "border-indigo-600 bg-indigo-50/15 p-6 ring-1 ring-indigo-600/30 shadow-md relative"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  {tier.tier.toLowerCase().includes("pro") && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-indigo-600 text-white font-extrabold text-[9px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      RECOMMENDED
                    </span>
                  )}
                  <div>
                    <h5 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider mb-1">{tier.tier}</h5>
                    <span className="text-xl font-black text-slate-900 font-mono block mb-4">{tier.price}</span>

                    <ul className="space-y-2 mb-6">
                      {tier.features.map((feat, fIdx) => (
                        <li key={fIdx} className="text-xs text-slate-650 flex items-start gap-1.5 leading-relaxed">
                          <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Upsell strategies */}
            {plan.monetizationStrategy.upsellOpportunities && (
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 mt-4">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-2">Expansion Revenue Opportunities</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {plan.monetizationStrategy.upsellOpportunities.map((op, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
                      <span className="text-amber-500 font-bold">⚡</span>
                      <span>{op}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: RISKS AND MITIGATIONS */}
        {activeTab === "risks" && (
          <div className="space-y-6 animate-fadeIn" id="tab-content-risks">
            <div>
              <h4 className="text-sm font-bold text-slate-900 font-sans tracking-tight">Threat Matrix & Contingencies</h4>
              <p className="text-xs text-slate-500">Anticipate critical project bottlenecks, and follow vetted mitigations.</p>
            </div>

            <div className="space-y-3">
              {plan.risksAndMitigation.map((item, idx) => (
                <div key={idx} className="bg-slate-50 rounded-xl border border-slate-200 p-4">
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <h5 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <span className="text-slate-400 font-mono">#{idx + 1}</span>
                      {item.risk}
                    </h5>
                    <span
                      className={`text-[9px] font-extrabold uppercase px-2.5 py-0.5 rounded border ${
                        item.severity === "High"
                          ? "bg-red-50 text-red-700 border-red-100"
                          : item.severity === "Medium"
                          ? "bg-amber-50 text-amber-700 border-amber-100"
                          : "bg-emerald-50 text-emerald-700 border-emerald-100"
                      }`}
                    >
                      {item.severity} Risk
                    </span>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-slate-150 flex items-start gap-2 text-xs text-slate-700">
                    <span className="text-emerald-600 font-extrabold">🛡️ Action:</span>
                    <span className="leading-relaxed">{item.mitigation}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
