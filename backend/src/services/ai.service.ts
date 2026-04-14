import Groq from 'groq-sdk';
import { env } from '../config/env';
import { logger } from '../utils/logger';

const groq = new Groq({ apiKey: env.GROQ_API_KEY });

const callGemini = async (prompt: string): Promise<string> => {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${env.GEMINI_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.3, maxOutputTokens: 1200 },
      }),
    }
  );
  const d = await res.json();
  if (!d.candidates?.[0]?.content?.parts?.[0]?.text) {
    throw new Error('Gemini returned no content');
  }
  return d.candidates[0].content.parts[0].text;
};

const ask = async (prompt: string): Promise<string> => {
  try {
    const r = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 1200,
    });
    return r.choices[0].message.content || '';
  } catch (e: any) {
    if (e?.status === 429 || e?.error?.code === 'rate_limit_exceeded') {
      logger.warn('Groq rate limit hit, falling back to Gemini');
      return callGemini(prompt);
    }
    logger.error('Groq error, falling back to Gemini', e);
    return callGemini(prompt);
  }
};

export const matchSchemes = async (profile: any, schemes: any[]) => {
  const schemeSummaries = schemes.map(s => ({
    id: s.id,
    name: s.name,
    minAge: s.minAge,
    maxAge: s.maxAge,
    maxIncome: s.maxIncome,
    caste: s.caste,
    occupation: s.occupation,
    gender: s.gender,
    lifeEvents: s.lifeEvents,
  }));

  const raw = await ask(
    `You are an Indian government welfare expert.
Citizen: ${JSON.stringify(profile)}
Schemes: ${JSON.stringify(schemeSummaries)}
Return ONLY a JSON array. No markdown, no explanation:
[{"id":"...","score":95,"reason":"one sentence"}]
Only include schemes the citizen genuinely qualifies for. Maximum 10 results.`
  );

  const cleaned = raw.replace(/```json|```/g, '').trim();
  return JSON.parse(cleaned);
};

export const categorizeComplaint = async (title: string, desc: string) => {
  const raw = await ask(
    `Categorize this Indian civic complaint.
Title: ${title}
Description: ${desc}
Return ONLY valid JSON, no markdown:
{"category":"ROADS|WATER|ELECTRICITY|GARBAGE|DRAINAGE|STREETLIGHTS|PARKS|HEALTH|EDUCATION|SAFETY|OTHER","department":"department name in India","priority":"LOW|MEDIUM|HIGH|CRITICAL","summary":"one line summary"}`
  );

  const cleaned = raw.replace(/```json|```/g, '').trim();
  return JSON.parse(cleaned);
};

export const generateRTI = async (
  subject: string,
  dept: string,
  state: string,
  details: string
): Promise<string> => {
  return ask(
    `Write a formal RTI application under the Right to Information Act, 2005.
Subject: ${subject}
Public Authority: ${dept}
State: ${state}
Information required: ${details}
Today's date: ${new Date().toLocaleDateString('en-IN')}
Write only the complete formal letter text. No JSON. No explanation. Include proper salutation, body paragraphs, and closing.`
  );
};

export const summarizeComplaints = async (complaints: any[]): Promise<string> => {
  return ask(
    `Analyze these civic complaints from an Indian ward and provide a brief 2-3 sentence summary of key issues.
Complaints: ${JSON.stringify(complaints.map(c => ({ category: c.category, status: c.status, district: c.district })))}
Return only the summary text, no JSON.`
  );
};
