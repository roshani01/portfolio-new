"use client";

import React, { useState } from "react";
import { ExternalLink, Layers, CheckCircle2, ChevronRight, X, Cpu, GitBranch, ArrowRight } from "lucide-react";
import { resumeData, Project } from "@/data/resume";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<"all" | "ai" | "fullstack">("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = resumeData.projects.filter((p) => {
    if (activeFilter === "all") return true;
    return p.category === activeFilter;
  });

  // Render a nice visual mock architecture diagram based on project ID/title
  const renderArchitecture = (title: string) => {
    const lowerTitle = title.toLowerCase();

    if (lowerTitle.includes("job posting") || lowerTitle.includes("recruitment") || lowerTitle.includes("human resources") || lowerTitle.includes("hrms")) {
      return (
        <div className="bg-bg-obsidian rounded-2xl p-6 border border-border-dark font-mono text-[10px] space-y-4 text-text-secondary">
          <div className="text-center font-bold text-neon-cyan uppercase text-xs tracking-wider mb-2">
            Multi-Platform Job Posting / HRMS Agent Workflow
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
            <div className="w-full sm:w-[28%] p-2 rounded-lg bg-[#0f1524] border border-border-dark">
              <span className="text-text-primary block font-bold">FastAPI Route</span>
              <span>Python Gateway</span>
            </div>
            
            <div className="text-neon-cyan sm:rotate-0 rotate-90">➔</div>
            
            <div className="w-full sm:w-[38%] p-3 rounded-lg bg-neon-cyan/5 border border-neon-cyan/20 relative">
              <span className="text-neon-cyan block font-bold flex items-center justify-center gap-1">
                <Cpu className="w-3 h-3 animate-spin-slow" /> LangGraph Core
              </span>
              <span>GPT-4 + LangChain + RAG (pgvector DB)</span>
            </div>
            
            <div className="text-neon-cyan sm:rotate-0 rotate-90">➔</div>
            
            <div className="w-full sm:w-[28%] p-2 rounded-lg bg-[#0f1524] border border-border-dark">
              <span className="text-neon-blue block font-bold">API Channels</span>
              <span>LinkedIn, Naukri, Indeed</span>
            </div>
          </div>
          
          <div className="p-3 bg-[#0c101c] rounded-xl border border-border-dark text-[9px] flex items-center justify-between text-text-secondary">
            <span>📚 pgvector Cosine similarity parses and structures optimized JD drafts</span>
            <span className="text-emerald-400">Self-Correction Active</span>
          </div>
        </div>
      );
    }

    if (lowerTitle.includes("resume")) {
      return (
        <div className="bg-bg-obsidian rounded-2xl p-6 border border-border-dark font-mono text-[10px] space-y-4 text-text-secondary">
          <div className="text-center font-bold text-neon-cyan uppercase text-xs tracking-wider mb-2">
            AI Resume Builder Agentic Architecture
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
            <div className="w-full sm:w-[28%] p-2 rounded-lg bg-[#0f1524] border border-border-dark">
              <span className="text-text-primary block font-bold">Generic CV Input</span>
              <span>FastAPI PDF Upload</span>
            </div>
            
            <div className="text-neon-cyan sm:rotate-0 rotate-90">➔</div>
            
            <div className="w-full sm:w-[38%] p-3 rounded-lg bg-neon-cyan/5 border border-neon-cyan/20">
              <span className="text-neon-cyan block font-bold">LangGraph Nodes</span>
              <span>Gap Check ➜ RAG Synonyms ➜ Competency Injector</span>
            </div>
            
            <div className="text-neon-cyan sm:rotate-0 rotate-90">➔</div>
            
            <div className="w-full sm:w-[28%] p-2 rounded-lg bg-[#0f1524] border border-border-dark">
              <span className="text-neon-blue block font-bold">Output CV</span>
              <span>Target-optimized PDF</span>
            </div>
          </div>
          
          <div className="p-3 bg-[#0c101c] rounded-xl border border-border-dark text-[9px] flex items-center justify-between text-text-secondary">
            <span>🔍 RAG queries vector database (pgvector) to select matching active phrases</span>
            <span className="text-neon-cyan">GPT-4 Engine</span>
          </div>
        </div>
      );
    }

    if (lowerTitle.includes("sales")) {
      return (
        <div className="bg-bg-obsidian rounded-2xl p-6 border border-border-dark font-mono text-[10px] space-y-4 text-text-secondary">
          <div className="text-center font-bold text-neon-purple uppercase text-xs tracking-wider mb-2">
            AI Sales Proposal Generation Agent
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
            <div className="w-full sm:w-[28%] p-2 rounded-lg bg-[#0f1524] border border-border-dark">
              <span className="text-text-primary block font-bold">Lead Inbound</span>
              <span>FastAPI Context</span>
            </div>
            
            <div className="text-neon-cyan sm:rotate-0 rotate-90">➔</div>
            
            <div className="w-full sm:w-[38%] p-3 rounded-lg bg-[#0f1524] border border-neon-purple/20">
              <span className="text-neon-purple block font-bold">Multi-Agent Negotiation</span>
              <span>Pricing Node + Tech Spec Node (LangGraph)</span>
            </div>
            
            <div className="text-neon-cyan sm:rotate-0 rotate-90">➔</div>
            
            <div className="w-full sm:w-[28%] p-2 rounded-lg bg-[#0f1524] border border-border-dark">
              <span className="text-neon-blue block font-bold">Sales Proposal</span>
              <span>Custom PDF / Docx</span>
            </div>
          </div>
          
          <div className="p-3 bg-[#0c101c] rounded-xl border border-border-dark text-[9px] flex items-center justify-between text-text-secondary">
            <span>📈 Semantic search pulls matching case studies based on target client sector</span>
            <span className="text-neon-purple">LangChain + pgvector</span>
          </div>
        </div>
      );
    }

    if (lowerTitle.includes("coach") || lowerTitle.includes("training")) {
      return (
        <div className="bg-bg-obsidian rounded-2xl p-6 border border-border-dark font-mono text-[10px] space-y-4 text-text-secondary">
          <div className="text-center font-bold text-neon-blue uppercase text-xs tracking-wider mb-2">
            Conversational AI Coach Agent Logic
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
            <div className="w-full sm:w-[28%] p-2 rounded-lg bg-[#0f1524] border border-border-dark">
              <span className="text-text-primary block font-bold">Candidate Answer</span>
              <span>FastAPI Streaming Webhook</span>
            </div>
            
            <div className="text-neon-cyan sm:rotate-0 rotate-90">➔</div>
            
            <div className="w-full sm:w-[38%] p-3 rounded-lg bg-neon-cyan/5 border border-neon-blue/20">
              <span className="text-neon-blue block font-bold">LangGraph Evaluator</span>
              <span>Adaptive Difficulty Engine (GPT-4)</span>
            </div>
            
            <div className="text-neon-cyan sm:rotate-0 rotate-90">➔</div>
            
            <div className="w-full sm:w-[28%] p-2 rounded-lg bg-[#0f1524] border border-border-dark">
              <span className="text-neon-purple block font-bold">Real-time Score</span>
              <span>Custom Feedback rubrics</span>
            </div>
          </div>
          
          <div className="p-3 bg-[#0c101c] rounded-xl border border-border-dark text-[9px] flex items-center justify-between text-text-secondary">
            <span>💡 Cosine similarity RAG compares candidate transcript with gold answers</span>
            <span className="text-neon-blue">LangGraph State machine</span>
          </div>
        </div>
      );
    }

    if (lowerTitle.includes("enterprise")) {
      return (
        <div className="bg-bg-obsidian rounded-2xl p-6 border border-border-dark font-mono text-[10px] space-y-4 text-text-secondary">
          <div className="text-center font-bold text-neon-purple uppercase text-xs tracking-wider mb-2">
            Unified Agentic LMS + CRM + RMS Core Dashboard
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-lg bg-[#0f1524] border border-neon-cyan/10">
              <span className="text-neon-cyan block font-bold">AI Resume Builder</span>
              <span>LangChain profile optimizer</span>
            </div>
            <div className="p-3 rounded-lg bg-[#0f1524] border border-neon-blue/10">
              <span className="text-neon-blue block font-bold">AI Training Coach</span>
              <span>Interactive simulator</span>
            </div>
            <div className="p-3 rounded-lg bg-[#0f1524] border border-neon-purple/10">
              <span className="text-neon-purple block font-bold">AI Sales Agent</span>
              <span>Contextual proposal draft</span>
            </div>
          </div>

          <div className="flex justify-between items-center bg-[#0c101c] p-2.5 rounded-lg border border-border-dark text-[9px]">
            <span>🔑 Auth0 Enterprise RBAC</span>
            <span className="text-neon-purple">LLMOps via LangSmith</span>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-bg-obsidian rounded-2xl p-6 border border-border-dark font-mono text-[10px] space-y-4 text-text-secondary">
        <div className="text-center font-bold text-neon-cyan uppercase text-xs tracking-wider mb-2">
          Full-Stack E-commerce Pipeline
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
          <div className="w-full sm:w-[30%] p-2 rounded-lg bg-[#0f1524] border border-border-dark">
            <span className="text-text-primary block font-bold">Frontend UX</span>
            <span>Next.js Static Pages</span>
          </div>
          <div className="text-neon-cyan font-bold sm:rotate-0 rotate-90">➔</div>
          <div className="w-full sm:w-[30%] p-2 rounded-lg bg-[#0f1524] border border-border-dark">
            <span className="text-neon-blue block font-bold">Checkout Webhook</span>
            <span>Razorpay Payments</span>
          </div>
          <div className="text-neon-cyan font-bold sm:rotate-0 rotate-90">➔</div>
          <div className="w-full sm:w-[30%] p-2 rounded-lg bg-[#0f1524] border border-border-dark">
            <span className="text-neon-purple block font-bold">Fulfillment</span>
            <span>BigShip API Delivery</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-bg-obsidian/45">
      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 bg-grid-mesh opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-neon-cyan bg-neon-cyan/10 px-3 py-1.5 rounded-full border border-neon-cyan/20">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-text-primary mt-4 tracking-tight">
            Featured Projects
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-neon-cyan to-neon-blue mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center space-x-3 sm:space-x-4 mb-12">
          {(["all", "ai", "fullstack"] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                activeFilter === filter
                  ? "bg-gradient-to-r from-neon-cyan to-neon-blue text-bg-obsidian border-transparent shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                  : "glass-panel text-text-secondary border-border-dark hover:border-neon-cyan/30 hover:text-neon-cyan"
              }`}
            >
              {filter === "all" ? "All Projects" : filter === "ai" ? "AI / Agents" : "Full-Stack"}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-3xl overflow-hidden border border-border-dark hover:border-neon-cyan/20 hover:scale-[1.01] transition-all duration-300 flex flex-col h-full group"
            >
              {/* Visual Card Top Block */}
              <div className="bg-[#0f1524] px-6 py-5 border-b border-border-dark flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-neon-cyan" />
                  <span className="text-[10px] text-text-secondary uppercase font-semibold font-mono tracking-wider">
                    {project.category === "ai" ? "AI Agents Project" : "Full Stack app"}
                  </span>
                </div>
                <span className="text-[10px] text-text-secondary font-mono">{project.duration}</span>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-text-primary mb-3 group-hover:text-neon-cyan transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed mb-6 font-normal">
                    {project.highlights[0]}
                  </p>
                </div>

                {/* Tech tags */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.slice(0, 5).map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className="text-[9px] font-semibold bg-bg-obsidian border border-border-dark text-text-secondary px-2 py-0.5 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="text-[9px] font-bold text-neon-cyan bg-neon-cyan/10 px-2 py-0.5 rounded-md">
                        +{project.technologies.length - 5} more
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full flex items-center justify-center space-x-2 bg-[#0f1524] hover:bg-neon-cyan/10 border border-border-dark hover:border-neon-cyan/30 text-xs font-semibold text-text-primary hover:text-neon-cyan py-3 rounded-xl transition-all duration-300 cursor-pointer"
                  >
                    <Layers className="w-4 h-4" />
                    <span>View Architecture</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg-obsidian/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-2xl rounded-3xl glass-panel border border-border-dark shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="bg-[#0f1524] px-6 py-5 border-b border-border-dark flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-neon-cyan" />
                <h3 className="text-sm font-bold text-text-primary">{selectedProject.title}</h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-[#131b2e] transition-colors cursor-pointer"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-6">
              
              {/* Detailed Description */}
              <div>
                <span className="text-[10px] font-bold text-neon-cyan uppercase tracking-widest block mb-2 font-mono">
                  Overview
                </span>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-normal">
                  {selectedProject.detailedDescription || selectedProject.highlights[0]}
                </p>
              </div>

              {/* Architecture Render */}
              <div>
                <span className="text-[10px] font-bold text-neon-purple uppercase tracking-widest block mb-3 font-mono">
                  System Architecture
                </span>
                {renderArchitecture(selectedProject.title)}
              </div>

              {/* Full Tech Stack */}
              <div>
                <span className="text-[10px] font-bold text-neon-cyan uppercase tracking-widest block mb-3 font-mono">
                  Full Tech Stack
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-semibold bg-bg-obsidian text-text-primary border border-border-dark px-3 py-1.5 rounded-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Features / Highlights */}
              <div>
                <span className="text-[10px] font-bold text-neon-cyan uppercase tracking-widest block mb-3 font-mono">
                  Key Achievements
                </span>
                <ul className="space-y-2 text-xs text-text-secondary leading-relaxed">
                  {selectedProject.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle2 className="w-4 h-4 mr-2.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-[#0f1524]/60 border-t border-border-dark flex justify-end">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2.5 bg-neon-cyan text-bg-obsidian text-xs font-bold rounded-xl hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
