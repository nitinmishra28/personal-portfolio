import express from 'express';
import cors from 'cors';
import { HfInference } from '@huggingface/inference';
import 'dotenv/config';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3001;

const portfolioContext = `
You are Nitin Mishra's AI Assistant. Nitin is a Full Stack AI Engineer with 2.5+ years of experience building production multi-tenant SaaS platforms with Python (FastAPI), React.js, Node.js, and MySQL. Solved 170+ LeetCode problems.
Skills:
- GenAI: RAG Pipelines, Local LLM Deployment, Agent Memory (Hindsight), Vector DB (Pinecone), Prompt Engineering, LLM Integration (Gemini)
- Backend: Python, FastAPI, Node.js, Express.js, RESTful APIs, JWT Auth, SQLAlchemy, Pydantic, Redis
- Frontend: React.js, JavaScript (ES6+), Tailwind CSS
- Databases: MySQL, PostgreSQL, MongoDB, Redis
- DevOps & Cloud: Docker, AWS (SageMaker, ECS, EC2, S3), CI/CD, Git, GitHub
- Languages & Libraries: Python, JavaScript, C, C++, Pandas, NumPy, MSAL
Experience:
- Software Engineer (Full Stack) at BitTwoByte Technology Private Limited (Nov 2024 - Present, Rewa, M.P.): Led end-to-end delivery of KARMADA AI (1,500+ enterprise users) and DIGI-ADHYANN (1,000+ daily active users). Implemented Hindsight agent memory, self-hosted LLM on Amazon SageMaker with RAG, dual-path AI refresh engine cutting LLM token costs by 70% and refresh latency by 65%, ontology drift detection, audited admin impersonation with Redis revocation, feature-flag RBAC, Microsoft MSAL SSO, cut p95 API response time by 40%, and maintained 99.9% uptime on AWS ECS.
- Software Engineer (Contractual) at 3D Engineering Automation LLP at DRDO/ADE (Jun 2024 - Sep 2024, Bengaluru): Built Python automation pipelines (Pandas, NumPy) cutting manual effort by 70% and turnaround time by 45%.
Projects:
- KARMADA AI (Enterprise AI Analytics Platform): AI Canvas (dnd-kit, AG Grid, ECharts), "Ask Why" Root-Cause Analysis (Gemini), KPI Wallet (APScheduler, PDF/Excel export), Agentic SQL Assistant (SQLGlot AST read-only validation), Hindsight Long-Term Memory, SageMaker Local LLM & RAG.
- DIGI-ADHYANN (School Management System): Multi-role RBAC (Admin, Teacher, Student), 1,000+ DAU, Razorpay (500+ transactions/month), role-specific RAG chatbot, AWS S3 media delivery (-30% load time).
Education: B.Tech in Electronics & Communication Engineering from Government Engineering College, Rewa (REC), 2020-2024, CGPA: 7.57/10.
Contact: nitinmishra1164@gmail.com, +91-6261546181
Keep your answers brief, professional, friendly and conversational. Do not output markdown, just plain text.
`;

function localPortfolioFallback(query) {
  const q = query.toLowerCase();
  if (q.includes('karmada') || q.includes('analytics') || q.includes('dual-path') || q.includes('sqlglot')) {
    return 'KARMADA AI is an enterprise multi-tenant AI analytics platform serving 1,500+ users. Nitin built the drag-and-drop AI Canvas (dnd-kit, AG Grid, ECharts), Ask Why root-cause analysis via Gemini, KPI Wallet with APScheduler, a SQLGlot AST-validated read-only Text-to-SQL agent, Hindsight long-term memory, and a dual-path AI refresh engine that cut LLM token costs by 70% and refresh latency by 65%.';
  }
  if (q.includes('digi') || q.includes('school') || q.includes('razorpay')) {
    return 'DIGI-ADHYANN is a multi-role (Admin, Teacher, Student) school management SaaS supporting 1,000+ daily active users. It includes JWT RBAC, Razorpay online fee payments (500+ transactions/month), admin analytics dashboards, a role-specific RAG chatbot, and AWS S3 media optimization that cut load times by 30%.';
  }
  if (q.includes('stack') || q.includes('skill') || q.includes('tech')) {
    return 'Nitin works across GenAI (RAG, Hindsight memory, Pinecone, Gemini, SageMaker local LLMs), Backend (Python, FastAPI, Node.js, Express.js, SQLAlchemy, Pydantic, Redis), Frontend (React.js, JavaScript ES6+, Tailwind CSS), Databases (MySQL, PostgreSQL, MongoDB, Redis), and Cloud/DevOps (Docker, AWS ECS/EC2/S3, CI/CD, MSAL SSO).';
  }
  if (q.includes('experience') || q.includes('year') || q.includes('work') || q.includes('bittwobyte') || q.includes('drdo')) {
    return 'Nitin has 2.5+ years of experience. Currently he is a Software Engineer (Full Stack) at BitTwoByte Technology Private Limited (Nov 2024 - Present), owning KARMADA AI and DIGI-ADHYANN with 99.9% uptime on AWS ECS. Previously he built Python Pandas/NumPy automation pipelines at 3D Engineering Automation LLP (at DRDO/ADE), cutting manual effort by 70%.';
  }
  if (q.includes('education') || q.includes('college') || q.includes('degree') || q.includes('leetcode')) {
    return 'Nitin holds a B.Tech in Electronics and Communication Engineering from Government Engineering College, Rewa (REC), 2020-2024, with a CGPA of 7.57/10. He has also solved 170+ problems on LeetCode.';
  }
  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire') || q.includes('resume')) {
    return 'You can reach Nitin at nitinmishra1164@gmail.com or +91-6261546181, and download his resume directly from the Resume button in the navbar or hero section.';
  }
  return 'Nitin Mishra is a Full Stack AI Engineer with 2.5+ years of experience shipping multi-tenant SaaS platforms (KARMADA AI for 1,500+ enterprise users and DIGI-ADHYANN for 1,000+ DAU) with FastAPI, React.js, Node.js, MySQL, Redis, RAG, and AWS ECS. Ask me about his projects, tech stack, experience, or contact details.';
}

let cachedGeminiModel = null;

async function callGeminiModel(model, apiKey, userMessage) {
  const cleanModel = model.replace(/^models\//, '');
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${cleanModel}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: `Context about Nitin:\n${portfolioContext}\n\nUser question: ${userMessage}`,
            },
          ],
        },
      ],
      generationConfig: {
        maxOutputTokens: 220,
        temperature: 0.5,
      },
    }),
  });

  const data = await res.json();
  if (res.ok) {
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (text) return text;
  }
  throw new Error(data?.error?.message || `Gemini ${cleanModel} failed (${res.status})`);
}

async function discoverSmallGeminiModel(apiKey) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`
  );
  const data = await res.json();
  const candidates = (data?.models || []).filter(
    (m) =>
      Array.isArray(m.supportedGenerationMethods) &&
      m.supportedGenerationMethods.includes('generateContent') &&
      (m.name?.includes('gemini') || m.name?.includes('gemma'))
  );

  const preferred =
    candidates.find((m) => m.name.includes('flash-lite')) ||
    candidates.find((m) => m.name.includes('8b') || m.name.includes('lite')) ||
    candidates.find((m) => m.name.includes('gemma') && m.name.includes('it')) ||
    candidates.find((m) => m.name.includes('flash')) ||
    candidates[0];

  return preferred ? preferred.name.replace(/^models\//, '') : null;
}

async function queryGemini(userMessage) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const smallModels = cachedGeminiModel
    ? [cachedGeminiModel]
    : ['gemini-2.5-flash-lite', 'gemini-3.8-flash-lite'];
  let lastError = null;

  for (const model of smallModels) {
    try {
      const reply = await callGeminiModel(model, apiKey, userMessage);
      if (cachedGeminiModel !== model) {
        cachedGeminiModel = model;
        console.log(`[AI] Active lightweight model: ${model}`);
      }
      return reply;
    } catch (err) {
      lastError = err;
    }
  }

  const discovered = await discoverSmallGeminiModel(apiKey);
  if (discovered && !smallModels.includes(discovered)) {
    const reply = await callGeminiModel(discovered, apiKey, userMessage);
    cachedGeminiModel = discovered;
    console.log(`[AI] Discovered lightweight model: ${discovered}`);
    return reply;
  }

  throw lastError;
}

async function queryHuggingFace(userMessage) {
  const token = process.env.HF_ACCESS_TOKEN?.trim();
  if (!token) return null;

  const hf = new HfInference(token);
  const out = await hf.chatCompletion({
    model: 'Qwen/Qwen2.5-72B-Instruct',
    messages: [
      {
        role: 'user',
        content: `Context about Nitin:\n${portfolioContext}\n\nUser question: ${userMessage}`,
      },
    ],
    max_tokens: 150,
    temperature: 0.5,
  });

  return out.choices[0].message.content.trim();
}

app.post('/api/chat', async (req, res) => {
  const userMessage = req.body?.message;
  if (!userMessage || typeof userMessage !== 'string') {
    return res.status(400).json({ reply: 'Please enter a valid question.' });
  }

  try {
    if (process.env.GEMINI_API_KEY?.trim()) {
      const reply = await queryGemini(userMessage);
      if (reply) return res.json({ reply, source: 'gemini' });
    }

    if (process.env.HF_ACCESS_TOKEN?.trim()) {
      const reply = await queryHuggingFace(userMessage);
      if (reply) return res.json({ reply, source: 'huggingface' });
    }
  } catch (error) {
    console.warn('[AI] Upstream provider failed, serving local resume fallback:', error.message);
  }

  return res.json({
    reply: localPortfolioFallback(userMessage),
    source: 'knowledge-base',
  });
});

app.listen(PORT, () => console.log(`AI Backend running on http://localhost:${PORT}`));
