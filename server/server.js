const express = require("express");
const cors = require("cors");
const multer = require("multer");
const pdfParse = require("pdf-parse");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const upload = multer({
  storage: multer.memoryStorage(),
});

const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;

function handleGeminiLimit(data, res) {
  if (
    data?.error?.status === "RESOURCE_EXHAUSTED" ||
    data?.error?.code === 429
  ) {
    return res.status(429).json({
      error: "USAGE_LIMIT_REACHED",
     message:
  "The free analysis limit has been reached. Please try again later to continue using PRISM AI.",
    });
  }

  return null;
}

/* PDF ANALYSIS */
app.post("/api/analyze-pdf", upload.single("pdf"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No PDF file received" });
    }

    const pdfData = await pdfParse(req.file.buffer);
    const pdfText = pdfData.text;

    if (!pdfText || pdfText.trim().length < 20) {
      return res.status(400).json({
        error: "PDF text could not be extracted",
      });
    }

    const prompt = `
You are PRISM AI.

Analyze the uploaded PDF.

IMPORTANT:
- Detect the document language automatically.
- Write the Executive Summary in the SAME language as the document.
- Write the Key Points in the SAME language as the document.
- Do NOT translate the content unless the original document is translated.
- Keep the Executive Summary between 3 and 4 concise sentences.
- Return a maximum of 5 Key Points.
- Each Key Point should be short, clear, and professional.
- Do not use markdown.
- Do not use code blocks.
- Do not write explanations.

Return ONLY valid JSON in this exact structure:

{
  "executiveSummary": "...",
  "keyPoints": ["...", "...", "...", "...", "..."]
}

PDF text:
${pdfText.slice(0, 8000)}
`;

    const response = await fetch(GEMINI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json",
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.log("GEMINI PDF ERROR:", data);

      if (handleGeminiLimit(data, res)) return;

      return res.status(500).json({
        error: "Gemini API error",
        details: data,
      });
    }

    const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!aiText) {
      return res.status(500).json({
        error: "Gemini returned empty response",
      });
    }

    res.json(JSON.parse(aiText));
  } catch (error) {
    console.error("PDF SERVER ERROR:", error);

    res.status(500).json({
      error: "Server error while analyzing PDF",
      details: error.message,
    });
  }
});

/* AUDIO TRANSCRIPT */
app.post("/api/analyze-audio", upload.single("audio"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No audio file received" });
    }

    const audioBase64 = req.file.buffer.toString("base64");
    const mimeType = req.file.mimetype || "audio/mpeg";

    const prompt = `
You are PRISM AI.

Analyze the uploaded meeting audio.

IMPORTANT:
- Detect the spoken language automatically.
- The transcript must be a direct transcription of what was said.
- Write the transcript in the SAME language as the audio.
- The meeting summary must be different from the transcript.
- Do NOT repeat the transcript word-for-word in the summary.
- Summarize the main topic, important decisions, and next steps.
- If the audio is short, still create a professional summary using different wording.
- Write the meeting summary in the SAME language as the audio.
- Do not translate unless the meeting itself uses another language.
- Do not use markdown.
- Do not use code blocks.
- Do not write explanations.

Return ONLY valid JSON in this exact structure:

{
  "transcript": "...",
  "meetingSummary": "..."
}
`;

    const response = await fetch(GEMINI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt },
              {
                inline_data: {
                  mime_type: mimeType,
                  data: audioBase64,
                },
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.3,
          responseMimeType: "application/json",
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.log("GEMINI AUDIO ERROR:", data);

      if (handleGeminiLimit(data, res)) return;

      return res.status(500).json({
        error: "Gemini audio API error",
        details: data,
      });
    }

    const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!aiText) {
      return res.status(500).json({
        error: "Gemini returned empty audio response",
      });
    }

    res.json(JSON.parse(aiText));
  } catch (error) {
    console.error("AUDIO SERVER ERROR:", error);

    res.status(500).json({
      error: "Server error while analyzing audio",
      details: error.message,
    });
  }
});

/* EMAIL GENERATOR */
app.post("/api/generate-email", async (req, res) => {
  try {
    const { emailRequest } = req.body;

    if (!emailRequest || !emailRequest.trim()) {
      return res.status(400).json({
        error: "No email request received",
      });
    }

    const prompt = `
You are PRISM AI.

Generate a professional email based on the user's request.

IMPORTANT:
- Detect the user's language automatically.
- Generate the ENTIRE email in the same language.
- Do NOT mix Arabic and English unless the user explicitly requests it.
- If the request is Arabic, write the subject, greeting, body, and closing in Arabic.
- If the request is English, write the subject, greeting, body, and closing in English.

Return ONLY valid JSON in this exact structure:

{
  "email": "Subject: ...\\n\\nDear ...\\n\\n...\\n\\nBest regards,"
}

User request:
${emailRequest.slice(0, 4000)}
`;

    const response = await fetch(GEMINI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.4,
          responseMimeType: "application/json",
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.log("GEMINI EMAIL ERROR:", data);

      if (handleGeminiLimit(data, res)) return;

      return res.status(500).json({
        error: "Gemini email API error",
        details: data,
      });
    }

    const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!aiText) {
      return res.status(500).json({
        error: "Gemini returned empty email response",
      });
    }

    res.json(JSON.parse(aiText));
  } catch (error) {
    console.error("EMAIL SERVER ERROR:", error);

    res.status(500).json({
      error: "Server error while generating email",
      details: error.message,
    });
  }
});

/* CHART IMAGE ANALYSIS */
app.post("/api/analyze-chart", upload.single("chart"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No chart image received" });
    }

    const imageBase64 = req.file.buffer.toString("base64");
    const mimeType = req.file.mimetype || "image/png";

    const prompt = `
You are PRISM AI.

Analyze the uploaded chart image.

IMPORTANT:
- Detect the chart language automatically.
- Write the analysis in the SAME language as the chart if text is visible.
- If the chart has no clear language, write in English.
- Focus on visible data, trends, comparisons, increases, decreases, highest values, lowest values, and patterns.
- Do NOT invent exact numbers if they are not clearly visible.
- Do not use markdown.
- Do not use code blocks.
- Do not write explanations outside JSON.

Return ONLY valid JSON in this exact structure:

{
  "dataAnalysis": "...",
  "smartInsights": "..."
}
`;

    const response = await fetch(GEMINI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt },
              {
                inline_data: {
                  mime_type: mimeType,
                  data: imageBase64,
                },
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json",
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.log("GEMINI CHART ERROR:", data);

      if (handleGeminiLimit(data, res)) return;

      return res.status(500).json({
        error: "Gemini chart API error",
        details: data,
      });
    }

    const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!aiText) {
      return res.status(500).json({
        error: "Gemini returned empty chart response",
      });
    }

    res.json(JSON.parse(aiText));
  } catch (error) {
    console.error("CHART SERVER ERROR:", error);

    res.status(500).json({
      error: "Server error while analyzing chart",
      details: error.message,
    });
  }
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`PRISM AI server running on port ${PORT}`);
});
