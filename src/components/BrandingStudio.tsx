/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { BrandingConcepts } from "../types";
import { Globe, Copy, Check, Palette, Sparkles, Compass } from "lucide-react";

interface BrandingStudioProps {
  branding: BrandingConcepts;
}

export default function BrandingStudio({ branding }: BrandingStudioProps) {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 1500);
  };

  return (
    <div className="space-y-6" id="branding-studio-root">
      {/* Domains Candidate Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="border-b border-slate-100 pb-3 mb-4">
          <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5 font-sans tracking-tight">
            <Globe className="w-4 h-4 text-indigo-600" />
            Vetted Domain Name Assets
          </h4>
          <p className="text-xs text-slate-500">Premium domain configurations recommended for SEO search indexing authority.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {branding.domainNames.map((item, idx) => {
            const fullDomain = `${item.domain}${item.suffix}`;
            return (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-150 p-4 rounded-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                      SUFFIX {item.suffix}
                    </span>
                    <button
                      onClick={() => handleCopy(fullDomain)}
                      className="text-slate-400 hover:text-slate-600 transition"
                      id={`copy-domain-btn-${idx}`}
                    >
                      {copiedText === fullDomain ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                  <h5 className="font-mono text-sm font-black text-slate-900 mt-2">{fullDomain}</h5>
                  <p className="text-xs text-slate-650 mt-2 leading-relaxed">{item.explanation}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Alternative Names & Taglines Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Brand Names option card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="border-b border-slate-100 pb-3 mb-4">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5 font-sans tracking-tight">
              <Compass className="w-4 h-4 text-indigo-600" />
              Alternative Brand Identities
            </h4>
            <p className="text-xs text-slate-500">Vibe options matching your project's technology core.</p>
          </div>

          <div className="space-y-3">
            {branding.brandNames.map((name, idx) => (
              <div
                key={idx}
                onClick={() => handleCopy(name)}
                className="flex justify-between items-center p-3 bg-slate-50 hover:bg-indigo-55/15 hover:border-indigo-200 border border-slate-150 rounded-xl transition cursor-pointer group"
              >
                <span className="font-sans font-extrabold text-slate-900 text-xs">
                  🚀 {name}
                </span>

                <span className="text-[10px] text-slate-400 group-hover:text-indigo-600 font-semibold flex items-center gap-1 transition">
                  {copiedText === name ? "Copied" : "Copy Name"}
                  <Copy className="w-3 h-3" />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Taglines Option Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="border-b border-slate-100 pb-3 mb-4">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5 font-sans tracking-tight">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              Slogans & Taglines
            </h4>
            <p className="text-xs text-slate-500">Copywriting vectors designed for high-conversion landing pages.</p>
          </div>

          <div className="space-y-3">
            {branding.taglines.map((tagline, idx) => (
              <div
                key={idx}
                onClick={() => handleCopy(tagline)}
                className="flex justify-between items-center p-3 bg-slate-50 hover:bg-indigo-55/15 hover:border-indigo-200 border border-slate-150 rounded-xl transition cursor-pointer group"
              >
                <span className="text-xs font-medium text-slate-800 leading-relaxed max-w-[80%] italic">
                  "{tagline}"
                </span>

                <span className="text-[10px] text-slate-400 group-hover:text-indigo-600 font-semibold flex items-center gap-1 transition">
                  {copiedText === tagline ? "Copied" : "Copy slogan"}
                  <Copy className="w-3 h-3" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Corporate Logo Concepts */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="border-b border-slate-100 pb-3 mb-4 flex items-center gap-1.5">
          <Palette className="w-4 h-4 text-indigo-600" />
          <div>
            <h4 className="text-sm font-bold text-slate-900 font-sans tracking-tight">Creative Logo & Vector Concepts</h4>
            <p className="text-xs text-slate-500">Styling direction sheets prepared for design agencies or AI generation models.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {branding.logoConcepts.map((logo, idx) => (
            <div
              key={idx}
              className="bg-slate-50 rounded-xl p-5 border border-slate-150 flex flex-col justify-between"
            >
              <div>
                <span className="text-[9px] font-extrabold uppercase bg-slate-200 text-slate-700 px-2 py-0.5 rounded tracking-wide font-mono">
                  STYLE DIRECTION: {logo.style}
                </span>

                <h5 className="font-bold text-slate-900 text-xs mt-3">Visual Elements</h5>
                <p className="text-xs text-slate-700 leading-relaxed mt-1">🌿 {logo.visualElements}</p>

                <h5 className="font-bold text-slate-900 text-xs mt-3">Color Code Presets</h5>
                <p className="text-xs text-indigo-700 leading-relaxed font-mono mt-1 font-semibold">{logo.colors}</p>
              </div>

              <div className="border-t border-slate-200 pt-3.5 mt-4 text-xs text-slate-600 leading-relaxed italic bg-white p-3 rounded-lg border border-slate-100">
                "{logo.description}"
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
