"use client";

import React, { useState, useEffect } from "react";
import { ArrowDown, Mail, Cpu, Sparkles, Send } from "lucide-react";
import { resumeData } from "@/data/resume";

export default function Hero() {
  const titles = ["Full Stack AI Developer", "AI Agent Engineer", "Next.js SaaS Developer", "LangGraph & LLM Specialist"];
  const [titleIdx, setTitleIdx] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = titles[titleIdx];
    
    const tick = () => {
      if (!isDeleting) {
        setDisplayedText(currentFullText.substring(0, displayedText.length + 1));
        if (displayedText === currentFullText) {
          timer = setTimeout(() => setIsDeleting(true), 1500); // Wait before delete
          return;
        }
      } else {
        setDisplayedText(currentFullText.substring(0, displayedText.length - 1));
        if (displayedText === "") {
          setIsDeleting(false);
          setTitleIdx((prev) => (prev + 1) % titles.length);
          return;
        }
      }

      const speed = isDeleting ? 30 : 80;
      timer = setTimeout(tick, speed);
    };

    timer = setTimeout(tick, 100);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, titleIdx]);

  // Tab selection for the right-hand visual showcase card
  const [activeTab, setActiveTab] = useState<"profile" | "terminal">("profile");

  // Mock console log terminal inputs for the visual agent card
  const [logs, setLogs] = useState<string[]>([
    "▶ initializing LangGraph Agent...",
    "✔ loaded OpenAI GPT-4 model",
    "✔ connected to pgvector instance"
  ]);

  useEffect(() => {
    const mockEvents = [
      "ℹ fetching job description database...",
      "▶ running RAG search on candidate resumes...",
      "✔ found 4 highly relevant profiles (match > 87%)",
      "▶ publishing to LinkedIn & Naukri APIs...",
      "✔ job listings deployed successfully!",
      "▶ listening for incoming applications...",
      "▶ analyzing candidate profiles with LangChain..."
    ];

    let idx = 0;
    const interval = setInterval(() => {
      setLogs((prev) => {
        const nextLogs = [...prev, mockEvents[idx]];
        if (nextLogs.length > 5) nextLogs.shift();
        return nextLogs;
      });
      idx = (idx + 1) % mockEvents.length;
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen relative flex items-center justify-center pt-24 pb-16 overflow-hidden bg-grid-mesh"
    >
      {/* Background Radial Glows */}
      <div className="absolute inset-0 radial-glow-1 z-0 pointer-events-none" />
      <div className="absolute inset-0 radial-glow-2 z-0 pointer-events-none" />

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        
        {/* Left Side: Headline & Bio */}
        <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
          {/* Animated Status Tag */}
          <div className="inline-flex items-center space-x-2 bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan px-3 py-1.5 rounded-full text-xs font-semibold max-w-fit shadow-[0_0_15px_rgba(6,182,212,0.1)]">
            <Cpu className="w-4.5 h-4.5 animate-spin-slow text-neon-cyan" />
            <span className="tracking-wide uppercase">Open for Opportunities</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-text-primary tracking-tight leading-[1.1]">
            Hi, I'm <span className="bg-gradient-to-r from-neon-cyan to-neon-blue bg-clip-text text-transparent">{resumeData.profile.name}</span>
          </h1>

          <div className="h-10 sm:h-12 flex items-center">
            <p className="text-xl sm:text-2xl font-bold text-neon-cyan border-r-2 border-neon-cyan pr-2 animate-typing whitespace-nowrap overflow-hidden">
              {displayedText}
            </p>
          </div>

          <p className="text-text-secondary text-base sm:text-lg max-w-xl leading-relaxed font-normal">
            {resumeData.profile.summary}
          </p>

          {/* Social Links */}
          <div className="flex items-center space-x-4 pt-2">
            <a
              href={resumeData.profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass-panel text-text-secondary hover:text-neon-cyan border border-border-dark hover:border-neon-cyan/30 transition-all duration-300 flex items-center justify-center"
              aria-label="GitHub Profile"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
            </a>
            <a
              href={resumeData.profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass-panel text-text-secondary hover:text-neon-cyan border border-border-dark hover:border-neon-cyan/30 transition-all duration-300 flex items-center justify-center"
              aria-label="LinkedIn Profile"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a
              href={`mailto:${resumeData.profile.email}`}
              className="p-3 rounded-xl glass-panel text-text-secondary hover:text-neon-cyan border border-border-dark hover:border-neon-cyan/30 transition-all duration-300"
              aria-label="Email Me"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <button
              onClick={() => {
                const el = document.getElementById("ai-chat-trigger");
                if (el) el.click();
              }}
              className="flex items-center justify-center space-x-2 bg-gradient-to-r from-neon-cyan to-neon-blue text-bg-obsidian font-bold px-8 py-4 rounded-2xl shadow-lg shadow-neon-cyan/20 hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] hover:scale-[1.02] transition-all duration-300 group cursor-pointer"
            >
              <Sparkles className="w-5 h-5 animate-pulse text-bg-obsidian" />
              <span>Try My AI Assistant</span>
            </button>
            
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center justify-center space-x-2 glass-panel text-text-primary hover:text-neon-cyan border border-border-dark hover:border-neon-cyan/30 font-bold px-8 py-4 rounded-2xl transition-all duration-300"
            >
              <span>Get in Touch</span>
            </a>
          </div>
        </div>

        {/* Right Side: Interactive AI Agent Terminal / Profile Credentials Visualizer */}
        <div className="lg:col-span-5 w-full flex justify-center">
          <div className="w-full max-w-[420px] rounded-3xl overflow-hidden glass-panel border border-border-dark shadow-2xl relative group hover:border-neon-cyan/30 transition-all duration-500 animate-float flex flex-col min-h-[380px]">
            
            {/* Tab Controls */}
            <div className="bg-[#0f1524] px-4 pt-4 flex border-b border-border-dark items-center justify-between">
              <div className="flex space-x-2">
                <button
                  onClick={() => setActiveTab("profile")}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-t-xl transition-all duration-300 border-t border-x cursor-pointer ${
                    activeTab === "profile"
                      ? "bg-[#090d16] border-border-dark text-neon-cyan"
                      : "bg-transparent border-transparent text-text-secondary hover:text-text-primary"
                  }`}
                >
                  Highlights
                </button>
                <button
                  onClick={() => setActiveTab("terminal")}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-t-xl transition-all duration-300 border-t border-x cursor-pointer ${
                    activeTab === "terminal"
                      ? "bg-[#090d16] border-border-dark text-neon-cyan"
                      : "bg-transparent border-transparent text-text-secondary hover:text-text-primary"
                  }`}
                >
                  Agent Logs
                </button>
              </div>
              <span className="w-4 h-4 rounded-full bg-neon-cyan/20 flex items-center justify-center animate-ping mb-2 mr-2">
                <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan" />
              </span>
            </div>

            {/* Tab Contents */}
            <div className="flex-1 bg-[#090d16] p-6 flex flex-col justify-between">
              {activeTab === "profile" ? (
                /* Profile Stats Grid Layout */
                <div className="space-y-6 animate-fade-in">
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-xl bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center text-neon-cyan">
                      <Cpu className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <span className="text-[10px] text-text-secondary uppercase tracking-widest block font-mono">Expertise Snapshot</span>
                      <h4 className="text-sm font-bold text-text-primary">Roshani Mahajan</h4>
                    </div>
                  </div>

                  {/* Core Metrics Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-[#0f1524] border border-border-dark hover:border-neon-cyan/20 transition-all duration-300">
                      <span className="text-[10px] text-text-secondary block uppercase font-mono">Experience</span>
                      <span className="text-lg font-black text-neon-cyan">1+ Years</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#0f1524] border border-border-dark hover:border-neon-blue/20 transition-all duration-300">
                      <span className="text-[10px] text-text-secondary block uppercase font-mono">AI Agents Deployed</span>
                      <span className="text-lg font-black text-neon-blue">4 Active</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#0f1524] border border-border-dark hover:border-neon-purple/20 transition-all duration-300">
                      <span className="text-[10px] text-text-secondary block uppercase font-mono">Completed Projects</span>
                      <span className="text-lg font-black text-neon-purple">3 Major</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#0f1524] border border-border-dark hover:border-neon-cyan/20 transition-all duration-300">
                      <span className="text-[10px] text-text-secondary block uppercase font-mono">LLMOps</span>
                      <span className="text-lg font-black text-neon-cyan">LangSmith</span>
                    </div>
                  </div>

                  {/* Core Strengths Callout */}
                  <div className="p-3 bg-[#0c101c] rounded-xl border border-border-dark text-[10px] text-text-secondary font-mono flex items-center space-x-2">
                    <span className="text-emerald-400 font-bold">✔</span>
                    <span>LangGraph State-charts & Python FastAPI microservices.</span>
                  </div>
                </div>
              ) : (
                /* Terminal Logger Panel */
                <div className="font-mono text-xs text-emerald-400 space-y-3 min-h-[220px] animate-fade-in">
                  <span className="text-[10px] text-text-secondary font-mono block uppercase tracking-wider mb-2">Live Agent Event Stream</span>
                  {logs.map((log, i) => (
                    <div
                      key={i}
                      className={`transition-all duration-500 ${
                        log.includes("✔") ? "text-cyan-400" : log.includes("▶") ? "text-neon-purple" : "text-emerald-400"
                      }`}
                    >
                      {log}
                    </div>
                  ))}
                  <div className="flex items-center space-x-1">
                    <span className="text-neon-cyan">ros-dev$</span>
                    <span className="w-2.5 h-4 bg-neon-cyan animate-pulse" />
                  </div>
                </div>
              )}
            </div>

            {/* Card Footer Control panel */}
            <div className="p-4 bg-[#0f1524]/80 border-t border-border-dark flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-[10px] text-text-secondary uppercase tracking-wider font-semibold">Active Agent Loop</span>
                <span className="text-xs text-neon-cyan font-bold">LangGraph Active</span>
              </div>
              <div className="px-2.5 py-1 text-[10px] bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan rounded-md font-bold">
                108ms latency
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Button */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-1 opacity-70 hover:opacity-100 transition-opacity duration-300">
        <span className="text-[10px] text-text-secondary uppercase tracking-widest font-semibold">Explore Profile</span>
        <button
          onClick={() => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" })}
          className="p-2 rounded-full glass-panel border border-border-dark text-text-secondary hover:text-neon-cyan cursor-pointer transition-colors duration-300"
          aria-label="Scroll Down"
        >
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
