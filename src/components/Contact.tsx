"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { resumeData } from "@/data/resume";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus("error");
      setErrorMsg("Please fill out all required fields.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
        setErrorMsg(data.message || "Failed to submit message.");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMsg("An unexpected network error occurred.");
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-bg-obsidian/45">
      {/* Mesh Background */}
      <div className="absolute inset-0 bg-grid-mesh opacity-10 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-neon-cyan/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-neon-cyan bg-neon-cyan/10 px-3 py-1.5 rounded-full border border-neon-cyan/20">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-text-primary mt-4 tracking-tight">
            Get In Touch
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-neon-cyan to-neon-blue mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          
          {/* Left Column: Info Cards */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <h3 className="text-xl font-bold text-text-primary">
              Let's build something exceptional together
            </h3>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-normal">
              Whether you are looking to hire a Full Stack AI Developer for your engineering team, need help building custom LLM agents (LangGraph/LangChain), or want to discuss enterprise SaaS architectures, drop me a message.
            </p>

            <div className="space-y-4 pt-4">
              {/* Email */}
              <div className="flex items-center space-x-4 p-4 rounded-2xl glass-panel border border-border-dark">
                <div className="w-10 h-10 rounded-xl bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center text-neon-cyan shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-text-secondary uppercase font-semibold font-mono">Email Me</span>
                  <a href={`mailto:${resumeData.profile.email}`} className="text-xs sm:text-sm font-bold text-text-primary hover:text-neon-cyan transition-colors block mt-0.5">
                    {resumeData.profile.email}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center space-x-4 p-4 rounded-2xl glass-panel border border-border-dark">
                <div className="w-10 h-10 rounded-xl bg-neon-blue/10 border border-neon-blue/20 flex items-center justify-center text-neon-blue shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-text-secondary uppercase font-semibold font-mono">Call / WhatsApp</span>
                  <a href={`tel:${resumeData.profile.phone}`} className="text-xs sm:text-sm font-bold text-text-primary hover:text-neon-cyan transition-colors block mt-0.5">
                    {resumeData.profile.phone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center space-x-4 p-4 rounded-2xl glass-panel border border-border-dark">
                <div className="w-10 h-10 rounded-xl bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center text-neon-purple shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-text-secondary uppercase font-semibold font-mono">Based In</span>
                  <span className="text-xs sm:text-sm font-bold text-text-primary block mt-0.5">
                    {resumeData.profile.location}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-border-dark">
              
              {status === "success" ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-lg font-bold text-text-primary">Message Sent Successfully!</h4>
                  <p className="text-xs text-text-secondary max-w-sm mx-auto">
                    Thank you for reaching out. Roshani's agent will log your query, and she will reply as soon as possible.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="px-6 py-2.5 bg-[#0f1524] border border-border-dark hover:border-neon-cyan/35 text-xs text-text-primary hover:text-neon-cyan rounded-xl transition-all cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-[10px] font-bold text-text-secondary uppercase tracking-wider font-mono">
                        Name <span className="text-neon-cyan">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full bg-bg-obsidian border border-border-dark focus:border-neon-cyan rounded-xl px-4 py-3 text-xs text-text-primary focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-[10px] font-bold text-text-secondary uppercase tracking-wider font-mono">
                        Email Address <span className="text-neon-cyan">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="w-full bg-bg-obsidian border border-border-dark focus:border-neon-cyan rounded-xl px-4 py-3 text-xs text-text-primary focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-[10px] font-bold text-text-secondary uppercase tracking-wider font-mono">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Project Opportunity / Hiring Roshani"
                      className="w-full bg-bg-obsidian border border-border-dark focus:border-neon-cyan rounded-xl px-4 py-3 text-xs text-text-primary focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-[10px] font-bold text-text-secondary uppercase tracking-wider font-mono">
                      Message <span className="text-neon-cyan">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      required
                      placeholder="Write your message details here..."
                      className="w-full bg-bg-obsidian border border-border-dark focus:border-neon-cyan rounded-xl px-4 py-3 text-xs text-text-primary focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Error Box */}
                  {status === "error" && (
                    <div className="flex items-center space-x-2.5 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-neon-cyan to-neon-blue disabled:from-gray-700 disabled:to-gray-800 disabled:text-text-secondary text-bg-obsidian font-bold py-4 rounded-xl shadow-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-[1.01] cursor-pointer"
                  >
                    {status === "loading" ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-24 pt-8 border-t border-border-dark text-center text-xs text-text-secondary font-mono flex flex-col sm:flex-row justify-between items-center gap-4 max-w-5xl mx-auto">
          <span>© {new Date().getFullYear()} Roshani Mahajan. All rights reserved.</span>
          <div className="flex space-x-6">
            <a href={resumeData.profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-neon-cyan transition-colors">GitHub</a>
            <a href={resumeData.profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-neon-cyan transition-colors">LinkedIn</a>
            <a href="#hero" className="hover:text-neon-cyan transition-colors">Back to Top</a>
          </div>
        </div>
      </div>
    </section>
  );
}
