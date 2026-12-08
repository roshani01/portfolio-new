import { NextResponse } from "next/server";
import { resumeData } from "@/data/resume";

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json({ reply: "I didn't receive a message. What would you like to know?" }, { status: 400 });
    }

    const cleanedMsg = message.toLowerCase().trim();

    // Check for exact or keyword matches in chatbotQnas
    let matchedQna = resumeData.chatbotQnas.find((qna) => {
      return qna.keywords.some((keyword) => cleanedMsg.includes(keyword));
    });

    if (matchedQna) {
      return NextResponse.json({ reply: matchedQna.answer });
    }

    // Smart fallbacks based on keyword groups
    if (cleanedMsg.includes("project") || cleanedMsg.includes("portfolio") || cleanedMsg.includes("build")) {
      const projectNames = resumeData.projects.map((p) => p.title).join(", ");
      return NextResponse.json({
        reply: `Roshani has engineered major systems including: ${projectNames}. Click on "View Architecture" in the Projects section to see details on her AI agents or ecommerce pipelines.`,
      });
    }

    if (cleanedMsg.includes("experience") || cleanedMsg.includes("work") || cleanedMsg.includes("job") || cleanedMsg.includes("history")) {
      return NextResponse.json({
        reply: "Roshani has over 2 years of experience building scalable AI & Full Stack applications. She is currently a Full Stack AI Developer at Hawk Sense Business Solutions, and was previously a Product Developer at KDigital Technologies. She also interned at Digital Edify Technologies.",
      });
    }

    if (cleanedMsg.includes("skill") || cleanedMsg.includes("tech") || cleanedMsg.includes("stack") || cleanedMsg.includes("languages")) {
      return NextResponse.json({
        reply: "Roshani's core technical stack includes: Frontend (Next.js, React, Tailwind CSS), Backend (Node.js, FastAPI, REST APIs), Databases (PostgreSQL, Supabase, MySQL), and AI/LLM tools (OpenAI GPT-4, LangGraph, LangChain, pgvector, MCP, RAG pipelines).",
      });
    }

    if (cleanedMsg.includes("education") || cleanedMsg.includes("college") || cleanedMsg.includes("degree")) {
      return NextResponse.json({
        reply: "Roshani holds a Bachelor of Technology in Electronics and Communication Engineering from RGPV University, Bhopal (graduated June 2024).",
      });
    }

    if (cleanedMsg.includes("hello") || cleanedMsg.includes("hi") || cleanedMsg.includes("hey") || cleanedMsg.includes("greetings")) {
      return NextResponse.json({
        reply: "Hello! I am Roshani's AI Assistant. How can I help you today? You can ask me about her skills, experience, projects, or how to contact her directly.",
      });
    }

    // Default Fallback reply
    return NextResponse.json({
      reply: "I'm not quite sure about that. Try asking about her 'experience', 'projects', 'tech stack', or how to 'contact' her. I'd be happy to guide you!",
    });
  } catch (error) {
    console.error("Chat API route error:", error);
    return NextResponse.json({ reply: "I encountered an error analyzing your request. Please try again!" }, { status: 500 });
  }
}
