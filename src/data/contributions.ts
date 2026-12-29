/** Every outside project with a merged or open PR. `brief` is two lines: the project, then my part. */
export type Contribution = { repo: string; name: string; brief: [string, string] };

export const contributions: Contribution[] = [
  { repo: "SAPTARSHI-coder/EaseMotion-css", name: "EaseMotion CSS", brief: ["A zero-dependency, animation-first CSS framework.", "Built animated components, demo pages and dashboards for it."] },
  { repo: "leonagoel/hybrid-recommender", name: "Hybrid Recommender", brief: ["A recommendation engine combining several filtering methods.", "Fixed an SVD memory leak and a rate-limiter weakness; moved API code to async."] },
  { repo: "Premshaw23/Learnova", name: "Learnova", brief: ["An AI-powered platform for schools and institutions.", "Added offline-sync retries, report export, tests and a Hindi chatbot."] },
  { repo: "Puneet04-tech/AegisGraph-Sentinel-2.0", name: "AegisGraph Sentinel 2.0", brief: ["Real-time detection of mule accounts across banking channels.", "Added a duplicate-check workflow and cleaned up core Python modules."] },
  { repo: "Aditya948351/DevPath-Web", name: "DevPath Bharat", brief: ["A community website for developers, events and learning paths.", "Added CSRF protection, infinite scroll and component fixes."] },
  { repo: "thetechguardians/Climate-Shield", name: "Climate Shield", brief: ["Live flood and heatwave risk analysis from weather data.", "Improved GIS error handling, weather API logic and map theming."] },
  { repo: "1809gaurav/mind-mitra", name: "MindMitra", brief: ["An AI mental-wellness app that detects emotional distress.", "Built Twilio SOS alerts, translation support and mood analytics."] },
  { repo: "recodehive/recode-website", name: "recode hive", brief: ["An open-source learning community and its website.", "Fixed mobile navigation, footer and author-page layouts."] },
  { repo: "niharika-mente/DevEvent_Tracker", name: "DevEvent Tracker", brief: ["A platform to discover and register for developer events.", "Built event filters and the My Bookings flow."] },
  { repo: "param20h/PDF-Assistant-RAG", name: "Document AI Analyst", brief: ["Ask questions about your PDFs using retrieval-augmented generation.", "Profiled and optimised ChromaDB query latency."] },
  { repo: "CuboSapiens/cubosapiens", name: "CuboSapiens", brief: ["One site for free browser tools, games and AI utilities.", "Added scalable SVG logo assets."] },
  { repo: "mohitkumhar/450-dsa", name: "450 DSA Tracker", brief: ["A Flask app to track progress through 450 DSA problems.", "Added a Content Security Policy and extracted templates."] },
  { repo: "mohitkumhar/business-ai-agent", name: "Business AI Agent", brief: ["An AI advisor for small-business owners using their own data.", "Documented core functions."] },
  { repo: "ronisarkarexe/story-spark-ai", name: "StorySpark AI", brief: ["An AI story-writing web app.", "Added dark mode."] },
  { repo: "dupuy/reliabot", name: "Reliabot", brief: ["A tool that keeps Dependabot configuration up to date.", "Tightened when its Python workflow runs."] },
  { repo: "duduboiii123/devfolio-starter", name: "DevFolio Starter", brief: ["A developer portfolio template in plain HTML, CSS and JS.", "Fixed mobile responsiveness."] },
  { repo: "blueMaggie/blueMaggie.github.io", name: "Let's Git homework", brief: ["A course exercise in collaborating through GitHub Pages.", "Contributed a page content change."] },
  { repo: "OpenPrinting/cups", name: "CUPS", brief: ["The open-source printing system from OpenPrinting.", "Proposed a change to its OAuth code."] },
  { repo: "niharika-mente/ThinkBoard", name: "ThinkBoard", brief: ["A notes app for saving ideas at the right moment.", "Proposed better date display on note cards."] },
  { repo: "Kushaal-k/Tessera", name: "Tessera", brief: ["A project with a collaborative code editor.", "Proposed cleaner teardown logic in the editor."] },
  { repo: "imDarshanGK/AI-dev-assistant", name: "AI Dev Assistant", brief: ["An AI helper for developers.", "Proposed a metrics endpoint."] },
  { repo: "aayushraj1010/med-genie", name: "Med-Genie", brief: ["A medical assistant web app.", "Proposed error and loading states for the contributor list."] },
  { repo: "mehrinshamim/jobflow", name: "JobFlow", brief: ["A tool for managing job applications.", "Have a pull request open with the project."] },
  { repo: "yashisrani/List-of-OpenSource-Programs", name: "Open Source Programs List", brief: ["A directory of open-source programs and internships.", "Proposed updated listings in the README."] },
];
