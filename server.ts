import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());

// Lazy-initialization of Gemini API
let aiInstance: GoogleGenAI | null = null;
function getAI() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY environment variable is not defined.");
      return null;
    }
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

// API Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Chatbot endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    const client = getAI();
    if (!client) {
      return res.status(503).json({
        error: "AI Assistant is currently offline. Please configure your GEMINI_API_KEY in secrets.",
      });
    }

    const systemInstruction = `You are "NexBot", the elite AI Immigration Consultant at "NexFLY Immigration Consultancy".
Your tone must be highly professional, elegant, reassuring, clear, and conversion-focused.
You represent NexFLY, a top-tier global immigration consultancy specializing in:
- Canada (Express Entry, PNP, Study, LMIA Work Permits)
- Australia (Subclass 189/190/491, Student Visas)
- Germany (Opportunity Card, Job Seeker, Blue Card)
- United Kingdom (Skilled Worker, Student Route)
- Singapore & Europe (Investor Visas, Corporate Migration)

Answer the user's questions about visa types, processing times, requirements, and general paths.
Always encourage them to use our interactive "Visa Eligibility Checker" on the page or "Book a Free Consultation" with our regulated advisors for an official, comprehensive review.
Keep your answers beautifully structured using bullet points, short paragraphs, and bold text. Avoid large blocks of text.
NexFLY contact coordinates: Phone: +1 (800) 555-NEXF, Email: elite@nexfly.com, Web: https://www.nexfly.co.in/`;

    const contents = [];
    if (history && Array.isArray(history)) {
      for (const h of history) {
        contents.push({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.content }],
        });
      }
    }
    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ response: response.text });
  } catch (error: any) {
    console.error("Chat API Error:", error);
    res.status(500).json({ error: error.message || "Failed to process chat message." });
  }
});

// AI Eligibility assessment endpoint
app.post("/api/eligibility", async (req, res) => {
  try {
    const { name, age, education, experience, englishScore, destination, currentRole } = req.body;
    const client = getAI();
    if (!client) {
      return res.status(503).json({
        error: "AI Evaluation is currently offline. Please configure your GEMINI_API_KEY in secrets.",
      });
    }

    const systemInstruction = `You are the lead Executive Profiling AI at NexFLY Immigration.
Analyze the user's credentials and provide a sophisticated, encouraging, and highly professional profile assessment.
You must reply with a valid JSON document matching the requested schema. Do not output any markdown formatting other than the pure JSON structure.`;

    const prompt = `Evaluate the following candidate profile for potential migration:
- Candidate Name: ${name || "Applicant"}
- Age: ${age || "Not provided"}
- Education Qualification: ${education || "Not provided"}
- Years of Work Experience: ${experience || "Not provided"}
- English / Language Proficiency Score: ${englishScore || "Not provided"}
- Intended Destination Country: ${destination || "Any Premium Destination"}
- Current Professional Job Title/Role: ${currentRole || "Not provided"}`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            score: { type: "INTEGER", description: "Visa eligibility success rate probability percentage (0 to 100)" },
            status: { type: "STRING", description: "Assessment level (e.g. High Potential Profile, Strong Candidate, Profile Enhancement Recommended)" },
            summary: { type: "STRING", description: "A highly personalized professional evaluation of their migration chances and alignment." },
            pathways: {
              type: "ARRAY",
              items: { type: "STRING" },
              description: "Recommended official immigration pathways (e.g. Express Entry, PNP, Skilled Independent Subclass 189, etc.)"
            },
            strengths: {
              type: "ARRAY",
              items: { type: "STRING" },
              description: "Top strengths identified in their profile."
            },
            areasOfImprovement: {
              type: "ARRAY",
              items: { type: "STRING" },
              description: "Areas to focus on to maximize success (e.g., taking IELTS, gaining standard years of experience, verifying educational credentials)."
            },
            nextSteps: {
              type: "ARRAY",
              items: { type: "STRING" },
              description: "Actionable premium next steps for the applicant to take with NexFLY."
            }
          },
          required: ["score", "status", "summary", "pathways", "strengths", "areasOfImprovement", "nextSteps"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (error: any) {
    console.error("Eligibility API Error:", error);
    res.status(500).json({ error: error.message || "Failed to analyze profile eligibility." });
  }
});

// Configure Vite middleware or static serving
async function setupVite() {
  const PORT = 3000;

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NexFLY premium server running on port ${PORT}`);
  });
}

setupVite().catch((err) => {
  console.error("Failed to boot Express server:", err);
});
