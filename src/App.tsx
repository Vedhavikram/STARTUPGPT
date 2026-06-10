/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from "react";
import OnboardingForm from "./components/OnboardingForm";
import BentoGridIdeas from "./components/BentoGridIdeas";
import BusinessCanvas from "./components/BusinessCanvas";
import LaunchPlanRoadmap from "./components/LaunchPlanRoadmap";
import ValidationSuite from "./components/ValidationSuite";
import BrandingStudio from "./components/BrandingStudio";
import AdvisorChat from "./components/AdvisorChat";
import { FounderProfile, StartupIdea, DeepDivePlan, ValidationReport, BrandingConcepts, ChatMessage } from "./types";
import { BrainCircuit, Play, ArrowLeft, RefreshCw, Layers, ShieldAlert, Sparkles, CheckSquare, BarChart3, HelpCircle, FileText, Check } from "lucide-react";

export default function App() {
  // --- CORE STATE ---
  const [profile, setProfile] = useState<FounderProfile | null>(null);
  const [ideas, setIdeas] = useState<StartupIdea[]>([]);
  const [activeIdea, setActiveIdea] = useState<StartupIdea | null>(null);
  const [viewState, setViewState] = useState<"onboarding" | "dashboard">("onboarding");

  // --- ANALYSIS RESULTS ---
  const [detailedPlan, setDetailedPlan] = useState<DeepDivePlan | null>(null);
  const [validationReport, setValidationReport] = useState<ValidationReport | null>(null);
  const [brandingConcepts, setBrandingConcepts] = useState<BrandingConcepts | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);

  // --- SUB TABS IN DASHBOARD ---
  const [subTab, setSubTab] = useState<"canvas" | "roadmap" | "validate" | "branding" | "chat">("canvas");

  // --- LOADING STATES ---
  const [isGeneratingIdeas, setIsGeneratingIdeas] = useState(false);
  const [isLoadingDeepDive, setIsLoadingDeepDive] = useState(false);
  const [isLoadingValidation, setIsLoadingValidation] = useState(false);
  const [isLoadingBranding, setIsLoadingBranding] = useState(false);
  const [isChatSending, setIsChatSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // --- LOCAL PERSISTENCE ---
  useEffect(() => {
    try {
      const storedProfile = localStorage.getItem("sgpt_profile");
      const storedIdeas = localStorage.getItem("sgpt_ideas");
      const storedActiveIdea = localStorage.getItem("sgpt_active_idea");
      const storedPlan = localStorage.getItem("sgpt_plan");
      const storedValidation = localStorage.getItem("sgpt_validation");
      const storedBranding = localStorage.getItem("sgpt_branding");
      const storedMessages = localStorage.getItem("sgpt_messages");
      const storedView = localStorage.getItem("sgpt_view");

      if (storedProfile) setProfile(JSON.parse(storedProfile));
      if (storedIdeas) setIdeas(JSON.parse(storedIdeas));
      if (storedActiveIdea) setActiveIdea(JSON.parse(storedActiveIdea));
      if (storedPlan) setDetailedPlan(JSON.parse(storedPlan));
      if (storedValidation) setValidationReport(JSON.parse(storedValidation));
      if (storedBranding) setBrandingConcepts(JSON.parse(storedBranding));
      if (storedMessages) setChatMessages(JSON.parse(storedMessages));
      if (storedView) setViewState(storedView as "onboarding" | "dashboard");
    } catch (e) {
      console.warn("Failed to load state from localStorage:", e);
    }
  }, []);

  // Save State changes to localStorage
  const saveStateToStorage = (key: string, val: any) => {
    try {
      if (val === null) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, JSON.stringify(val));
      }
    } catch (e) {
      console.warn(`Failed to write state ${key} to storage:`, e);
    }
  };

  const handleClearWorkspace = () => {
    localStorage.clear();
    setProfile(null);
    setIdeas([]);
    setActiveIdea(null);
    setDetailedPlan(null);
    setValidationReport(null);
    setBrandingConcepts(null);
    setChatMessages([]);
    setErrorMessage(null);
    setViewState("onboarding");
  };

  // --- ACTIONS ---

  /**
   * Submit founder profile to generate 10 startup ideas
   */
  const handleOnboardingSubmit = async (p: FounderProfile) => {
    setIsGeneratingIdeas(true);
    setErrorMessage(null);
    setProfile(p);
    saveStateToStorage("sgpt_profile", p);

    try {
      const response = await fetch("/api/startup/generate-ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile: p }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Ideas generation failed on server");
      }

      const data = await response.json();
      if (data && Array.isArray(data.ideas)) {
        setIdeas(data.ideas);
        saveStateToStorage("sgpt_ideas", data.ideas);

        // Preselect the first idea (highest ranked)
        const firstIdea = data.ideas[0];
        setActiveIdea(firstIdea);
        saveStateToStorage("sgpt_active_idea", firstIdea);

        // Wipe previous analysis to prevent leakage
        setDetailedPlan(null);
        setValidationReport(null);
        setBrandingConcepts(null);
        localStorage.removeItem("sgpt_plan");
        localStorage.removeItem("sgpt_validation");
        localStorage.removeItem("sgpt_branding");

        setViewState("dashboard");
        saveStateToStorage("sgpt_view", "dashboard");

        // Dynamically fetch first analysis for top pre-selected idea
        triggerStartupDeepDive(firstIdea, p);
      } else {
        throw new Error("Invalid response format received from StartupGPT");
      }
    } catch (error: any) {
      setErrorMessage(`StartupGPT encountered a block: ${error.message || error}`);
    } finally {
      setIsGeneratingIdeas(false);
    }
  };

  /**
   * Triggers the collection of analyses for a selected idea
   */
  const triggerStartupDeepDive = async (idea: StartupIdea, pCurrent: FounderProfile | null) => {
    const activeP = pCurrent || profile;
    if (!activeP) return;

    setIsLoadingDeepDive(true);
    setIsLoadingValidation(true);
    setIsLoadingBranding(true);

    // Reset Chat messages for new context
    const initChat: ChatMessage[] = [
      {
        id: "welcome-advisor",
        role: "model",
        content: `Greetings founder! I've loaded your concept, "${idea.name}". Click around the tabs to examine your Canvas, 30-Day Launch timelines, SWOT metrics, and Pricing tiers. What strategy should we brainstorm first?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
    ];
    setChatMessages(initChat);
    saveStateToStorage("sgpt_messages", initChat);

    // Call Endpoints in Parallel
    const planPromise = fetch("/api/startup/generate-deep-dive", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idea, profile: activeP }),
    })
      .then(async (r) => {
        if (!r.ok) throw new Error("Plan builder failed");
        const res = await r.json();
        setDetailedPlan(res);
        saveStateToStorage("sgpt_plan", res);
      })
      .catch((e) => console.log("Failed planning:", e))
      .finally(() => setIsLoadingDeepDive(false));

    const validationPromise = fetch("/api/startup/validate-idea", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idea, profile: activeP }),
    })
      .then(async (r) => {
        if (!r.ok) throw new Error("Validation failed");
        const res = await r.json();
        setValidationReport(res);
        saveStateToStorage("sgpt_validation", res);
      })
      .catch((e) => console.log("Failed validation:", e))
      .finally(() => setIsLoadingValidation(false));

    const brandingPromise = fetch("/api/startup/generate-branding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idea }),
    })
      .then(async (r) => {
        if (!r.ok) throw new Error("Branding failed");
        const res = await r.json();
        setBrandingConcepts(res);
        saveStateToStorage("sgpt_branding", res);
      })
      .catch((e) => console.log("Failed branding:", e))
      .finally(() => setIsLoadingBranding(false));

    await Promise.allSettled([planPromise, validationPromise, brandingPromise]);
  };

  /**
   * User selects to dive into a different idea from their 10 ranked bento gallery
   */
  const handleSelectDifferentIdea = (idea: StartupIdea) => {
    setActiveIdea(idea);
    saveStateToStorage("sgpt_active_idea", idea);
    triggerStartupDeepDive(idea, profile);
  };

  /**
   * Handles outbound messages to the Consultant Chat
   */
  const handleSendMessageToAdvisor = async (content: string) => {
    if (isChatSending || !content.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const updatedMsgs = [...chatMessages, userMsg];
    setChatMessages(updatedMsgs);
    setIsChatSending(true);

    try {
      const response = await fetch("/api/startup/advisor-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profile,
          idea: activeIdea,
          messages: updatedMsgs,
        }),
      });

      if (!response.ok) {
        throw new Error("Chat server offline or failed");
      }

      const data = await response.json();
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: "model",
        content: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      const finalMsgs = [...updatedMsgs, botMsg];
      setChatMessages(finalMsgs);
      saveStateToStorage("sgpt_messages", finalMsgs);
    } catch (error: any) {
      console.error(error);
      const errMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: "model",
        content: `Error: ${error.message || "I had trouble talking with our backend servers. Please try again."}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setChatMessages([...updatedMsgs, errMsg]);
    } finally {
      setIsChatSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      {/* GLOBAL HEADER BAR */}
      <header className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-40 shadow-sm shrink-0">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-600 rounded-xl text-white shadow-md shadow-indigo-600/15">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-bold tracking-wider uppercase">V2.4 Enterprise</span>
              <h1 className="text-base font-black text-slate-950 font-sans tracking-tight">StartupGPT Workspace</h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {profile && (
              <button
                onClick={handleClearWorkspace}
                className="text-xs font-semibold text-rose-600 border border-transparent hover:border-rose-205 hover:bg-rose-50 px-3 py-1.5 rounded-xl transition"
                id="clear-workspace-btn"
              >
                Reset Core profile
              </button>
            )}
          </div>
        </div>
      </header>

      {/* WORKSPACE APP BODY */}
      <main className="flex-1 overflow-y-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {errorMessage && (
            <div className="mb-6 p-4 bg-rose-50 border border-rose-200 text-rose-950 rounded-xl flex items-start justify-between gap-3 animate-fadeIn">
              <div className="flex gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold font-sans">Workspace Advisory</h4>
                  <p className="text-xs text-rose-700 mt-0.5 font-sans leading-relaxed">{errorMessage}</p>
                </div>
              </div>
              <button
                onClick={() => setErrorMessage(null)}
                className="text-xs font-semibold bg-rose-100/60 hover:bg-rose-200/80 active:bg-rose-200 text-rose-900 px-2.5 py-1 rounded-lg transition"
              >
                Dismiss
              </button>
            </div>
          )}

          {viewState === "onboarding" ? (
            /* ONBOARDING FLOW PANEL */
            <div className="space-y-6">
              <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
                <span className="text-xs uppercase font-extrabold text-indigo-600 tracking-wider">INVESTOR & BRANDING ENGINE</span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight leading-none leading-relaxed font-sans">
                  Go from raw interest to a fully planned venture in seconds.
                </h2>
                <p className="text-sm text-slate-500 leading-relaxed max-w-xl mx-auto">
                  Powered by expert Google Gemini reasoning models to compute 10 practical, scalable, and vetted startups matched to your skills.
                </p>
              </div>

              <OnboardingForm onSubmit={handleOnboardingSubmit} isGenerating={isGeneratingIdeas} />
            </div>
          ) : (
            /* ACTIVE RETRIEVED CO-FOUNDER WORKSPACE */
            <div className="space-y-8 animate-fadeIn">
              {/* Profile Context Overview Grid header */}
              <div className="bg-slate-900 rounded-2xl p-6 text-white border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-indigo-400 text-xs font-bold uppercase tracking-wider">ACTIVATE BOARD ROOM FOR</span>
                    <span className="bg-slate-850 px-2.5 py-0.5 rounded-full text-[9px] font-bold text-slate-400">
                      SAVED DURATION PRESERVED
                    </span>
                  </div>
                  <h3 className="text-lg font-bold font-sans tracking-tight">
                    {profile?.scale.toUpperCase()} {profile?.type} WORKSPACE
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans mt-0.5 max-w-xl">
                    Focusing on <span className="text-indigo-300 font-bold">{profile?.industry}</span>. Engineered around core superpowers of{" "}
                    <span className="text-emerald-400 font-bold">{profile?.skills.join(", ")}</span> on a budget of {profile?.budget}.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setViewState("onboarding");
                    saveStateToStorage("sgpt_view", "onboarding");
                  }}
                  className="flex items-center gap-1 text-xs bg-white/10 hover:bg-white/20 text-white rounded bg-slate-800 px-3 py-2 transition font-medium border border-white/10"
                  id="reconfigure-profile-btn"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Reconfigure Profile
                </button>
              </div>

              {/* SECTION: 10 RANKED BENTO GRID GALERY */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest">
                      Your 10 Personalized Startup Ideas
                    </h4>
                    <p className="text-xs text-slate-500">
                      Click any bento card to load its detailed business model, marketing, and validation plans.
                    </p>
                  </div>
                </div>

                <BentoGridIdeas
                  ideas={ideas}
                  onSelectIdea={handleSelectDifferentIdea}
                  selectedIdea={activeIdea}
                />
              </div>

              {/* SECTION: ACTIVE BUSINESS DEEP DIVE PLANNER WORKSPACE */}
              {activeIdea && (
                <div className="border-t-2 border-slate-200/80 pt-8 space-y-6" id="deep-dive-planner-segment">
                  <div className="bg-indigo-900 text-white p-6 rounded-2xl border border-indigo-950 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                      <span className="text-indigo-350 text-[10px] font-bold uppercase tracking-wider block">EXPLORING ACTION PLAN FOR</span>
                      <h3 className="text-xl font-bold font-sans tracking-tight">{activeIdea.name}</h3>
                      <p className="text-xs text-indigo-200 mt-1">{activeIdea.description}</p>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-mono font-bold bg-white/10 hover:bg-white/20 text-white p-3.5 rounded-xl border border-white/10">
                      <div>
                        <span className="text-[9px] text-indigo-300 block font-sans uppercase">Est. Built</span>
                        <span className="text-xs font-bold font-mono">{activeIdea.timeToBuild}</span>
                      </div>
                      <div className="h-4 w-[1px] bg-white/15"></div>
                      <div>
                        <span className="text-[9px] text-indigo-300 block font-sans uppercase">TAM Target</span>
                        <span className="text-xs font-bold font-mono text-emerald-400">High Growth</span>
                      </div>
                    </div>
                  </div>

                  {/* Operational tab toggles */}
                  <div className="flex border-b border-slate-200" id="operational-modules-navigation">
                    <button
                      onClick={() => setSubTab("canvas")}
                      className={`px-5 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition flex items-center gap-1.5 ${
                        subTab === "canvas" ? "border-indigo-600 text-indigo-700 bg-white" : "border-transparent text-slate-500 hover:text-slate-800"
                      }`}
                      id="subtab-btn-canvas"
                    >
                      <Layers className="w-4 h-4" />
                      Business Model Canvas
                    </button>
                    <button
                      onClick={() => setSubTab("roadmap")}
                      className={`px-5 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition flex items-center gap-1.5 ${
                        subTab === "roadmap" ? "border-indigo-600 text-indigo-700 bg-white" : "border-transparent text-slate-500 hover:text-slate-800"
                      }`}
                      id="subtab-btn-roadmap"
                    >
                      <CheckSquare className="w-4 h-4" />
                      Launch & MVP Timeline
                    </button>
                    <button
                      onClick={() => setSubTab("validate")}
                      className={`px-5 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition flex items-center gap-1.5 ${
                        subTab === "validate" ? "border-indigo-600 text-indigo-700 bg-white" : "border-transparent text-slate-500 hover:text-slate-800"
                      }`}
                      id="subtab-btn-validate"
                    >
                      <BarChart3 className="w-4 h-4" />
                      Risk & SWOT Validator
                    </button>
                    <button
                      onClick={() => setSubTab("branding")}
                      className={`px-5 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition flex items-center gap-1.5 ${
                        subTab === "branding" ? "border-indigo-600 text-indigo-700 bg-white" : "border-transparent text-slate-500 hover:text-slate-800"
                      }`}
                      id="subtab-btn-branding"
                    >
                      <Sparkles className="w-4 h-4" />
                      Identity & Branding
                    </button>
                    <button
                      onClick={() => setSubTab("chat")}
                      className={`px-5 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition flex items-center gap-1.5 ${
                        subTab === "chat" ? "border-indigo-600 text-indigo-700 bg-white" : "border-transparent text-slate-500 hover:text-slate-800"
                      }`}
                      id="subtab-btn-advisorchat"
                    >
                      <HelpCircle className="w-4 h-4" />
                      Advisor Chat
                    </button>
                  </div>

                  {/* Operational Content Rendering Panel */}
                  <div className="pt-2">
                    {/* Render Canvas */}
                    {subTab === "canvas" && (
                      <div id="segment-view-canvas">
                        {isLoadingDeepDive ? (
                          <div className="flex flex-col items-center justify-center p-20 text-slate-400 gap-3">
                            <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
                            <span className="text-xs font-medium">Constructing Canvas matrix via Gemini...</span>
                          </div>
                        ) : detailedPlan ? (
                          <BusinessCanvas canvas={detailedPlan.businessModelCanvas} />
                        ) : (
                          <div className="p-8 text-center bg-slate-50 border border-slate-200 rounded-xl text-slate-500">
                            Failure Loading Plan details. Please reset.
                          </div>
                        )}
                      </div>
                    )}

                    {/* Render Launch Plan and Roadmap */}
                    {subTab === "roadmap" && (
                      <div id="segment-view-roadmap">
                        {isLoadingDeepDive ? (
                          <div className="flex flex-col items-center justify-center p-20 text-slate-400 gap-3">
                            <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
                            <span className="text-xs font-medium">Engineering Roadmap & Tiers via Gemini...</span>
                          </div>
                        ) : detailedPlan ? (
                          <LaunchPlanRoadmap plan={detailedPlan} />
                        ) : (
                          <div className="p-8 text-center bg-slate-50 border border-slate-200 rounded-xl text-slate-500">
                            Failure Loading Roadmap.
                          </div>
                        )}
                      </div>
                    )}

                    {/* Render SWOT and Validator Calculator */}
                    {subTab === "validate" && (
                      <div id="segment-view-validate">
                        {isLoadingValidation ? (
                          <div className="flex flex-col items-center justify-center p-20 text-slate-400 gap-3">
                            <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
                            <span className="text-xs font-medium">Analyzing SWOT, Competitors & Scorecard via Gemini...</span>
                          </div>
                        ) : validationReport ? (
                          <ValidationSuite report={validationReport} idea={activeIdea} />
                        ) : (
                          <div className="p-8 text-center bg-slate-50 border border-slate-200 rounded-xl text-slate-500">
                            Failed to analyze idea.
                          </div>
                        )}
                      </div>
                    )}

                    {/* Render Branding Studio */}
                    {subTab === "branding" && (
                      <div id="segment-view-branding">
                        {isLoadingBranding ? (
                          <div className="flex flex-col items-center justify-center p-20 text-slate-400 gap-3">
                            <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
                            <span className="text-xs font-medium">Brainstorming Brands & Logo Concepts via Gemini...</span>
                          </div>
                        ) : brandingConcepts ? (
                          <BrandingStudio branding={brandingConcepts} />
                        ) : (
                          <div className="p-8 text-center bg-slate-50 border border-slate-200 rounded-xl text-slate-500">
                            Failed to generate brand assets.
                          </div>
                        )}
                      </div>
                    )}

                    {/* Render Chat Advisor */}
                    {subTab === "chat" && (
                      <div id="segment-view-advisor-chat">
                        <AdvisorChat
                          messages={chatMessages}
                          onSendMessage={handleSendMessageToAdvisor}
                          isSending={isChatSending}
                          activeIdea={activeIdea}
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* FOOTER METRICS AND CREDITS */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 text-xs py-6 px-6 text-center mt-12 shrink-0">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-indigo-400" />
            <span className="font-semibold text-white">StartupGPT Workspace</span>
          </div>
          <p className="text-[10px] text-slate-500 max-w-sm">
            All algorithms, canvases, SWOT matrices, and advisor chats computed in near-instant speed on models/gemini-3.5-flash via modern server-side APIs.
          </p>
        </div>
      </footer>
    </div>
  );
}
