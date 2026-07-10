"use client";

import React from "react";
import { Briefcase, Calendar, MapPin, ChevronRight } from "lucide-react";
import { resumeData } from "@/data/resume";

export default function Experience() {
  // Mapping roles to some tags to show on experience cards
  const tagsMap: Record<string, string[]> = {
    "Hawk Sense Business Solutions Pvt. Ltd.": ["Next.js", "LangGraph", "LangChain", "OpenAI GPT-4", "PostgreSQL"],
    "KDigital Technologies Pvt Ltd": ["Next.js", "LangGraph", "LangChain", "Auth0", "Razorpay", "BigShip"],
    "Digital Edify Technologies Pvt Ltd": ["Next.js", "React Query", "Redux Toolkit", "PostgreSQL"]
  };

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-bg-obsidian">
      {/* Visual Decoration */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-neon-cyan/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-neon-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-neon-cyan bg-neon-cyan/10 px-3 py-1.5 rounded-full border border-neon-cyan/20">
            Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-text-primary mt-4 tracking-tight">
            Professional Experience
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-neon-cyan to-neon-blue mx-auto mt-4 rounded-full" />
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-border-dark max-w-4xl mx-auto pl-6 sm:pl-10 space-y-12">
          {resumeData.experiences.map((exp, idx) => {
            const tags = tagsMap[exp.company] || [];
            return (
              <div key={idx} className="relative group">
                
                {/* Timeline Node Ring */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-bg-obsidian border-2 border-border-dark group-hover:border-neon-cyan flex items-center justify-center transition-colors duration-300 shadow-[0_0_8px_rgba(0,0,0,0.8)]">
                  <div className="w-2.5 h-2.5 rounded-full bg-border-dark group-hover:bg-neon-cyan transition-colors duration-300" />
                </div>

                {/* Experience Card */}
                <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-border-dark hover:border-neon-cyan/25 transition-all duration-300 shadow-md group-hover:shadow-[0_10px_30px_rgba(6,182,212,0.03)] relative">
                  
                  {/* Glowing Edge Line */}
                  <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-gradient-to-b from-neon-cyan to-neon-blue rounded-l-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Header Row */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-text-primary group-hover:text-neon-cyan transition-colors">
                        {exp.role}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-1.5 text-xs text-text-secondary font-medium">
                        <span className="flex items-center text-text-primary">
                          <Briefcase className="w-3.5 h-3.5 mr-1.5 text-neon-blue" />
                          {exp.company}
                        </span>
                        <span className="flex items-center">
                          <MapPin className="w-3.5 h-3.5 mr-1.5 text-text-secondary" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="inline-flex items-center space-x-1.5 bg-[#0f1524] border border-border-dark text-text-secondary text-xs px-3 py-1.5 rounded-full self-start md:self-center font-mono">
                      <Calendar className="w-3.5 h-3.5 text-neon-cyan" />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  {/* Highlights Bullet Points */}
                  <ul className="space-y-3 mb-6 text-sm text-text-secondary leading-relaxed font-normal">
                    {exp.highlights.map((bullet, bulletIdx) => (
                      <li key={bulletIdx} className="flex items-start">
                        <ChevronRight className="w-4 h-4 mr-2.5 text-neon-cyan shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack badge container */}
                  {tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-border-dark">
                      {tags.map((tag, tagIdx) => (
                        <span
                          key={tagIdx}
                          className="text-[10px] font-semibold bg-[#0f1524] text-neon-cyan border border-neon-cyan/20 px-2.5 py-1 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
