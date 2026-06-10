/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { StartupIdea } from "../types";
import { Gauge, Zap, Award, DollarSign, Clock, CheckCircle2, Cpu, BarChart2 } from "lucide-react";

interface BentoGridIdeasProps {
  ideas: StartupIdea[];
  onSelectIdea: (idea: StartupIdea) => void;
  selectedIdea: StartupIdea | null;
}

export default function BentoGridIdeas({ ideas, onSelectIdea, selectedIdea }: BentoGridIdeasProps) {
  const [filterType, setFilterType] = useState<"all" | "easiest" | "lowest-cost" | "fastest" | "profit" | "ai">("all");

  // Rank ideas from highest to lowest potential based on (scalabilityScore + successProbability)
  const sortedIdeas = useMemo(() => {
    return [...ideas].sort((a, b) => {
      const scoreA = a.scalabilityScore + a.successProbability;
      const scoreB = b.scalabilityScore + b.successProbability;
      return scoreB - scoreA;
    });
  }, [ideas]);

  // Programmatically identify the highlight indexes to show high-quality dynamic badges
  const statsMapping = useMemo(() => {
    if (sortedIdeas.length === 0) return { easiest: "", lowestCost: "", fastest: "", profit: "", ai: "" };

    // Easiest to Start matches highest success probability
    const easiest = [...sortedIdeas].sort((a, b) => b.successProbability - a.successProbability)[0]?.id;

    // Lowest Cost - parse approximate cost numbers (e.g. $500, $2000, $10000) or take a low cost
    const lowestCost = [...sortedIdeas].sort((a, b) => {
      const getNum = (str: string) => parseInt(str.replace(/[^\d]/g, "")) || 999999;
      return getNum(a.estimatedCost) - getNum(b.estimatedCost);
    })[0]?.id;

    // Fastest to Launch - lowest weeks count
    const fastest = [...sortedIdeas].sort((a, b) => {
      const getNum = (str: string) => parseInt(str.replace(/[^\d]/g, "")) || 52;
      return getNum(a.timeToBuild) - getNum(b.timeToBuild);
    })[0]?.id;

    // Highest Profit Potential matches highest scalabilityScore
    const profit = [...sortedIdeas].sort((a, b) => b.scalabilityScore - a.scalabilityScore)[0]?.id;

    // Best AI matches idea that mentions AI or ML, otherwise first
    const aiCandidates = sortedIdeas.filter(
      (id) =>
        id.techStack.some((tech) => tech.toLowerCase().includes("ai") || tech.toLowerCase().includes("gpt") || tech.toLowerCase().includes("llm") || tech.toLowerCase().includes("machine learning")) ||
        id.name.toLowerCase().includes("ai") ||
        id.description.toLowerCase().includes("ai")
    );
    const ai = aiCandidates.length > 0 ? aiCandidates[0].id : sortedIdeas[0]?.id;

    return { easiest, lowestCost, fastest, profit, ai };
  }, [sortedIdeas]);

  const filteredIdeas = useMemo(() => {
    if (filterType === "all") return sortedIdeas;
    if (filterType === "easiest") return sortedIdeas.filter((i) => i.id === statsMapping.easiest);
    if (filterType === "lowest-cost") return sortedIdeas.filter((i) => i.id === statsMapping.lowestCost);
    if (filterType === "fastest") return sortedIdeas.filter((i) => i.id === statsMapping.fastest);
    if (filterType === "profit") return sortedIdeas.filter((i) => i.id === statsMapping.profit);
    if (filterType === "ai") return sortedIdeas.filter((i) => i.id === statsMapping.ai);
    return sortedIdeas;
  }, [sortedIdeas, filterType, statsMapping]);

  return (
    <div className="space-y-6" id="bento-grid-ideas-container">
      {/* Category Highlighter Tabs */}
      <div className="bg-slate-50 p-2 rounded-xl border border-slate-100 flex flex-wrap gap-1.5 justify-center md:justify-start">
        <button
          onClick={() => setFilterType("all")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
            filterType === "all" ? "bg-slate-900 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100"
          }`}
          id="tab-filter-all"
        >
          All Ranked Ideas ({sortedIdeas.length})
        </button>
        <button
          onClick={() => setFilterType("easiest")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition ${
            filterType === "easiest" ? "bg-indigo-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100"
          }`}
          id="tab-filter-easiest"
        >
          <Award className="w-3.5 h-3.5" />
          Easiest to Start
        </button>
        <button
          onClick={() => setFilterType("lowest-cost")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition ${
            filterType === "lowest-cost" ? "bg-emerald-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100"
          }`}
          id="tab-filter-lowest"
        >
          <DollarSign className="w-3.5 h-3.5" />
          Lowest Cost
        </button>
        <button
          onClick={() => setFilterType("fastest")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition ${
            filterType === "fastest" ? "bg-sky-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100"
          }`}
          id="tab-filter-fastest"
        >
          <Clock className="w-3.5 h-3.5" />
          Fastest to Launch
        </button>
        <button
          onClick={() => setFilterType("profit")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition ${
            filterType === "profit" ? "bg-amber-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100"
          }`}
          id="tab-filter-profit"
        >
          <BarChart2 className="w-3.5 h-3.5" />
          Highest Profit
        </button>
        <button
          onClick={() => setFilterType("ai")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition ${
            filterType === "ai" ? "bg-fuchsia-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100"
          }`}
          id="tab-filter-ai"
        >
          <Cpu className="w-3.5 h-3.5" />
          Best AI-Based
        </button>
      </div>

      {/* Grid of Bento Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredIdeas.map((idea, index) => {
          const isSelected = selectedIdea?.id === idea.id;
          const globalRank = sortedIdeas.findIndex((i) => i.id === idea.id) + 1;

          // Identify applicable badges
          const isEasiest = idea.id === statsMapping.easiest;
          const isLowestCost = idea.id === statsMapping.lowestCost;
          const isFastest = idea.id === statsMapping.fastest;
          const isProfit = idea.id === statsMapping.profit;
          const isAI = idea.id === statsMapping.ai;

          return (
            <div
              key={idea.id}
              onClick={() => onSelectIdea(idea)}
              className={`group flex flex-col justify-between rounded-2xl p-6 border transition-all duration-300 cursor-pointer ${
                isSelected
                  ? "bg-slate-50 border-indigo-600 ring-2 ring-indigo-600/15"
                  : "bg-white border-slate-200 hover:border-slate-300 hover:shadow-lg hover:-translate-y-0.5"
              }`}
              id={`bento-idea-card-${idea.id}`}
            >
              <div>
                {/* Badges/Rank info */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-extrabold font-mono">
                      #{globalRank}
                    </span>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                      RANK POTENTIAL
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {isEasiest && (
                      <span className="bg-indigo-50 text-indigo-700 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-indigo-100">
                        EASIEST TO START
                      </span>
                    )}
                    {isLowestCost && (
                      <span className="bg-emerald-50 text-emerald-700 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-emerald-100">
                        LOWEST COST
                      </span>
                    )}
                    {isFastest && (
                      <span className="bg-sky-50 text-sky-700 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-sky-100">
                        FASTEST LAUNCH
                      </span>
                    )}
                    {isProfit && (
                      <span className="bg-amber-50 text-amber-700 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-amber-100">
                        HIGH PROFIT
                      </span>
                    )}
                    {isAI && (
                      <span className="bg-fuchsia-50 text-fuchsia-700 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-fuchsia-100">
                        BEST AI IDEA
                      </span>
                    )}
                  </div>
                </div>

                {/* Name & Headline */}
                <h3 className="text-lg font-bold text-slate-950 font-sans tracking-tight mb-1.5 group-hover:text-indigo-600 transition">
                  {idea.name}
                </h3>
                <p className="text-xs text-indigo-950/70 font-semibold mb-3">
                  {idea.description}
                </p>

                {/* Problem Statement */}
                <div className="mb-3 bg-red-50/40 p-2.5 rounded-lg border border-red-100/50">
                  <span className="text-[10px] font-extrabold text-red-700 block uppercase mb-0.5">
                    😖 THE PAIN POINT
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {idea.problem}
                  </p>
                </div>

                {/* Solution Statement */}
                <div className="mb-4 bg-emerald-50/40 p-2.5 rounded-lg border border-emerald-100/50">
                  <span className="text-[10px] font-extrabold text-emerald-700 block uppercase mb-0.5">
                    💡 THE PROPOSAL
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {idea.solution}
                  </p>
                </div>

                {/* Core Parameters block */}
                <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
                  <div className="bg-slate-50 p-2 rounded-lg">
                    <span className="text-slate-400 text-[10px] block font-medium">TARGET CUSTOMER</span>
                    <span className="font-semibold text-slate-800 line-clamp-1">{idea.targetCustomers}</span>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-lg">
                    <span className="text-slate-400 text-[10px] block font-medium">REVENUE ENGINE</span>
                    <span className="font-semibold text-slate-800 line-clamp-1">{idea.revenueModel}</span>
                  </div>
                </div>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {idea.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[10px] font-medium font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Gauges & Costs Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider block">MVP Capital</span>
                    <span className="font-extrabold text-emerald-600 font-mono text-xs">{idea.estimatedCost}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider block">Est. Built</span>
                    <span className="font-extrabold text-slate-800 font-mono text-xs">{idea.timeToBuild}</span>
                  </div>
                </div>

                {/* Scalability and Success Rates */}
                <div className="flex items-center gap-3">
                  <div className="text-center">
                    <span className="text-[9px] text-slate-400 block font-bold leading-none mb-1">SCALABILITY</span>
                    <div className="inline-flex items-center justify-center p-1 bg-slate-50 rounded-lg">
                      <Zap className="w-3 h-3 text-amber-500 mr-0.5" />
                      <span className="text-xs font-extrabold text-slate-700 font-mono">{idea.scalabilityScore}/10</span>
                    </div>
                  </div>

                  <div className="text-center">
                    <span className="text-[9px] text-slate-400 block font-bold leading-none mb-1">SURVIVAL</span>
                    <div className="inline-flex items-center justify-center p-1 bg-slate-50 rounded-lg">
                      <Gauge className="w-3 h-3 text-indigo-500 mr-0.5" />
                      <span className="text-xs font-extrabold text-slate-700 font-mono">{idea.successProbability}/10</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Call to action element overlay */}
              <div className="mt-4 flex items-center justify-between text-xs text-indigo-600 font-bold group-hover:underline">
                <span>Configure & Explore Business Plan</span>
                <CheckCircle2 className={`w-4 h-4 ${isSelected ? "text-indigo-600 fill-indigo-100" : "text-slate-300"}`} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
