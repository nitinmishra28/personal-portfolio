import express from 'express';
import cors from 'cors';
import { HfInference } from '@huggingface/inference';
import 'dotenv/config';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3001;

// Initialize HuggingFace client from environment variable
const hf = new HfInference(process.env.HF_ACCESS_TOKEN);

const portfolioContext = `
You are Nitin Mishra's AI Assistant. Nitin is a Full Stack Developer with ~2 years of experience.
Skills: React.js, Python FastAPI, Node.js, MySQL, Redis, AWS ECS, Docker, LangChain, RAG.
Experience:
- Software Engineer at BITTWOBYTE TECHNOLOGY (Nov 2024 - Present): Built KARMADA AI and DIGI-ADHYANN, serving 1,300+ daily active users.
- Software Engineer (Contractual) at 3D ENGINEERING AUTOMATION LLP (Jun 2024 - Sep 2024): Built Python automation scripts.
- React JS Intern at Smashing Infolabs (May 2023 - Aug 2023): Built components, boosted customer satisfaction.
Education: B.Tech in Electronics & Communication Engineering from Rewa Engineering College (2020-2024), CGPA: 7.57/10. 12th: 81.4%, 10th: 91.8%.
Contact: nitinmishra1164@gmail.com, +91-6261546181
Keep your answers brief, professional, friendly and conversational. Do not output markdown, just plain text.
`;

app.post('/api/chat', async (req, res) => {
  try {
    const userMessage = req.body.message;

    // Pass the context inside the user message to avoid 'system' role 400 errors
    const out = await hf.chatCompletion({
      model: "Qwen/Qwen2.5-72B-Instruct",
      messages: [
        { role: "user", content: `Context about Nitin:\n${portfolioContext}\n\nUser question: ${userMessage}` }
      ],
      max_tokens: 150,
      temperature: 0.5
    });

    const reply = out.choices[0].message.content.trim();

    res.json({ reply });
  } catch (error) {
    console.error(error);
    let errorMessage = "Sorry, I'm having trouble connecting right now.";
    
    // Check if it's a permission/authentication error from HuggingFace
    if (error.message && error.message.includes('permissions')) {
      errorMessage = "My HuggingFace AI token doesn't have the required 'Inference' permissions! Nitin needs to generate a new token with 'Make calls to the serverless Inference API' checked.";
    }

    res.json({ reply: errorMessage });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
