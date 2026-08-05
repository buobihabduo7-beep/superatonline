import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Google GenAI on the server
let aiClient: GoogleGenAI | null = null;
function getAI() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// AI Chat endpoint
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { messages, systemPrompt } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required" });
    }

    const ai = getAI();
    if (!ai) {
      return res.status(503).json({
        error: "مفتاح API الخاص بـ Gemini غير متوفر. يرجى إعداده في إعدادات التطبيق.",
      });
    }

    // Convert messages to history and last message
    const formattedPrompt = messages
      .map((m: { role: string; content: string }) => `${m.role === 'user' ? 'المستخدم' : 'المساعد'}: ${m.content}`)
      .join('\n\n');

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: formattedPrompt,
      config: {
        systemInstruction: systemPrompt || "أنت 'مُرافِق'، مساعد ذكاء اصطناعي عربي ذكي ومفيد ولطيف. تجيب دائماً باللغة العربية الفصحى الأنيقة الواضحة وتقدم حلولاً عمل وإجابات شاملة ودقيقة.",
        temperature: 0.7,
      },
    });

    return res.json({ response: response.text });
  } catch (error: any) {
    console.error("AI Chat error:", error);
    return res.status(500).json({
      error: error?.message || "حدث خطأ أثناء الاتصال بالذكاء الاصطناعي",
    });
  }
});

// AI Tools endpoint (Summarize, Proofread, Formal Letter, Brainstorm, Poem, Translate)
app.post("/api/ai/tool", async (req, res) => {
  try {
    const { action, text, options } = req.body;
    if (!text && action !== 'generate_quote') {
      return res.status(400).json({ error: "النص المطلوب معالجته غير موجود" });
    }

    const ai = getAI();
    if (!ai) {
      return res.status(503).json({
        error: "مفتاح Gemini API غير متوفر حالياً.",
      });
    }

    let prompt = "";
    let systemInstruction = "أنت كاتب ومحرر عربي محترف متخصص في صياغة النصوص والإنتاجية.";

    switch (action) {
      case "summarize":
        prompt = `قم بتلخيص النص التالي بأسلوب نقاط رئيسية واضحة ومكثفة باللغة العربية:\n\n${text}`;
        break;
      case "proofread":
        prompt = `قم بتصحيح الأخطاء الإملائية والنحوية وتنسيق النص التالي مع تقديم النسخة المصححة مع شرح مختصر لأبرز التعديلات:\n\n${text}`;
        break;
      case "formal_letter":
        prompt = `قم بصياغة خطاب أو رسالة رسمية احترافية بناءً على المعطيات التالية باللغة العربية الفصحى:\n\n${text}`;
        break;
      case "ideas":
        prompt = `اقترح 5 أفكار إبداعية وعملية حول الموضوع التالي:\n\n${text}`;
        break;
      case "poem":
        prompt = `اكتب أبياتاً شعرية عربية جميلة ملهمة حول:\n\n${text}`;
        break;
      case "translate":
        prompt = `ترجم النص التالي إلى العربية الفصحى بأسلوب طبيعي ومفهوم، أو إلى الإنجليزية إذا كان النص عربياً:\n\n${text}`;
        break;
      default:
        prompt = text;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return res.json({ result: response.text });
  } catch (error: any) {
    console.error("AI Tool error:", error);
    return res.status(500).json({
      error: error?.message || "فشلت المعالجة بالذكاء الاصطناعي",
    });
  }
});

// Vite Middleware & Production static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
