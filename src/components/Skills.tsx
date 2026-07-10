"use client";

import React, { useState } from "react";
import { Cpu, Terminal, Layout, Database, Cloud, FileText } from "lucide-react";
import { resumeData } from "@/data/resume";

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("AI / LLM");

  const iconsMap: Record<string, React.ReactNode> = {
    "AI / LLM": <Cpu className="w-5 h-5" />,
    "Languages": <Terminal className="w-5 h-5" />,
    "Frontend": <Layout className="w-5 h-5" />,
    "Backend": <Database className="w-5 h-5" />,
    "Database": <Database className="w-5 h-5" />,
    "Cloud & DevOps": <Cloud className="w-5 h-5" />,
  };

  const colorsMap: Record<string, string> = {
    "AI / LLM": "neon-cyan",
    "Languages": "neon-blue",
    "Frontend": "neon-purple",
    "Backend": "neon-cyan",
    "Database": "neon-blue",
    "Cloud & DevOps": "neon-purple",
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-bg-obsidian">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/2 left-0 w-80 h-80 bg-neon-cyan/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-neon-cyan bg-neon-cyan/10 px-3 py-1.5 rounded-full border border-neon-cyan/20">
            Skills
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-text-primary mt-4 tracking-tight">
            Technical Arsenal
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-neon-cyan to-neon-blue mx-auto mt-4 rounded-full" />
        </div>

        {/* Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
          
          {/* Left Column: Category Selectors */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-none shrink-0">
            {resumeData.skills.map((skillGroup, idx) => {
              const isActive = selectedCategory === skillGroup.category;
              const color = colorsMap[skillGroup.category] || "neon-cyan";
              const icon = iconsMap[skillGroup.category] || <Cpu className="w-5 h-5" />;
              
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedCategory(skillGroup.category)}
                  className={`w-full flex items-center space-x-3 px-5 py-4 rounded-2xl border text-left transition-all duration-300 group cursor-pointer whitespace-nowrap lg:whitespace-normal shrink-0 lg:shrink ${
                    isActive
                      ? `bg-${color}/10 border-${color}/30 text-text-primary shadow-sm`
                      : "glass-panel border-border-dark text-text-secondary hover:text-text-primary hover:border-neon-cyan/30"
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                      isActive
                        ? `bg-${color}/20 border-${color}/40 text-text-primary`
                        : "bg-[#0f1524] border-border-dark text-text-secondary group-hover:text-neon-cyan"
                    }`}
                  >
                    {icon}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold tracking-wider uppercase">
                      {skillGroup.category}
                    </span>
                    <span className="text-[10px] text-text-secondary mt-0.5">
                      {skillGroup.items.length} Technologies
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Skills Grid */}
          <div className="lg:col-span-8">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-border-dark min-h-[350px] flex flex-col justify-between">
              
              {/* Category Header */}
              <div className="flex items-center space-x-3 mb-8 pb-4 border-b border-border-dark">
                <div className="w-10 h-10 rounded-xl bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center text-neon-cyan">
                  {iconsMap[selectedCategory]}
                </div>
                <div>
                  <h3 className="text-base font-bold text-text-primary uppercase tracking-wider font-mono">
                    {selectedCategory}
                  </h3>
                  <p className="text-[10px] text-text-secondary mt-0.5">
                    Core framework expertise & tools
                  </p>
                </div>
              </div>

              {/* Badges Matrix */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 flex-1">
                {resumeData.skills
                  .find((g) => g.category === selectedCategory)
                  ?.items.map((skill, idx) => (
                    <div
                      key={idx}
                      className="flex items-center space-x-3 p-4 rounded-2xl bg-[#0f1524] border border-border-dark hover:border-neon-cyan/30 hover:shadow-[0_0_15px_rgba(6,182,212,0.02)] transition-all duration-300 group"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan group-hover:bg-neon-blue transition-colors" />
                      <span className="text-xs font-bold text-text-secondary group-hover:text-text-primary transition-colors">
                        {skill}
                      </span>
                    </div>
                  ))}
              </div>

              {/* Bottom Callout */}
              <div className="mt-8 pt-4 border-t border-border-dark flex items-center justify-between text-[10px] text-text-secondary font-mono">
                <span>⚡ Production-grade knowledge</span>
                <span className="text-neon-cyan">Updated 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* Education Detail */}
        <div className="mt-20 max-w-4xl mx-auto glass-panel rounded-3xl p-6 sm:p-8 border border-border-dark hover:border-neon-purple/20 transition-colors">
          <span className="text-[10px] font-bold text-neon-purple uppercase tracking-widest block mb-4 font-mono">
            Education
          </span>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h4 className="text-base font-bold text-text-primary">
                {resumeData.education[0].degree} in {resumeData.education[0].field}
              </h4>
              <p className="text-xs text-text-secondary mt-1">
                {resumeData.education[0].school} · {resumeData.education[0].location}
              </p>
            </div>
            <div className="px-3 py-1.5 rounded-full bg-[#0f1524] border border-border-dark text-text-secondary text-xs font-mono">
              {resumeData.education[0].duration}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
