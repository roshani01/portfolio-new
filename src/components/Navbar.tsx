"use client";

import React, { useState, useEffect } from "react";
import { MessageSquareCode, Menu, X, ArrowUpRight } from "lucide-react";
import { resumeData } from "@/data/resume";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section spy logic
      const sections = ["hero", "experience", "projects", "skills", "contact"];
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "About", id: "hero" },
    { label: "Experience", id: "experience" },
    { label: "Projects", id: "projects" },
    { label: "Skills", id: "skills" },
    { label: "Contact", id: "contact" },
  ];

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg-obsidian/85 backdrop-blur-md border-b border-border-dark py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div
          onClick={() => handleNavClick("hero")}
          className="flex items-center space-x-2 cursor-pointer group"
        >
          <div className="w-10 h-10 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
            <svg className="w-full h-full stroke-[1.5]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
                <filter id="logo-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              <path d="M32 35L17 50L32 65" stroke="url(#logo-grad)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M68 35L83 50L68 65" stroke="url(#logo-grad)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="50" cy="50" r="9" fill="url(#logo-grad)" filter="url(#logo-glow)" />
              <line x1="50" y1="25" x2="50" y2="41" stroke="#3b82f6" strokeWidth="2.5" strokeDasharray="3 3" />
              <line x1="50" y1="59" x2="50" y2="75" stroke="#3b82f6" strokeWidth="2.5" strokeDasharray="3 3" />
              <line x1="25" y1="50" x2="41" y2="50" stroke="#06b6d4" strokeWidth="2.5" strokeDasharray="3 3" />
              <line x1="59" y1="50" x2="75" y2="50" stroke="#06b6d4" strokeWidth="2.5" strokeDasharray="3 3" />
              <circle cx="50" cy="22" r="3.5" fill="#3b82f6" />
              <circle cx="50" cy="78" r="3.5" fill="#3b82f6" />
              <circle cx="22" cy="50" r="3.5" fill="#06b6d4" />
              <circle cx="78" cy="50" r="3.5" fill="#06b6d4" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-text-primary font-bold text-sm tracking-wide group-hover:text-neon-cyan transition-colors duration-300">
              {resumeData.profile.name}
            </span>
            <span className="text-[10px] text-neon-blue font-semibold tracking-wider uppercase">
              Full Stack AI
            </span>
          </div>
        </div>

        {/* Desktop Nav Items */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-sm font-medium tracking-wide transition-colors duration-300 cursor-pointer relative py-1 ${
                activeSection === item.id
                  ? "text-neon-cyan"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-neon-cyan rounded-full shadow-[0_0_8px_#06b6d4]" />
              )}
            </button>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            onClick={() => {
              const el = document.getElementById("ai-chat-trigger");
              if (el) el.click();
            }}
            className="flex items-center space-x-2 text-xs font-semibold px-4 py-2 rounded-xl glass-panel text-neon-cyan border border-neon-cyan/30 hover:border-neon-cyan hover:bg-neon-cyan/10 transition-all duration-300 shadow-sm"
          >
            <MessageSquareCode className="w-4 h-4" />
            <span>AI Assistant</span>
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("contact");
            }}
            className="flex items-center space-x-1 text-xs font-semibold bg-gradient-to-r from-neon-cyan to-neon-blue text-bg-obsidian px-4 py-2 rounded-xl hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all duration-300"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-3">
          <button
            onClick={() => {
              const el = document.getElementById("ai-chat-trigger");
              if (el) el.click();
            }}
            className="p-2 rounded-lg glass-panel text-neon-cyan border border-neon-cyan/20"
            aria-label="AI Assistant"
          >
            <MessageSquareCode className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-text-primary p-2 focus:outline-none"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed top-[73px] left-0 w-full h-[calc(100vh-73px)] bg-bg-obsidian/95 backdrop-blur-lg border-t border-border-dark flex flex-col justify-between py-12 px-8 transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col space-y-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-left text-2xl font-bold tracking-wide transition-colors ${
                activeSection === item.id ? "text-neon-cyan" : "text-text-secondary"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col space-y-4">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("contact");
            }}
            className="flex items-center justify-center space-x-2 text-center text-base font-bold bg-gradient-to-r from-neon-cyan to-neon-blue text-bg-obsidian py-4 rounded-xl shadow-lg"
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </nav>
  );
}
