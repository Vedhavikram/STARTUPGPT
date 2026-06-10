/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BusinessModelCanvas } from "../types";
import { Users, Play, Draftyz, Key, Gift, Heart, Send, Users2, Shield, CreditCard, Layers } from "lucide-react";

interface BusinessCanvasProps {
  canvas: BusinessModelCanvas;
}

export default function BusinessCanvas({ canvas }: BusinessCanvasProps) {
  return (
    <div className="space-y-6" id="business-model-canvas-root">
      {/* Introduction Banner */}
      <div className="bg-gradient-to-r from-slate-100 to-slate-200/50 p-4 rounded-xl border border-slate-200">
        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest flex items-center gap-1">
          <Layers className="w-3.5 h-3.5 text-indigo-600" />
          The Lean Business Model Canvas
        </h4>
        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
          Standardized VC framework to analyze structural unit economics, operational constraints, and distribution assets of your concept.
        </p>
      </div>

      {/* Responsive Canvas Grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Box 1: Key Partners */}
        <div className="md:col-span-1 bg-white p-4 rounded-xl border border-slate-200 flex flex-col justify-between" id="canvas-partners">
          <div>
            <div className="flex items-center gap-1.5 text-indigo-700 mb-2">
              <Users className="w-4 h-4" />
              <h5 className="text-xs font-extrabold uppercase tracking-wider">Key Partners</h5>
            </div>
            <p className="text-[10px] text-slate-400 mb-3 block leading-tight">
              Ecosystem networks, third-party code, or integrations.
            </p>
            <ul className="space-y-2">
              {canvas.keyPartners.map((item, i) => (
                <li key={i} className="text-xs text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100 font-sans leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Column 2: Key Activities & Key Resources */}
        <div className="md:col-span-1 flex flex-col gap-4">
          {/* Key Activities */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 flex-1" id="canvas-activities">
            <div className="flex items-center gap-1.5 text-indigo-700 mb-2">
              <Play className="w-4 h-4" />
              <h5 className="text-xs font-extrabold uppercase tracking-wider">Key Activities</h5>
            </div>
            <p className="text-[10px] text-slate-400 mb-3 block leading-tight">
              Core daily tasks to solve customer needs.
            </p>
            <ul className="space-y-2">
              {canvas.keyActivities.map((item, i) => (
                <li key={i} className="text-xs text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100 leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Key Resources */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 flex-1" id="canvas-resources">
            <div className="flex items-center gap-1.5 text-indigo-700 mb-2">
              <Key className="w-4 h-4" />
              <h5 className="text-xs font-extrabold uppercase tracking-wider">Key Resources</h5>
            </div>
            <p className="text-[10px] text-slate-400 mb-3 block leading-tight">
              Critical IP assets, engineers, or cash resources.
            </p>
            <ul className="space-y-2">
              {canvas.keyResources.map((item, i) => (
                <li key={i} className="text-xs text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100 leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Box 3: Value Propositions */}
        <div className="md:col-span-1 bg-gradient-to-b from-indigo-50/50 to-white p-4 rounded-xl border border-indigo-200/80 flex flex-col justify-between" id="canvas-proposition">
          <div>
            <div className="flex items-center gap-1.5 text-indigo-800 mb-2">
              <Gift className="w-4 h-4 text-indigo-600" />
              <h5 className="text-xs font-extrabold uppercase tracking-wider">Value Propositions</h5>
            </div>
            <p className="text-[10px] text-indigo-950/40 mb-3 block leading-tight">
              Why customers pick you over alternatives.
            </p>
            <ul className="space-y-2">
              {canvas.valuePropositions.map((item, i) => (
                <li key={i} className="text-xs text-indigo-950 bg-indigo-50/40 p-2 rounded-lg border border-indigo-100 font-semibold leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Column 4: Relationships & Channels */}
        <div className="md:col-span-1 flex flex-col gap-4">
          {/* Customer Relationships */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 flex-1" id="canvas-relationships">
            <div className="flex items-center gap-1.5 text-indigo-700 mb-2">
              <Heart className="w-4 h-4" />
              <h5 className="text-xs font-extrabold uppercase tracking-wider">Relationships</h5>
            </div>
            <p className="text-[10px] text-slate-400 mb-3 block leading-tight">
              Interaction, community, and support assets.
            </p>
            <ul className="space-y-2">
              {canvas.customerRelationships.map((item, i) => (
                <li key={i} className="text-xs text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100 leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Channels */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 flex-1" id="canvas-channels">
            <div className="flex items-center gap-1.5 text-indigo-700 mb-2">
              <Send className="w-4 h-4" />
              <h5 className="text-xs font-extrabold uppercase tracking-wider">Channels</h5>
            </div>
            <p className="text-[10px] text-slate-400 mb-3 block leading-tight">
              Marketing outreach, distribution & sales conduits.
            </p>
            <ul className="space-y-2">
              {canvas.channels.map((item, i) => (
                <li key={i} className="text-xs text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100 leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Box 5: Customer Segments */}
        <div className="md:col-span-1 bg-white p-4 rounded-xl border border-slate-200 flex flex-col justify-between" id="canvas-segments">
          <div>
            <div className="flex items-center gap-1.5 text-indigo-700 mb-2">
              <Users2 className="w-4 h-4" />
              <h5 className="text-xs font-extrabold uppercase tracking-wider">Customer Segments</h5>
            </div>
            <p className="text-[10px] text-slate-400 mb-3 block leading-tight">
              The targeted demographics or business personas.
            </p>
            <ul className="space-y-2">
              {canvas.customerSegments.map((item, i) => (
                <li key={i} className="text-xs text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100 leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Row 2: Bottom costs and revenues */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Cost Structure */}
        <div className="bg-white p-5 rounded-xl border border-slate-200" id="canvas-costs">
          <div className="flex items-center gap-1.5 text-rose-700 mb-2">
            <Shield className="w-4 h-4" />
            <h5 className="text-xs font-extrabold uppercase tracking-wider">Cost Structure</h5>
          </div>
          <p className="text-[10px] text-slate-400 mb-3 block leading-tight">
            Fixed software costs, variable acquisition budgets, server load overheads, and coding assets.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {canvas.costStructure.map((item, i) => (
              <div key={i} className="text-xs text-slate-700 bg-rose-50/30 p-2.5 rounded-lg border border-rose-100/55 leading-relaxed">
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Revenue Streams */}
        <div className="bg-white p-5 rounded-xl border border-slate-200" id="canvas-revenues">
          <div className="flex items-center gap-1.5 text-emerald-700 mb-2">
            <CreditCard className="w-4 h-4" />
            <h5 className="text-xs font-extrabold uppercase tracking-wider">Revenue Streams</h5>
          </div>
          <p className="text-[10px] text-slate-400 mb-3 block leading-tight">
            How value is realized (subscriptions, transactional fees, volume brackets, licensing models).
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {canvas.revenueStreams.map((item, i) => (
              <div key={i} className="text-xs text-slate-700 bg-emerald-50/30 p-2.5 rounded-lg border border-emerald-100/55 leading-semibold leading-relaxed">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
