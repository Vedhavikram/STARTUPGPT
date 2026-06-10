/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { ValidationReport, StartupIdea } from "../types";
import { ShieldCheck, TrendingUp, AlertTriangle, Lightbulb, TrendingDown, RefreshCw, BarChart, Percent, DollarSign } from "lucide-react";

interface ValidationSuiteProps {
  report: ValidationReport;
  idea: StartupIdea;
}

export default function ValidationSuite({ report, idea }: ValidationSuiteProps) {
  // Financial Calculator Sliders State
  const [targetUsers, setTargetUsers] = useState<number>(500);
  const [monthlyPrice, setMonthlyPrice] = useState<number>(29);
  const [churnRate, setChurnRate] = useState<number>(5); // 5%

  // Financial calculations
  const finances = useMemo(() => {
    const monthlyRev = targetUsers * monthlyPrice;
    const annualRev = monthlyRev * 12;

    // Estimate customer lifetimes (1 / churn)
    const avgLifetimeMonths = churnRate > 0 ? 100 / churnRate : 36;
    const customerLifetimeValue = monthlyPrice * avgLifetimeMonths;

    // Parse the setup cost number
    const setupCostNum = parseInt(idea.estimatedCost.replace(/[^\d]/g, "")) || 1500;
    const monthsToBreakEven = monthlyRev > 100 ? setupCostNum / (monthlyRev * 0.9) : 12; // assuming 10% margins cost

    return {
      monthlyRev,
      annualRev,
      clv: Math.round(customerLifetimeValue),
      monthsToBreakEven: parseFloat(monthsToBreakEven.toFixed(1)),
      setupCostNum,
    };
  }, [targetUsers, monthlyPrice, churnRate, idea.estimatedCost]);

  return (
    <div className="space-y-8" id="validation-suite-root">
      {/* SECTION 1: INVESTOR SCORECARD */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-850 shadow-md">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs uppercase font-extrabold text-indigo-400 tracking-wider">Y COMBINATOR / VENTURE SCORECARD</span>
            <h3 className="text-lg font-bold font-sans tracking-tight">Venture Attractiveness & Demo-Day Readiness</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans max-w-xl">
              An expert investment analysis assessing market entry velocity, barriers to reproduction, and scalability factors.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-800 p-4 rounded-xl border border-slate-750 flex-shrink-0">
            <div className="text-center">
              <span className="text-[10px] text-slate-400 block font-bold leading-none mb-1">SCORE</span>
              <span className="text-3xl font-black text-indigo-400 font-mono">{report.investorScore}</span>
              <span className="text-slate-500 font-mono text-[10px]">/100</span>
            </div>
            <div className="h-10 w-[1px] bg-slate-750"></div>
            <div>
              <span className="text-[10px] text-slate-400 block font-bold leading-none mb-1">RATING</span>
              <span className="text-xs font-black text-emerald-400 uppercase tracking-widest block mt-0.5">
                {report.investorScore >= 80 ? "SERIES-A POTENTIAL" : report.investorScore >= 60 ? "PRE-SEED STAGE" : "SERVICE SECTOR"}
              </span>
            </div>
          </div>
        </div>

        {/* Board Partner Feedback Text */}
        <div className="mt-6 border-t border-slate-800 pt-5 space-y-2">
          <h4 className="text-xs font-extrabold uppercase tracking-widest text-indigo-300">Investment Partner Memo</h4>
          <p className="text-xs font-mono text-slate-300 leading-relaxed bg-slate-950 p-4 rounded-lg border border-white/5">
            "{report.investorFeedback}"
          </p>
        </div>
      </div>

      {/* SECTION 2: SWOT ANALYSIS QUADRANT */}
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-bold text-slate-900 font-sans tracking-tight">Structured SWOT Matrix</h4>
          <p className="text-xs text-slate-500">Evaluates current tactical strengths against structural dangers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="swot-grid-container">
          {/* Strengths */}
          <div className="bg-emerald-50/20 border border-emerald-100 p-5 rounded-2xl relative overflow-hidden" id="swot-strengths">
            <div className="absolute right-3.5 top-3 w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h5 className="text-sm font-extrabold text-emerald-800 uppercase tracking-wider mb-3">💪 STRENGTHS (Internal)</h5>
            <ul className="space-y-2">
              {report.swot.strengths.map((s, idx) => (
                <li key={idx} className="text-xs text-slate-700 bg-white/70 p-2 rounded-lg border border-emerald-50 leading-relaxed font-sans">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="bg-rose-50/20 border border-rose-100 p-5 rounded-2xl relative overflow-hidden" id="swot-weaknesses">
            <div className="absolute right-3.5 top-3 w-8 h-8 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-600">
              <TrendingDown className="w-5 h-5" />
            </div>
            <h5 className="text-sm font-extrabold text-rose-800 uppercase tracking-wider mb-3">⚠️ WEAKNESSES (Internal)</h5>
            <ul className="space-y-2">
              {report.swot.weaknesses.map((w, idx) => (
                <li key={idx} className="text-xs text-slate-700 bg-white/70 p-2 rounded-lg border border-rose-50 leading-relaxed font-sans">
                  {w}
                </li>
              ))}
            </ul>
          </div>

          {/* Opportunities */}
          <div className="bg-blue-50/20 border border-blue-100 p-5 rounded-2xl relative overflow-hidden" id="swot-opportunities">
            <div className="absolute right-3.5 top-3 w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-600">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h5 className="text-sm font-extrabold text-blue-800 uppercase tracking-wider mb-3">📈 OPPORTUNITIES (External)</h5>
            <ul className="space-y-2">
              {report.swot.opportunities.map((o, idx) => (
                <li key={idx} className="text-xs text-slate-700 bg-white/70 p-2 rounded-lg border border-blue-50 leading-relaxed font-sans">
                  {o}
                </li>
              ))}
            </ul>
          </div>

          {/* Threats */}
          <div className="bg-amber-50/20 border border-amber-100 p-5 rounded-2xl relative overflow-hidden" id="swot-threats">
            <div className="absolute right-3.5 top-3 w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-600">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h5 className="text-sm font-extrabold text-amber-800 uppercase tracking-wider mb-3">⚡ THREATS (External)</h5>
            <ul className="space-y-2">
              {report.swot.threats.map((t, idx) => (
                <li key={idx} className="text-xs text-slate-700 bg-white/70 p-2 rounded-lg border border-amber-50 leading-relaxed font-sans">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* SECTION 3: MOCK COMPETITORS MATRIX */}
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-bold text-slate-900 font-sans tracking-tight">Competitor & Alternative Matrix</h4>
          <p className="text-xs text-slate-500">Maps out direct commercial alternatives and strategies to exploit security/functional gaps.</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden" id="competitors-table-container">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-mono text-[9px] tracking-wider">
                <tr>
                  <th className="px-4 py-3 font-extrabold">Alternative Candidate</th>
                  <th className="px-4 py-3 font-extrabold">Features</th>
                  <th className="px-4 py-3 font-extrabold">Pricing Method</th>
                  <th className="px-4 py-3 font-extrabold">Defensive Gap to Exploit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150 text-slate-700">
                {report.competitorsAnalysis.map((comp, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-4 py-3.5 font-bold text-slate-900 font-sans">
                      ⚔ {comp.name}
                      <span className="block text-[10px] text-slate-400 font-normal mt-0.5">{comp.positioning}</span>
                    </td>
                    <td className="px-4 py-3.5 max-w-xs leading-relaxed">{comp.features}</td>
                    <td className="px-4 py-3.5 font-mono text-slate-600 font-bold">{comp.pricing}</td>
                    <td className="px-4 py-3.5 text-indigo-700 bg-indigo-50/20 max-w-xs font-medium leading-relaxed">
                      💡 {comp.weaknessToExploit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* SECTION 4: INTERACTIVE REVENUE SIMULATOR (HIGH FIDELITY EXTRA CRAFT) */}
      <div className="bg-white border-2 border-slate-200 p-6 rounded-2xl shadow-sm" id="revenue-simulator-panel">
        <div className="border-b border-slate-100 pb-4 mb-5">
          <h4 className="text-sm font-extrabold text-slate-950 font-sans tracking-tight flex items-center gap-1.5">
            <BarChart className="w-4 h-4 text-emerald-600" />
            Interactive Year-1 Revenue Projection Lab
          </h4>
          <p className="text-xs text-slate-500">
            Scale key parameters to calculate projected unit economics, break-even milestones, and annual projections.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sliders Controllers side */}
          <div className="lg:col-span-2 space-y-4">
            {/* Slider 1: Paid Users */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-150">
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-500 flex items-center gap-1">👥 Target Year-1 Paid Customers</span>
                <span className="font-extrabold text-slate-800 font-mono">{targetUsers} users</span>
              </div>
              <input
                type="range"
                min="50"
                max="2500"
                step="50"
                value={targetUsers}
                onChange={(e) => setTargetUsers(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
                id="slider-users"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
                <span>50</span>
                <span>1,250</span>
                <span>2,500</span>
              </div>
            </div>

            {/* Slider 2: Monthly Price */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-150">
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-500 flex items-center gap-1">💵 Monthly Subscription Price</span>
                <span className="font-extrabold text-slate-800 font-mono">${monthlyPrice} / mo</span>
              </div>
              <input
                type="range"
                min="9"
                max="200"
                step="5"
                value={monthlyPrice}
                onChange={(e) => setMonthlyPrice(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
                id="slider-price"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
                <span>$9</span>
                <span>$100</span>
                <span>$200</span>
              </div>
            </div>

            {/* Slider 3: Churn Rate */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-150">
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-500 flex items-center gap-1">📉 Projected Monthly Churn</span>
                <span className="font-extrabold text-slate-800 font-mono">{churnRate}% / mo</span>
              </div>
              <input
                type="range"
                min="1"
                max="20"
                step="1"
                value={churnRate}
                onChange={(e) => setChurnRate(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
                id="slider-churn"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
                <span>1% (Best-in-class)</span>
                <span>10% (Middle)</span>
                <span>20% (High risk)</span>
              </div>
            </div>
          </div>

          {/* Calculations Results Block */}
          <div className="bg-slate-900 rounded-xl p-5 text-white flex flex-col justify-between border border-slate-800" id="calc-results-block">
            <div className="space-y-4">
              <div>
                <span className="text-[10px] text-indigo-400 uppercase font-extrabold tracking-widest block header">Monthly Recur. Revenue (MRR)</span>
                <span className="text-2xl font-black text-emerald-400 font-mono block mt-1">
                  ${finances.monthlyRev.toLocaleString()}
                </span>
                <span className="text-[10px] text-slate-400 block mt-0.5">at current Year-1 target limits.</span>
              </div>

              <div>
                <span className="text-[10px] text-indigo-400 uppercase font-extrabold tracking-widest block header">Annual ARR projection</span>
                <span className="text-xl font-bold font-mono text-slate-200">
                  ${finances.annualRev.toLocaleString()}
                </span>
              </div>

              <div>
                <span className="text-[10px] text-indigo-400 uppercase font-extrabold tracking-widest block">Customer Lifetime Value (LTV)</span>
                <span className="text-xs font-bold text-slate-350 font-mono">
                  ${finances.clv} <span className="text-[10px] text-slate-500 font-normal">due to churn rates.</span>
                </span>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-4 mt-6">
              <span className="text-[10px] text-slate-400 uppercase block font-bold">Projected payback</span>
              <div className="flex items-center justify-between text-xs mt-1">
                <span className="text-slate-400 font-medium">Break-Even limit:</span>
                <span className="font-extrabold font-mono text-emerald-400">
                  {finances.monthsToBreakEven <= 0
                    ? "Instant"
                    : `${finances.monthsToBreakEven} Months`}
                </span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1 leading-tight">
                Calculated against a seed MVP cost of <span className="text-slate-300 font-bold font-mono">{idea.estimatedCost}</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
