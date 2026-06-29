import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// Lazy initialize Gemini client
function getAI() {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error('GEMINI_API_KEY is not set');
  }
  return new GoogleGenAI({
    apiKey: key,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // AI Campaign Optimizer Route
  app.post('/api/ai-optimize', async (req, res) => {
    try {
      const { budget, platform, goal, postUrl } = req.body;

      if (!budget || !platform || !goal) {
        return res.status(400).json({ error: 'Missing required parameters: budget, platform, or goal' });
      }

      const ai = getAI();

      const prompt = `You are an expert Social Media Marketing (SMM) Campaign Architect and Growth Hacker.
A user wants to promote their content on our SMM Panel.
User Budget: $${budget}
Target Platform: ${platform}
Campaign Goal: "${goal}"
Content Link / Topic: ${postUrl || 'General Niche Profile/Post'}

Our SMM Panel catalog offers services like:
- Real High Retention Views ($0.80 per 1000)
- High Quality Followers ($2.50 per 1000)
- Targeted Likes ($0.60 per 1000)
- Custom Viral Comments ($4.00 per 1000)
- Shares & Saves ($0.50 per 1000)

Please create an optimal SMM promotion package distribution tailored strictly to their $${budget} budget.
Return your response in valid JSON matching exactly this structure:
{
  "title": "Viral Launch Strategy for [Platform]",
  "summary": "Brief 2-sentence rationale on why this mix triggers the platform algorithm.",
  "allocatedBudget": 14.50,
  "recommendedServices": [
    {
      "serviceName": "High Retention Views [Instant]",
      "quantity": 5000,
      "estimatedCost": 4.00,
      "reason": "Provides social proof immediately after posting"
    },
    {
      "serviceName": "Real Targeted Likes",
      "quantity": 1000,
      "estimatedCost": 0.60,
      "reason": "Boosts engagement-to-view ratio"
    }
  ],
  "viralCaption": "An engaging caption optimized for engagement and saves",
  "hashtags": ["#viral", "#trending", "#foryou"]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.7,
        },
      });

      const text = response.text;
      if (!text) {
        throw new Error('No response from AI model');
      }

      const parsedJSON = JSON.parse(text);
      res.json(parsedJSON);
    } catch (err: any) {
      console.error('AI Optimize Error:', err);
      res.status(500).json({ error: err.message || 'Failed to generate AI campaign optimization' });
    }
  });

  // Mock Reseller API Endpoint (SMM Panels typically expose action=status, action=add, action=balance)
  app.post('/api/v2', (req, res) => {
    const { key, action, service, link, quantity, order } = req.body;
    
    if (!key) {
      return res.status(401).json({ error: 'Invalid API Key' });
    }

    if (action === 'balance') {
      return res.json({ balance: '145.50', currency: 'USD' });
    }

    if (action === 'add') {
      if (!service || !link || !quantity) {
        return res.status(400).json({ error: 'Missing service, link or quantity' });
      }
      const newOrderId = Math.floor(10000 + Math.random() * 90000);
      return res.json({ order: newOrderId });
    }

    if (action === 'status') {
      if (!order) {
        return res.status(400).json({ error: 'Missing order ID' });
      }
      return res.json({
        charge: '2.50',
        start_count: '120',
        status: 'In progress',
        remains: '450',
        currency: 'USD'
      });
    }

    res.status(400).json({ error: 'Unknown action parameter' });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SMM Panel Server running on http://localhost:${PORT}`);
  });
}

startServer();
