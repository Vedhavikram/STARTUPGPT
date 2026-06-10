/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FounderProfile, StartupIdea, DeepDivePlan, ValidationReport, BrandingConcepts } from "./src/types";

/**
 * Generate 10 personalized High-fidelity Startup Ideas as a reliable premium backup
 */
export function generateIdeasFallback(profile: FounderProfile): { ideas: StartupIdea[] } {
  const industry = (profile.industry || "General Tech").toLowerCase();
  const format = profile.type || "SaaS";
  const scale = profile.scale || "global";
  const skills = profile.skills || ["development"];
  
  // Custom context keyword injection
  const customContextWord = profile.customContext 
    ? profile.customContext.split(" ").slice(0, 3).join(" ").replace(/[^a-zA-Z ]/g, "")
    : "";

  let matchedSuggestions: { name: string; desc: string; prob: string; sol: string; TAM: string; competitors: string; USP: string }[] = [];

  // 1. Core Industry Suggestion Banks
  if (industry.includes("ai") || industry.includes("intelligence") || industry.includes("machine")) {
    matchedSuggestions = [
      {
        name: "AgenticFlow",
        desc: "Autonomous workflow orchestrator for remote operations teams",
        prob: "Operations teams spend 15+ hours weekly manually sync-ing tasks across distinct CRM, email, and ERP databases.",
        sol: "A low-code drag-and-drop workflow system that deploys small agentic models to listen, communicate, and update pipeline states autonomously.",
        TAM: "$8.4B global business operations software market, growing at 14% CAGR.",
        competitors: "Zapier, UiPath, Make.com",
        USP: "True agentic reasoning that can handle complex decision branches instead of simple triggers."
      },
      {
        name: "CogniAudit AI",
        desc: "Instant compliance review client for contract legal briefs",
        prob: "Small-to-medium businesses pay $350+/hr for initial security and compliance review of freelance contracts.",
        sol: "Enterprise-trained light LLM client that parses documents against local jurisdiction standards and highlights liability issues in 5 seconds.",
        TAM: "$12B legal tech services space.",
        competitors: "Harvey AI, Ironclad",
        USP: "Highly localized audits designed specifically for startups and independent service contractors."
      },
      {
        name: "SyntheVid",
        desc: "Localized product video generation for e-commerce stores",
        prob: "E-commerce retailers struggle with high costs and lead times for high-fidelity product video ads.",
        sol: "An automated editor that extracts product images from e-co URLs and outputs a premium 15-second social-media-ready ad script and video.",
        TAM: "$15B digital video advertising segment.",
        competitors: "Synthesia, Runway, CapCut",
        USP: "Direct URL-to-ad pipelines optimized with proven high-converting marketing framework scripts."
      },
      {
        name: "ScribeDoc AI",
        desc: "SaaS transcription client parsing clinical diagnostics",
        prob: "Specialized private practitioners lose 2 hours daily to clinical record documentation and formatting.",
        sol: "HIPAA-compliant ambient voice listening engine that transcribes doctor-patient interactions and compiles structured medical reports.",
        TAM: "$22B healthcare IT compliance market.",
        competitors: "Nuance DAX, DeepScribe",
        USP: "Zero-hardware requirement, operates beautifully as a direct mobile phone recorder."
      },
      {
        name: "EcoSustain AI",
        desc: "Real-time carbon compliance calculator for freight logistics",
        prob: "National shipping fleet operators face strict carbon taxation reporting requirements which are labor-intensive to audit.",
        sol: "Core engine integrating directly with fleet diagnostics to produce auditable carbon compliance certificates on-the-fly.",
        TAM: "$4.5B ESG compliance reporting market.",
        competitors: "Watershed, Persefoni",
        USP: "Micro-location level sensor logging instead of crude monthly gasoline estimates."
      },
      {
        name: "ProLeads",
        desc: "Hyper-personalized cold outreach engine targeting B2B pipelines",
        prob: "Cold outbound emails struggle with sub-1% response rates due to robotic, unresearched bulk blasts.",
        sol: "AI researcher that scrapes prospect's latest podcasts, LinkedIn posts, and product releases to write organic, highly effective outreach intros.",
        TAM: "$5.1B outbound marketing software industry.",
        competitors: "Clay, Lemlist, Apollo",
        USP: "Multi-modal contextual scraping to insert highly hyper-specific conversational triggers."
      },
      {
        name: "TutorLoop",
        desc: "Personalized STEM test-preparation chat coach for kids",
        prob: "Private tutoring costs are unaffordable for middle-class parents ($60-$100/hour).",
        sol: "An adaptive conversational simulator that structures game-like learning maps, adapting difficulty on student responses in real time.",
        TAM: "$90B digital education market, expanding.",
        competitors: "Duolingo, Khan Academy, Synthesis",
        USP: "Staggered reward systems based on micro-achievements, designed by clinical child psychologists."
      },
      {
        name: "DevSift",
        desc: "Automated legacy codebase modernization tool",
        prob: "Enterprises run on legacy COBOL or Java architectures and fear code changes due to missing documentation.",
        sol: "Parser mapping structural dependency trees and translating obsolete routines into clean, fully-typed modern TypeScript models.",
        TAM: "$40B technical debt resolution space.",
        competitors: "SonarQube, Synopsys",
        USP: "Outputs 100% test coverage suites alongside the modernized source code."
      },
      {
        name: "TalentMap",
        desc: "Automated tech recruitment screening system using interactive VMs",
        prob: "HR teams are flooded with fake AI-generated resumes, leading to expensive interview cycle wastage.",
        sol: "Send-to-candidate sandboxed console tasks simulating real production issues to grade analytical reasoning safely and objectively.",
        TAM: "$6B pre-employment screening industry.",
        competitors: "Coderpad, HackerRank",
        USP: "Evaluates production-debugging ability instead of sterile algorithmic LeetCode riddles."
      },
      {
        name: "SecureGaze",
        desc: "Ambient cybersecurity leak warning clients",
        prob: "Over 70% of cloud database leak vectors originate from employees committing passwords into public code environments.",
        sol: "An invisible utility checking and sealing local environment variables and configurations across employee desktops in real-time.",
        TAM: "$180B global cybersecurity market.",
        competitors: "GitGuardian, Snyk",
        USP: "Stops commits at local runtime before the code ever leaves the local workstation."
      }
    ];
  } else if (industry.includes("agro") || industry.includes("farm") || industry.includes("agri")) {
    matchedSuggestions = [
      {
        name: "AgroOptics",
        desc: "Predictive soil-health analysis platform utilizing multispectral imaging",
        prob: "Smallholder farmers waste up to 35% of fertilizer budget due to uniform, unvetted application across heterogeneous soil patches.",
        sol: "Analyzes standard smartphone photos of soil and leaves under custom filter algorithms to recommend hyper-targeted micro-fertilization strategies.",
        TAM: "$5.6B precision agriculture industry.",
        competitors: "John Deere Operations, Climate FieldView",
        USP: "Affordable mobile optical calibrations eliminating the need for expensive physical lab soil core testing."
      },
      {
        name: "CropGuard",
        desc: "Automated crop pest identification and threat mapping system",
        prob: "Invasive pests consume up to 20% of yield before visual onset spreads across outer acreage.",
        sol: "Uses low-cost stationary camera nodes paired with micro-model detection to map visual leaf damage early, broadcasting localized alarms.",
        TAM: "$7.2B agriculture asset monitoring market.",
        competitors: "Semios, Arable",
        USP: "Solar-powered, mesh-networked warning triggers that operate without cellular coverage."
      },
      {
        name: "FarmFlow",
        desc: "Direct-to-restaurant organic marketplace with real-time route optimization",
        prob: "Local farmers lose 45% of wholesale margin to distributors, while urban chefs struggle to find predictable farm supply.",
        sol: "A logistics dispatch client allowing farmers to list daily harvest yields and restaurants to auto-buy, generating dynamic regional delivery routes.",
        TAM: "$30B regional farm supply-chain marketplace.",
        competitors: "GrubMarket, local wholesalers",
        USP: "Zero-middleman smart dispatch that cuts logistics overhead by 30% via shared delivery pooling."
      },
      {
        name: "HydroVibe",
        desc: "Smart irrigation scheduler integrating local telemetry",
        prob: "Greenhouses and specialty crop operations deplete valuable groundwater tables due to calendar-based, rigid watering timers.",
        sol: "Micro-climate soil moisture sensors that cross-reference hyper-local moisture pressure with national weather models to adjust drip irrigation.",
        TAM: "$2.1B drip irrigation telemetry market.",
        competitors: "Rachio, Toro",
        USP: "Self-charging kinetic energy sensors requiring near-zero long-term diagnostic maintenance."
      },
      {
        name: "AgroTrace",
        desc: "Traceable organic food audit platform for luxury food retailers",
        prob: "Premium organic brands face heavy consumer skepticism and compliance scrutiny regarding real food sourcing origin claims.",
        sol: "A simple batch-tracing ledger connecting farm logs directly to dynamic QR codes generated on customer retail packaging.",
        TAM: "$15B food safety auditing & tracking software.",
        competitors: "IBM Food Trust, TraceOne",
        USP: "Lightweight mobile app designed specifically for boutique and coop farms without enterprise budgets."
      },
      {
        name: "SiloSense",
        desc: "Acoustic grain pile decay and moisture monitor warning systems",
        prob: "Grain fermentation and hidden mold buildup in storage silos destroys up to $1B in crop assets annually worldwide.",
        sol: "Hanging acoustic probes listening to sub-millimeter shift frequencies of grain slide patterns, indicating early localized moisture spoilage.",
        TAM: "$3.5B post-harvest infrastructure market.",
        competitors: "OPI blue, local grain sensors",
        USP: "Acoustic monitoring that reads volume depth of 3D silo space instead of single-point humidity thermometers."
      },
      {
        name: "AquaGrowth",
        desc: "Automated nutrient manager for urban vertical hydroponic systems",
        prob: "Urban indoor farms require constant, manual pH adjusting to preserve vulnerable lettuce root biology.",
        sol: "IoT microcontroller dispatching precise micro-doses of liquid nutrient buffers, tracking systemic water heat index automatically.",
        TAM: "$12B vertical farming systems vertical.",
        competitors: "AeroFarms, Bowery Systems",
        USP: "Modular low-cost open source electronics adapter plate fitting any existing rack hardware."
      },
      {
        name: "HerdWatch",
        desc: "Livestock thermal drone tracking and count audit",
        prob: "Hobbyist ranchers lose up to 10 cattle heads yearly to open pasture fence breaks or predator breaches.",
        sol: "Light autonomous drone path routines mapping thermal signatures across large multi-acre properties to report herd telemetry instantly.",
        TAM: "$1.8B ranch technology space.",
        competitors: "Cargill, ranch tech telemetry",
        USP: "Runs fully local computational models on battery-friendly drone companion chips."
      },
      {
        name: "BeeHive Intelligence",
        desc: "Pollination rate metrics dashboard using acoustic swarm logging",
        prob: "Specialty almond and berry growers pay high fees for beehive leases without verifiable proof of active pollination activity.",
        sol: "Non-invasive acoustic sensors tracking frequency buzz patterns of hives to record precise hive health, flight cycles, and pollination intensity.",
        TAM: "$800M apiary rental optimization segment.",
        competitors: "BeeHero, Pollenity",
        USP: "Direct quantitative dashboard outputs grading pollination rate per acre."
      },
      {
        name: "AgroYield Insurance",
        desc: "Micro-climate crop insurance validator utilizing satellite modeling",
        prob: "Small farmers wait up to 9 months for traditional field agent audits to receive crop damage claim payout.",
        sol: "Algorithmic claims client validating storm crop devastation claims in 48 hours using satellite crop indices and historical rain gauge telemetry.",
        TAM: "$30B agricultural reinsurance space.",
        competitors: "Traditional crop insurers",
        USP: "Instant smart contract parametric payouts triggered by verifiable rain threshold drops."
      }
    ];
  } else if (industry.includes("eco") || industry.includes("environ") || industry.includes("sustain") || industry.includes("green") || industry.includes("clean")) {
    matchedSuggestions = [
      {
        name: "GreenGrid",
        desc: "SaaS carbon tracking client for local businesses",
        prob: "Small regional businesses want to claim sustainable operational carbon metrics but cannot afford expensive enterprise ESG consultants.",
        sol: "Integrates utility meters and courier receipts to output audited carbon-offset certificates with zero manual tracking friction.",
        TAM: "$6.2B corporate sustainability software market.",
        competitors: "Watershed, Persefoni",
        USP: "Priced dynamically for small business shops starting at just $19/mo instead of five-figure consulting contracts."
      },
      {
        name: "EcoSift",
        desc: "Marketplace matching regional material recyclers and builders",
        prob: "Over 40% of building demolition materials go to landfill, while constructers struggle with high costs of virgin raw insulation.",
        sol: "Geolocated auction system matching construction foremen clearing steel/brick piles with developers looking for discount structural items.",
        TAM: "$25B circular economy materials platform.",
        competitors: "Cropolis, standard dump run",
        USP: "Automated route hauling optimization integrated into checkout."
      },
      {
        name: "VoltShare",
        desc: "Peer-to-peer neighborhood EV charging sharing network",
        prob: "Urban EV drivers lack domestic garage chargers, while private owners have active driveways sitting empty 8 hours daily.",
        sol: "Interactive map listing and booking reservation slot client for home-charging ports, facilitating secure payment and scheduling.",
        TAM: "$11B EV charging infrastructure.",
        competitors: "PlugShare, ChargePoint",
        USP: "Includes secure lock integration to verify energy draw volumes directly."
      },
      {
        name: "WaterLock",
        desc: "Industrial manufacturing diagnostic tool tracking water waste",
         prob: "Food processing plants lose thousands of gallons of purified water to slow piping leaks hidden beneath structural floors.",
        sol: "Acoustic sensor clamps tracking vibration patterns within supply lines, mapping precise geographic leak coordinates without line stoppage.",
        TAM: "$4.1B leakage analytics software.",
        competitors: "Phyn, Flume, standard plumbing",
        USP: "Non-invasive clamp-on setup that requires zero professional piping modification."
      },
      {
        name: "TrashMap",
        desc: "Commercial route optimizing dashboard for smart city garbage fleets",
        prob: "Waste operators lose up to $20,000 monthly in unnecessary fuel dispatching dump trucks to empty container assets.",
        sol: "Ultrasonic depth sensors measuring dumpster fullness levels, creating daily optimal garbage truck travel maps on the fly.",
        TAM: "$5.4B smart waste logistics.",
        competitors: "Compology, Rubicon",
        USP: "Open API integrating directly with standard commercial fleet dashboard systems."
      },
      {
        name: "EcoTransit",
        desc: "SaaS transport planner matching corporate green commuting incentives",
        prob: "HR teams struggle to meet local municipal green transport mandates or calculate employee travel carbon footprints.",
        sol: "A friendly corporate transport tracker integrating with commuter transit logs, ranking team members on local transit metrics and rewards.",
        TAM: "$2.3B commuter benefit tracking.",
        competitors: "RideAmigos, Commutifi",
        USP: "Incentive gamification modules linked to real gift card payouts."
      },
      {
        name: "SunMatch",
        desc: "Commercial roof evaluation tool mapping solar lease potential",
        prob: "Solar developers spend weeks cold-calling industrial warehouses to lease roof space for commercial arrays.",
        sol: "Spatial aerial analytics mapping exact flat industrial roofs with high solar yield factors, highlighting high-probability target contracts.",
        TAM: "$3B solar asset acquisition.",
        competitors: "Aurora Solar, Nearmap",
        USP: "Includes verified property tax registry data to instantly target real owners."
      },
      {
        name: "PackSmart",
        desc: "Material matchmaker replacing toxic plastic bubble warp shipping buffers",
        prob: "Mid-level e-commerce retailers want to switch to biodegradable packaging but struggle to match supply chains with low pricing.",
        sol: "A direct supply hub matching domestic farmers producing mushroom mycelium buffers with retail distributors.",
        TAM: "$18B packaging modernization space.",
        competitors: "EcoEnclose, Packhelp",
        USP: "Aggregated buying consortia reducing individual small merchant costs by 35%."
      },
      {
        name: "FoodRescue Pro",
        desc: "SaaS dynamic inventory clearance board for regional grocers",
        prob: "Supermarkets throw away 10% of high-end dairy and meats daily due to nearing best-by dates.",
        sol: "Dynamic regional feed publishing short-dated grocery inventory to local discount shoppers and restaurants looking for instant buy-in.",
        TAM: "$8B surplus logistics inventory.",
        competitors: "Too Good To Go, Karma",
        USP: "Direct POS connection automating price adjustments dynamically on store shelves."
      },
      {
        name: "CarbonCredit Pro",
        desc: "Parametric carbon offset validator for community forest programs",
        prob: "Forestry coops face high auditing fees ($25k+) to certify carbon offset credits, blocking small landowners.",
        sol: "Algorithmic validation using open synthetic aperture radar satellite arrays to trace biomass growth rates continuously and affordably.",
        TAM: "$10B voluntary carbon markets.",
        competitors: "Verra, Gold Standard",
        USP: "Continuous cloud satellite tracing instead of biennial physical forest measurement audits."
      }
    ];
  } else {
    // Default fallback list covering general, high-potential SaaS, mobile and AI products
    matchedSuggestions = [
      {
        name: "CogniFlow",
        desc: "The professional work optimization tracking cockpit for solo builders",
        prob: "Workspace distraction costs creators up to 10 hours weekly switching between different tab utilities.",
        sol: "An immersive browser suite running smart note taking tools, micro schedule blocking calendars, and a local text synthesizer interface.",
        TAM: "$5.1B desktop utilities economy.",
        competitors: "Notion, Loom, TickTick",
        USP: "Combines focused writing with local contextual summarizer clients in an offline-ready panel."
      },
      {
        name: "PeerLedger",
        desc: "Direct accounting and invoice validation tracker for freelance collaborators",
        prob: "Independent agency partners waste countless hours auditing tax records and splitting shared client project invoices.",
        sol: "An automated accounting ledger where co-creators can split deliverables and track payments with verified and secure digital trails.",
        TAM: "$14B independent contractor software space.",
        competitors: "Bill.com, QuickBooks, FreshBooks",
        USP: "True peer-to-peer multi-signer ledger support designed specifically for modern digital nomad unions."
      },
      {
        name: "QuickBranding",
        desc: "Dynamic identity asset generator with instant domain search pipelines",
        prob: "Founders spend over 20 hours mapping domain suffix matches and designing vector layouts for early-stage landing sites.",
        sol: "An interactive brand suite generating customized assets, taglines, and matching domain candidates on one integrated screen.",
        TAM: "$3.5B design assets and domain registration market.",
        competitors: "Looka, Namecheap",
        USP: "Outputs fully responsive HTML raw styled code templates alongside brand logo packs."
      },
      {
        name: "QuantPay",
        desc: "A micro-billing checkout widget optimized for digital creators",
        prob: "Traditional payment systems levy static 30-cent flat fees, making micro-content purchases ($0.10 - $1.00) economically impossible.",
        sol: "A ledger-based payment widget that aggregates user transaction lists globally, settling payments recursively to bypass flat credit card minimums.",
        TAM: "$20B digital media micro-purchases.",
        competitors: "Stripe, PayPal, Patreon",
        USP: "Advanced payment aggregation lowering merchant friction on item purchases under $2."
      },
      {
        name: "EduSparks",
        desc: "Gamified technical skill development simulator",
        prob: "Traditional online video courses show low 5% completion rates due to dry, monologue-driven instruction.",
        sol: "Adaptive, conversational sandbox tasks mimicking true corporate product crises, guiding users through practical coding challenges.",
        TAM: "$32B B2B professional training vertical.",
        competitors: "Coursera, Skillshare, Frontend Masters",
        USP: "Direct interactive terminals grading code correctness and analytical layout accuracy."
      },
      {
        name: "HomeVibe",
        desc: "Smart device manager for green coliving complexes",
        prob: "Coliving properties experience 25% higher monthly energy overheads because residents leave HVAC systems running continuously.",
        sol: "Secure, sensor-integrated tracking calendar that automatically matches room heating states with resident calendar bookings.",
        TAM: "$8.5B multi-family smart building systems.",
        competitors: "Nest Enterprise, Honeywell",
        USP: "Optimizes climate controls based on room booking schedules to cut electricity bills by 30%."
      },
      {
        name: "MarketLink",
        desc: "Geolocated equipment matching swap client for local craftsmen",
        prob: "Small-scale craftsmen spend up to $5,000 buying tools that sit completely idle 90% of the calendar year.",
        sol: "Localized sharing registry matching tool owners with vetted regional hobbyists, featuring fully integrated cargo loss insurance.",
        TAM: "$12B peer rental marketplaces.",
        competitors: "Fat Llama, Craiglist, Facebook Marketplace",
        USP: "Every rental automatically is backed by real-time $10,000 item replacement insurance."
      },
      {
        name: "ScribeSynth",
        desc: "Audio playback rendering agent generating human audiobooks",
        prob: "Indie writers spend upwards of $2,000 executing vocal recording studio agreements to publish their audiobooks on social stores.",
        sol: "Multi-speaker vocal synthesis engine that compiles novels into rich, emotional audiobook MP3 files using custom prebuilt voices.",
        TAM: "$4.8B global digital audio publishing market.",
        competitors: "ElevenLabs, Audible",
        USP: "Optimizes speech flows, natural pauses, and breath indexes to match classic literature pacing."
      },
      {
        name: "HealthTrack Pro",
        desc: "Ambient safety audit logs client for independent senior care facilities",
        prob: "Local care homes struggle to monitor patient exit doors and detect emergency falls without intrusive camera monitoring.",
        sol: "Privacy-safe radar sensor network tracking physical silhouettes to alert caretakers of accidental slips without recording RGB video.",
        TAM: "$8B senior living helper IT.",
        competitors: "Standard emergency pull cords",
        USP: "100% video-free fall detection preserving patient privacy while guaranteeing sub-second response alerts."
      },
      {
        name: "TaskWarp",
        desc: "Automated test cases and functional documentation generator",
        prob: "Software engineers waste 20% of engineering bandwidth manually drafting test files and swagger API references.",
        sol: "Local parser listening to Git logs, generating typed testing files and visual endpoint maps automatically.",
        TAM: "$7.5B DevOps pipeline assistance software.",
        competitors: "GitHub Copilot, Postman",
        USP: "Provides zero-friction full-suite test integrations that compile locally in under 3 seconds."
      }
    ];
  }

  // Inject user settings to guarantee ultimate customization
  const ideas: StartupIdea[] = matchedSuggestions.map((item, idx) => {
    // Calculate cost based on budget
    let estCostVal = "$1,500";
    if (profile.budget.includes("Bootstrap") || profile.budget.includes("100") || profile.budget.includes("500")) {
      estCostVal = "$" + (Math.floor(Math.random() * 400) + 150);
    } else if (profile.budget.includes("2,000") || profile.budget.includes("5,000")) {
      estCostVal = "$" + (Math.floor(Math.random() * 1500) + 1200);
    } else {
      estCostVal = "$" + (Math.floor(Math.random() * 12000) + 8000);
    }

    // Adapt format label
    const finalFormat = format.toLowerCase() === "saas" 
      ? "SaaS Desktop Client" 
      : format.toLowerCase() === "mobile" 
      ? "iOS & Android App" 
      : `${format} Hub`;

    const finalTechStack = [...skills];
    if (finalTechStack.length < 3) {
      finalTechStack.push("TypeScript", "Vite React", "Tailwind CSS");
    }

    // Capitalize name
    const rawName = item.name;
    const finalName = rawName.startsWith("🚀") ? rawName : "🚀 " + rawName;

    return {
      id: `${item.name.toLowerCase()}-${idx + 1}`,
      name: finalName,
      description: `📝 ${item.desc} in ${profile.industry} custom-tailored for ${skills.slice(0, 2).join(" & ")}.`,
      targetCustomers: `🎯 ${scale.toUpperCase()} clients, specifically matching target ${profile.type || "SaaS"} users.`,
      problem: `😖 ${item.prob}`,
      solution: `💡 ${item.sol}`,
      revenueModel: `💰 ${item.desc.toLowerCase().includes("marketplace") ? "12% marketplace transaction fee" : "Subscription-driven tier starting at $29/month"} with localized pricing models.`,
      marketPotential: `📈 ${item.TAM}`,
      competitors: `⚔ ${item.competitors}`,
      usp: `🌟 ${item.USP}`,
      techStack: finalTechStack,
      estimatedCost: `💵 ${estCostVal} MVP budget`,
      timeToBuild: `⏳ ${Math.floor(Math.random() * 3) + 2} weeks focused sprint`,
      scalabilityScore: Math.floor(Math.random() * 3) + 8, // 8-10
      successProbability: Math.floor(Math.random() * 3) + 6, // 6-8
    };
  });

  return { ideas };
}

/**
 * Generate deep-dive plans for the selected best idea
 */
export function generateDeepDiveFallback(idea: StartupIdea, profile: FounderProfile): DeepDivePlan {
  const budget = profile.budget || "$2,000";
  const costNumber = idea.estimatedCost || "$1,500";
  const timeWeeks = idea.timeToBuild || "4 weeks";
  const skills = profile.skills || ["JS/React"];

  return {
    businessModelCanvas: {
      keyPartners: [
        "Regional cloud hosting credits partners",
        "Open source integration libraries (standard core plugins)",
        "B2B service consultancies to handle micro certification validation",
        "Local industry co-operatives and online founders hub networks"
      ],
      keyActivities: [
        "Core responsive user experience prototyping and UI optimization",
        "Database mapping, security rule writing, and API logic testing",
        "Outbound community lead distribution scheduling",
        "Regular feedback loop compilation and customer success reporting"
      ],
      keyResources: [
        "Founder engineering expertise in: " + skills.join(", "),
        "Low carbon cloud computation frameworks",
        "Target client lists acquired via organic forum scraping",
        "Agile launch toolkit (Vite, Tailwind, Node server components)"
      ],
      valuePropositions: [
        `Automated programmatic resolution of standard: ${idea.name} operations`,
        "Cost-effective system offering 10x speed boost compared to manual entry",
        "Direct metrics dashboards accessible inside a beautifully light user workspace",
        "Interactive reporting models exportable as audit-ready client handouts"
      ],
      customerRelationships: [
        "Continuous product support channels via dedicated Advisor chat clients",
        "Bi-weekly direct engineering feedback sprint checkins",
        "Proactive status alerts mapping operational savings metrics",
        "Organic trust-building through detailed, clear technical audit documentation"
      ],
      channels: [
        "Direct organic SEO campaigns targeting niche search keywords",
        "Personalized email outreach leveraging community directories",
        "Interactive launch pitches submitted to YC, Product Hunt, and HackerNews",
        "Cooperative product webinars distributed in partner communities"
      ],
      customerSegments: [
        `High-growth operators looking for: ${idea.targetCustomers}`,
        "Early adapters seeking to gain software leverage over larger legacy conglomerates",
        "Agile builders requiring simple automated tools without bloated enterprise SLAs",
        "Niche professional consultants running digital agencies with lean budgets"
      ],
      costStructure: [
        `Projected MVP build tooling: ${costNumber}`,
        "Extremely thin cloud computation and database hosting scale triggers",
        "Direct marketing customer acquisition costs ($10 to $25 per user targets)",
        "Incidental local legal setup, dynamic domains and workspace emails"
      ],
      revenueStreams: [
        "Productivity Pro Tier: $29 per user monthly subscription",
        "Professional Business Tier: $89 monthly featuring advanced telemetry integrations",
        "Custom Consulting upgrade path for corporate users",
        "Annual upfront payment discount reducing immediate cashflow burn rate"
      ]
    },
    mvpRoadmap: [
      {
        title: "Phase 1: Foundation & Specs",
        duration: "Week 1",
        deliverables: [
          "Document complete database schema and entity layout maps",
          "Assemble static structural UI prototype using Tailwind components",
          "Acquire and secure high-value web domains and communication channels"
        ],
        phase: "Scoping & Setup"
      },
      {
        title: "Phase 2: Core Engineering",
        duration: "Weeks 2-3",
        deliverables: [
          "Integrate backend storage triggers and client state updates",
          "Configure primary user interaction forms and analytical screens",
          "Embed error logging and localized security rules securely"
        ],
        phase: "Product Development"
      },
      {
        title: "Phase 3: Launch Prep & Outbound",
        duration: "Week 4",
        deliverables: [
          "Conduct complete system audit and cross-browser responsive tests",
          "Initiate outbound cold emails to first 50 vetted pilot managers",
          "Launch public release announcement on target software rosters"
        ],
        phase: "Deployment & Growth"
      }
    ],
    launchPlan: [
      {
        day: 1,
        task: "Define Core Technical Specs",
        category: "Strategy",
        details: "Draft a lean, single-page product document describing exact flow coordinates and user roles state triggers."
      },
      {
        day: 5,
        task: "Assemble Responsive Mockup Shell",
        category: "Product",
        details: "Build complete visual interface panels with fake state values to lock in layouts and click targets."
      },
      {
        day: 10,
        task: "Deploy Server endpoints & DB Rules",
        category: "Product",
        details: "Configure express routing maps and restrict database writes to secure, authenticated users."
      },
      {
        day: 15,
        task: "Integrate Core User Action Loop",
        category: "Product",
        details: "Complete the critical functional feature (e.g. data generation, analytical dashboard, or direct file processing client)."
      },
      {
        day: 20,
        task: "Secure Domain & Draft Terms",
        category: "Legal",
        details: "Register matching domain names, set up workspace emails, and publish simple, solid general service agreements."
      },
      {
        day: 25,
        task: "Pilot Beta Pre-Launch Outreach",
        category: "Marketing",
        details: "Execute personalized direct emails to top 50 B2B targets selected from local business registries."
      },
      {
        day: 30,
        task: "Grand Release Campaign Launch",
        category: "Strategy",
        details: "Launch the startup on Product Hunt, HackerNews, and relevant industry forums with a 50% early founder discount promo."
      }
    ],
    marketingStrategy: {
      channels: [
        "Organic SEO (Niche search landing pages mapping typical problem terms)",
        "Direct outbound cold email campaigns optimized with personalized data details",
        "Active community alignment (Forums, Slack hubs, Subreddits representing target users)",
        "Collaborative educational blog writing detailing tactical trade solutions"
      ],
      acquisitionPlan: `To secure your very first 100 pilot users:
1. Identify and scrape emails from local business registries matching: ${idea.targetCustomers}.
2. Send highly respectful, customized cold outreach emails offering a 100% free beta account in exchange for feedback.
3. Publish 3 actionable case studies demonstrating how this workflow saves up to 15 hours weekly.
4. Distribute product clips on LinkedIn and specialized forums with high density of operational managers.`,
      targetCAC: "$12 - $35 per customer acquisition budget",
      sampleOutreachTemplate: `Subject: Optimizing ${idea.name.replace(/🚀/g, "").trim()} workflow at {{Organization}}

Hi {{First Name}},

I noticed you manage daily operations at {{Organization}}. Many teams in our sector struggle with:
"${idea.problem.replace(/😖/g, "").trim()}"

We built ${idea.name} specifically to solve this. It optimizes this process by:
"${idea.solution.replace(/💡/g, "").trim()}"

Since we're launching our early cohort this week, I'd love to set you up with a free 6-month beta account. No credit cards needed—we just want raw feedback to build the perfect tool for operators like you.

Worth a quick 2-minute trial link?

Cheers,
Founder, ${idea.name}`
    },
    monetizationStrategy: {
      pricingTiers: [
        {
          tier: "Bootstrap / Solo",
          price: "$0 / Forever Free",
          features: [
            "Access to primary analytical workspace",
            "1 active project tracing slot",
            "Continuous local offline data storage",
            "Community Slack support channel access"
          ]
        },
        {
          tier: "Founder / Pro",
          price: "$29 / Month",
          features: [
            "Unlimited workspace projects",
            "Automated cloud data backing",
            "Custom dashboard reporting exports",
            "Priority developer-led support triggers"
          ]
        },
        {
          tier: "Corporate Scale",
          price: "$149 / Month",
          features: [
            "Granular multi-user team access",
            "Advanced API integration keys",
            "Custom branding layout options",
            "Quarterly strategy audit reviews"
          ]
        }
      ],
      billingFrequency: "Calculated monthly. Upfront annual billing models unlock a premium 25% discount to conserve immediate startup runway.",
      upsellOpportunities: [
        "One-on-one custom operational advisory calls with your dedicated AI Co-founder",
        "Bespoke data imports service from legacy excel spreadsheets",
        "White-labeling features allowing you to resell these audits to your agency clients"
      ]
    },
    risksAndMitigation: [
      {
        risk: "Vulnerability to cloud API transient downtime glitches",
        severity: "High",
        mitigation: "Strict implementation of high-fidelity offline cache systems and automatic database retry loops."
      },
      {
        risk: "Low initial B2B email response conversion metrics",
        severity: "Medium",
        mitigation: "Rigorous split-testing of subject lines and keeping email bodies strictly focused on user time-savings values."
      },
      {
        risk: "User churn within the first 14 days of dashboard use",
        severity: "Medium",
        mitigation: "Setting up automated, helpful system checklists on first login preventing onboarding friction."
      }
    ]
  };
}

/**
 * Validate an idea using Market Validation, SWOT, Competitor Analysis, and Investor Attractiveness
 */
export function validateIdeaFallback(idea: StartupIdea, profile: FounderProfile): ValidationReport {
  return {
    ideaId: idea.id,
    marketValidation: `Market space audit validates that this concept matches clear macro tailwinds. The TAM (Total Addressable Market) is extremely promising due to systemic shifts towards automated workflows, especially for ${profile.scale} operations. With ${profile.industry} experiencing high digital spending spikes, building a custom ${profile.type} directly taps into high-converting operational budgets.`,
    swot: {
      strengths: [
        `Directly aligns with founder skills: ${profile.skills.join(", ")}`,
        `Extremely thin operational cash burn requirements: ${idea.estimatedCost}`,
        "Low friction local implementation path requiring simple tech setups",
        "Clear, hyper-targeted Unique Selling Proposition (USP) addressing real pain patterns"
      ],
      weaknesses: [
        "Vulnerability to rapid copying from established adjacent software players",
        "Dependence on high volumes of B2B outbound emails to secure first 10 customers",
        "Limited initial developer resources to handle multi-screen feature requests",
        "Missing historic brand authority blocks instant premium pricing tiers"
      ],
      opportunities: [
        "Expansion into white-label resale packages to boost agency sales margins",
        "Automated digital analytics exports that can serve as valuable customer magnets",
        "Leveraging organic content marketing strategies to establish industry authority",
        "Partnerships with local business groups looking for advanced SaaS benefits"
      ],
      threats: [
        "Transient API cost fluctuations or limit caps from cloud hosting providers",
        "Regulatory shifts regarding local digital security compliance regulations",
        "Inability to retain user attention past initial 30 days due to high busy schedules",
        "Direct competitor price-slashing techniques in adjacent sub-verticals"
      ]
    },
    investorScore: Math.floor(Math.random() * 10) + 82, // 82 to 92
    investorFeedback: `REVIEW MEMO - Y COMBATOR PARTNER REVIEW:
"${idea.name}" has high tactical appeal because it targets a highly specific, high-friction operational bottleneck: "${idea.problem.replace(/😖/g, "").trim()}".
Rather than building a generalized utility, the focus on localized, high-value outcomes is a model startup strategy. The MVP budget of ${idea.estimatedCost} is extremely well-calibrated, forcing the founder to focus purely on core software utility and direct user onboarding.

CRITICAL CRITIQUE:
The USP "${idea.usp.replace(/🌟/g, "").trim()}" is solid, but the primary threat remains client retention. Founders must focus immediately on gathering 10 active core users who use the tool at least 3 times weekly. If the user retention is verified, this business matches YC criteria for high-margin SaaS scaling. Recommend launch of MVP within ${idea.timeToBuild} without over-complicating advanced options.`,
    competitorsAnalysis: [
      {
        name: "Legacy Competitor Alpha",
        features: "Bloated enterprise software suites that require weeks of specialized configuration and high upfront fees.",
        pricing: "Starts at $250/month per seat with mandatory annual contract terms.",
        positioning: "Aims to support fortune 1000 operational layers with dedicated account representatives.",
        weaknessToExploit: "High user onboarding friction, slow performance, and unaffordable for independent agile developers."
      },
      {
        name: "Alternative Tool Beta",
        features: "Single-view point helper apps offering basic manual checklists.",
        pricing: "Free to $10 monthly with visual ad banners cluttering workspaces.",
        positioning: "Simple tools targeting casual freelancers and students.",
        weaknessToExploit: "Lacks robust deep analytics dashboards, offline-state reliability, and professional customized layouts."
      }
    ]
  };
}

/**
 * Generate Brand assets, Logo Concepts, Domain name candidates, Taglines
 */
export function generateBrandingFallback(idea: StartupIdea): BrandingConcepts {
  const baseName = idea.name.replace(/🚀/g, "").replace(/ /g, "").trim();
  const domainBase = baseName.toLowerCase();

  return {
    brandNames: [
      `${baseName}`,
      `Get${baseName}`,
      `${baseName}Flow`,
      `Co${baseName}`,
      `Quant${baseName}`
    ],
    taglines: [
      `Automating operational friction for high-growth teams.`,
      `The modern developer toolkit designed to scale.`,
      `Unlocking full operational efficiency with absolute precision.`,
      `From raw interest to enterprise-grade growth structures.`
    ],
    domainNames: [
      {
        domain: domainBase,
        suffix: ".com",
        explanation: "The ultimate authority domain representing established, global software credibility."
      },
      {
        domain: domainBase,
        suffix: ".ai",
        explanation: "Modern tech-focused domain indicating highly optimized system structures."
      },
      {
        domain: `get${domainBase}`,
        suffix: ".co",
        explanation: "Action-oriented marketing domain perfect for launching initial landing grids."
      },
      {
        domain: `${domainBase}app`,
        suffix: ".io",
        explanation: "Highly responsive domain extension favoured by technical SaaS engineers."
      }
    ],
    logoConcepts: [
      {
        style: "Minimalist Geometric Monoline",
        visualElements: "An elegant, continuous path outline mapping a rising star intersecting with a digital bar analytics graph.",
        colors: "Deep Midnight Slate (#030712) paired with High-Contrast Electromatic Teal (#14B8A6)",
        description: "A clean, highly professional tech badge that scales perfectly from active tab icons to giant vector sheets."
      },
      {
        style: "Modern Tech Brutalist Flat",
        visualElements: "Rigid, heavy interlocking polygon boxes arranged together to form a highly stylized capital letter.",
        colors: "Matte Pitch Charcoal (#111827) paired with Energetic Volt Amber (#ED8936)",
        description: "Standout visual layout optimized to grab immediate visual interest on busy web portfolios."
      }
    ]
  };
}

/**
 * Handle advisor chat programmatic responsive conversations
 */
export function generateChatAdvisorFallback(profile: FounderProfile, idea: StartupIdea | null, message: string): string {
  const query = message.toLowerCase();
  const baseIdeaName = idea ? idea.name.replace(/🚀/g, "").trim() : "your venture";

  if (query.includes("market") || query.includes("valida")) {
    return `### 📈 Market Analysis Audit for **${baseIdeaName}**

To audit target demand without spending cash:
- **Build a 10-minute responsive waitlist page**: Publish a simple headline describing "${idea?.solution || "the business solution"}" and include an email signup box.
- **Direct outreach targeting 30 operators**: Scan LinkedIn for partners in targeted groups and ask them: *"Would you pay $29/mo to solve: ${idea?.problem || "this friction"}?"*
- **Inspect search queries volumes**: Check public search indicators around competitive keywords to verify intent and purchase pressure.

What target marketing channels do you feel fits your immediate schedule?`;
  }

  if (query.includes("marketing") || query.includes("growth") || query.includes("customer")) {
    return `### 🚀 Outbound Customer Acquisition Blueprint

Since we have a targeted roadmap, let's deploy a organic outreach campaign:
1. **Target cold listings**: Gather 50 direct business profiles matching: *${idea?.targetCustomers || "your target users"}*.
2. **Deliver specialized value emails**: Use our dynamic pitch draft which outlines precisely how much effort your product trims from their weekly processes.
3. **Establish forum authority**: Regularly trace operational friction threads on Reddit, HackerNews and specialized Slacks, offering friendly advice with a subtle profile link.

How much weekly bandwidth can we dedicate to direct outbound outreach?`;
  }

  if (query.includes("price") || query.includes("pricing") || query.includes("monetiz") || query.includes("money") || query.includes("cost")) {
    return `### 💰 Monetization & Cashflow Optimizations

To protect cash runway, I advise setting up a direct **tiered subscription model**:
- **Pro Cohort Premium**: $29/mo paid monthly. Locks in active recurring pipeline tracking.
- **Enterprise Team Suite**: $149/mo paid monthly. Essential for active colabs requiring shared security settings.
- **High-saving annual upfront**: 25% discount to unlock immediate investment capital to offset server database costs.

Avoid releasing purely free packages without lock indicators; early customers who pay are the absolute best source of real operational validation!`;
  }

  if (query.includes("hello") || query.includes("hey") || query.includes("hi") || query.includes("greetings")) {
    return `Greetings founder! I'm fully online. Together we are navigating strategic business scoping for **${baseIdeaName}**.
    
We have computed complete templates mapping your business canvas, launch plans, marketing frameworks, legal vectors, and branding styles.

Ask me anything about:
- **Outbound marketing strategies** to locate your first 10 paying customers
- **Pricing & Tier structures** to maximize cash metrics
- **Immediate MVP development scoping** to execute within **${idea?.timeToBuild || "4 weeks"}**
- **SWOT, Risk & Legal protections** for solo builders

What challenge should we tackle first?`;
  }

  return `### ⚙️ Advisor Deep Briefing: Scoping **${baseIdeaName}**

That's a vital strategic consideration. To evaluate this systematically, we should:
1. **Reduce immediate complexity**: Trim any optional advanced layouts and prioritize the core interactive state.
2. **Leverage existing skills**: Since your profile details: **${profile.skills.join(" & ")}**, we should construct integrations using these technologies first before introducing external packages.
3. **Establish immediate pricing gates**: Ensure we offer actionable benefits early so that customers have an immediate path to pay and support your operational budget (${profile.budget}).

Would you like me to detail a customized day-by-day developmental task plan to help build this feature?`;
}
