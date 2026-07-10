import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import AIAssistant from "@/components/AIAssistant";

export default function Home() {
  return (
    <div className="min-h-screen bg-bg-obsidian text-text-primary selection:bg-neon-cyan/30 selection:text-neon-cyan">
      {/* Sticky navigation */}
      <Navbar />

      <main className="relative">
        {/* Sections */}
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>

      {/* Floating AI Agent Assistant */}
      <AIAssistant />
    </div>
  );
}
