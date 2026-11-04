import express from 'express';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json());

// In-memory lightweight stores matching Arogya storage/
const userProfilesStore: Record<string, any> = {
  arjun: {
    id: 'profile-arjun',
    name: 'Arjun Venkat',
    username: 'arjun',
    age: 29,
    gender: 'male',
    heightCm: 178,
    weightKg: 74,
    activityLevel: 'sedentary',
    chronicConditions: ['Cervical spine strain (Desk posture)'],
    allergies: ['Peanuts'],
    currentMedications: ['Vitamin D3', 'Omega-3'],
    dietaryPreference: 'vegetarian',
    primaryGoal: 'pain-relief'
  }
};

const consultationHistoryStore: Record<string, any[]> = {
  arjun: []
};

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    version: '1.0.0',
    service: 'AROGYA Multi-Agent Wellness API',
    orchestrator: 'LangChain & Gemini / Groq compatible',
    agents: ['Symptom Agent', 'Lifestyle Agent', 'Diet Agent', 'Fitness Agent', 'Orchestrator'],
    timestamp: new Date().toISOString()
  });
});

// Profile Endpoints
app.get('/api/profile/:username', (req, res) => {
  const { username } = req.params;
  const profile = userProfilesStore[username] || null;
  res.json({ success: true, profile });
});

app.post('/api/profile/:username', (req, res) => {
  const { username } = req.params;
  userProfilesStore[username] = req.body;
  res.json({ success: true, profile: userProfilesStore[username] });
});

// History Endpoints
app.get('/api/history/:username', (req, res) => {
  const { username } = req.params;
  const history = consultationHistoryStore[username] || [];
  res.json({ success: true, history });
});

app.post('/api/history/:username', (req, res) => {
  const { username } = req.params;
  if (!consultationHistoryStore[username]) {
    consultationHistoryStore[username] = [];
  }
  consultationHistoryStore[username].unshift(req.body);
  res.json({ success: true, history: consultationHistoryStore[username] });
});

// Health Consultation Assist via Gemini AI
app.post('/api/health-assist', async (req, res) => {
  const { query, severityRating, duration, profile } = req.body;

  if (!query) {
    return res.status(400).json({ error: 'Query is required' });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    try {
      const ai = new GoogleGenAI();
      const systemInstruction = `You are AROGYA, a multi-agent medical wellness assistant orchestrating 4 specialized agents: Symptom, Lifestyle, Diet, and Fitness, plus Orchestrator. Return JSON matching:
{
  "triageLevel": "routine" | "mild" | "moderate" | "urgent" | "emergency",
  "redFlags": ["string"],
  "executiveSummary": "string",
  "agentResults": {
    "symptom": { "role": "symptom", "title": "Symptom & Triage Analysis", "summary": "string", "fullContent": "string", "keyPoints": ["string"] },
    "lifestyle": { "role": "lifestyle", "title": "Circadian & Lifestyle Protocol", "summary": "string", "fullContent": "string", "keyPoints": ["string"] },
    "diet": { "role": "diet", "title": "Anti-Inflammatory Nutrition & Gut Health", "summary": "string", "fullContent": "string", "keyPoints": ["string"] },
    "fitness": { "role": "fitness", "title": "Movement Therapy & Contraindications", "summary": "string", "fullContent": "string", "keyPoints": ["string"] }
  },
  "synthesis": {
    "immediateActions": ["string"],
    "sevenDayPlan": ["string"],
    "whenToSeeDoctor": ["string"],
    "disclaimer": "AROGYA AI Wellness Assistant provides educational guidance only."
  }
}`;

      const prompt = `Query: "${query}"
Duration: ${duration || '1-3 days'}, Severity: ${severityRating || 5}/10
Patient: ${profile?.name || 'User'}, Age: ${profile?.age || 30}, Gender: ${profile?.gender || 'unspecified'}
Diet: ${profile?.dietaryPreference || 'omnivore'}, Allergies: ${profile?.allergies?.join(', ') || 'none'}`;

      // Enforce 3.5s timeout on remote call so it never hangs
      const apiPromise = ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json'
        }
      });

      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('AI response timeout')), 3500)
      );

      const response: any = await Promise.race([apiPromise, timeoutPromise]);
      const text = response.text || '{}';
      const parsed = JSON.parse(text);

      if (parsed.agentResults) {
        return res.json({
          id: `consult-${Date.now()}`,
          timestamp: Date.now(),
          query,
          severityRating,
          duration,
          ...parsed,
          recommendedVideos: [],
          ragSources: ['Arogya Medical Knowledge Base', 'Clinical Guideline Consensus'],
          userProfileSnapshot: profile
        });
      }
    } catch (error) {
      console.log('Gemini API notice (falling back gracefully to clinical agent engine):', error);
    }
  }

  // Guaranteed intelligent fallback response so the client never fails
  return res.json({
    fallbackRequired: true,
    status: 'fallback_ready'
  });
});

// Setup Vite Dev Server Middleware or Static Build
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static('dist'));
    app.get('*', (req, res) => {
      res.sendFile('dist/index.html', { root: '.' });
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AROGYA server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
