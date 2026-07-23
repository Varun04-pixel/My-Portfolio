import { useState } from "react";

const projectList = [
  {
    id: "forensics",
    cmd: "01_digital_forensics",
    title: "Digital Forensics Analyzer",
    category: "Cybersecurity",
    status: "DEPLOYED",
    deployed: true,
    desc: "Digital evidence integrity validator using SHA-256 hashing to inspect and verify file authenticity. (Vibe coded)",
    tech: ["Python", "Cryptography", "SHA-256"],
    live: "https://digital-forensics-analyzer.onrender.com/",
    github: "https://github.com/Varun04-pixel/Digital-Forensics-Analyzer",
  },
  {
    id: "notex",
    cmd: "02_notebook_notex",
    title: "Notebook App (NoteX)",
    category: "Full-Stack",
    status: "DEPLOYED",
    deployed: true,
    desc: "Full-stack note management application with user authentication and dynamic animated background.",
    tech: ["React", "Node.js", "Express", "Bootstrap"],
    live: "https://notex-05nv.onrender.com/",
    github: "https://github.com/Varun04-pixel/NoteBook-app",
  },
  {
    id: "keylogger",
    cmd: "03_keylogger_util",
    title: "Keylogger",
    category: "Cybersecurity",
    status: "SOURCE ONLY",
    deployed: false,
    desc: "Keystroke monitoring and logging utility built for ethical hacking and local system analysis.",
    tech: ["Python"],
    live: null,
    github: "https://github.com/Varun04-pixel/keyLogger",
  },
  {
    id: "newsx",
    cmd: "04_newsx_aggregator",
    title: "NewsX",
    category: "Full-Stack",
    status: "SOURCE ONLY",
    deployed: false,
    desc: "Real-time news aggregator delivering categorized live global headlines via REST APIs.",
    tech: ["React", "BootStrap", "News API"],
    live: null,
    github: "https://github.com/Varun04-pixel/News-App",
  },
  {
    id: "aichat",
    cmd: "05_ai_chat_assistant",
    title: "AI Chat Assistant",
    category: "AI & Web",
    status: "DEPLOYED",
    deployed: true,
    desc: "Interactive AI assistant with real-time streaming responses, dark mode, and context persistence.",
    tech: ["React", "Node.js", "Gemini API"],
    live: "https://ai-async.onrender.com/",
    github: "https://github.com/Varun04-pixel/AI-Chat",
  },
  {
    id: "urlshortener",
    cmd: "06_url_shortener",
    title: "URL Shortener",
    category: "Full-Stack",
    status: "DEPLOYED",
    deployed: true,
    desc: "Custom URL alias generator with redirect tracking, click analytics, and short code hashing.",
    tech: ["Node.js", "MongoDB", "Express"],
    live: "https://url-outr.onrender.com/",
    github: "https://github.com/Varun04-pixel/URL-shortener",
  },
  {
    id: "weather",
    cmd: "07_weather_app",
    title: "Weather App",
    category: "Web App",
    status: "DEPLOYED",
    deployed: true,
    desc: "Location-based forecast dashboard with live wind speed, humidity, and atmospheric metrics.",
    tech: ["JavaScript", "OpenWeather API", "Tailwind"],
    live: "https://weather-app-ardd.onrender.com",
    github: "https://github.com/Varun04-pixel/Weather-app",
  },
  {
    id: "textutils",
    cmd: "08_textutils_tool",
    title: "TextUtils",
    category: "Utilities",
    status: "DEPLOYED",
    deployed: true,
    desc: "Lightweight text manipulation toolkit featuring word counters, casing conversions, and format cleanup.",
    tech: ["React", "Bootstrap"],
    live: "https://textutils-7zu9.onrender.com/",
    github: "https://github.com/Varun04-pixel/TextUtils",
  },
];

export default function ProjectsTerminal() {
  const [activeId, setActiveId] = useState("forensics");
  const active = projectList.find((p) => p.id === activeId) || projectList[0];

  return (
    <section id="projects" className="bg-emerald-950/6 px-4 py-16 font-mono sm:px-8 md:px-12 lg:px-24 lg:py-20">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Title */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs text-emerald-400 font-bold uppercase tracking-widest">
              CLI Project Directory
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Terminal Vault
          </h2>
        </div>

          <div className="w-full rounded-2xl border border-slate-800/90 bg-[#0b0f17]/95 p-4 shadow-2xl backdrop-blur-md sm:p-6">
            
            {/* Terminal Window Header Bar */}
            <div className="mb-4 flex items-center justify-between border-b border-slate-800/80 pb-3 sm:mb-6 sm:pb-4">
              <div className="flex items-center gap-2">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-red-500/80 sm:h-3 sm:w-3"></span>
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-yellow-500/80 sm:h-3 sm:w-3"></span>
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-green-500/80 sm:h-3 sm:w-3"></span>
                <span className="ml-2 text-[10px] text-slate-500 sm:text-xs">varun_async-station:~/projects</span>
              </div>
              <span className="hidden text-xs text-slate-500 sm:inline-block">
                avg project errors: 8+
              </span>
            </div>

            {/* 2-Column Console Interface */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column: Command List (4 Cols) */}
              <div className="max-h-[260px] space-y-1.5 overflow-y-auto pr-1 custom-scrollbar sm:max-h-[320px] lg:col-span-5 lg:max-h-[380px] lg:border-r lg:border-slate-800/80 lg:pr-6">
                <div className="mb-2 px-2 text-[10px] uppercase tracking-wider text-slate-500 sm:mb-3 sm:text-[11px]">
                  $ select --repository
                </div>

                {projectList.map((project) => {
                  const isSelected = project.id === activeId;
                  return (
                    <button
                      key={project.id}
                      onClick={() => setActiveId(project.id)}
                      className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-[11px] font-mono transition-all sm:px-3 sm:text-xs ${
                        isSelected
                          ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-bold"
                          : "text-slate-400 hover:bg-slate-900/80 hover:text-slate-200 border border-transparent"
                      }`}
                    >
                      <span className="truncate pr-2">
                        <span className="text-emerald-400 font-bold mr-1.5">&gt;</span>
                        {project.cmd}
                      </span>

                      {/* Status indicator pill */}
                      {project.deployed ? (
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                          LIVE
                        </span>
                      ) : (
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
                          CODE
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Right Column: Interactive Output Screen (7 Cols) */}
              <div className="mt-4 flex min-h-[280px] flex-col justify-between rounded-xl border border-slate-800/80 bg-slate-950/80 p-4 sm:mt-0 sm:min-h-[360px] sm:p-6 lg:col-span-7">
                <div>
                  {/* Category & Status Row */}
                  <div className="mb-3 flex items-center justify-between border-b border-slate-800/80 pb-2 text-[11px] sm:pb-3 sm:text-xs">
                    <span className="text-emerald-400 font-bold tracking-wider">
                      {active.category}
                    </span>

                    {active.deployed ? (
                      <span className="flex items-center gap-1.5 text-emerald-400 font-bold text-[11px]">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        DEPLOYED
                      </span>
                    ) : (
                      <span className="text-amber-400 font-bold text-[11px]">
                        SOURCE ONLY
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="mb-2 text-lg font-bold text-white sm:mb-3 sm:text-xl">
                    {active.title}
                  </h3>

                  {/* Description */}
                  <p className="mb-4 text-[11px] leading-relaxed text-slate-300 sm:mb-6 sm:text-sm">
                    {active.desc}
                  </p>

                  {/* Tech Tags */}
                  <div className="mb-6">
                    <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">
                      TECH_STACK
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {active.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-lg"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Links Bar */}
                <div className="mt-4 flex flex-col gap-2 border-t border-slate-800/80 pt-3 text-[11px] sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-4 sm:text-xs">
                  {/* Live Link */}
                  {active.deployed ? (
                    <a
                      href={active.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 rounded-lg bg-emerald-600/90 px-3 py-2 font-semibold text-white transition hover:bg-emerald-500 sm:px-4"
                    >
                      <span>Launch Live Demo</span>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  ) : (
                    <span className="text-slate-500 text-xs italic px-2 py-1">
                      // Not hosted on live server
                    </span>
                  )}

                  {/* GitHub Repo Link */}
                  <a
                    href={active.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-slate-300 transition hover:border-slate-700 hover:text-white sm:px-4"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    <span>Inspect Code</span>
                  </a>
                </div>

              </div>
            </div>

          </div>

      </div>
    </section>
  );
}