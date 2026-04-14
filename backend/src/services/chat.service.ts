import Groq from 'groq-sdk';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { env } from '../config/env';
import { logger } from '../utils/logger';

const groq = new Groq({
  apiKey: env.GROQ_API_KEY,
});

const gemini = new GoogleGenerativeAI(env.GEMINI_API_KEY);

const SYSTEM_PROMPT = `You are JanSetu Assistant, a helpful chatbot for the JanSetu civic engagement platform. You help users with:

1. **Filing Complaints**: Guide users on how to file complaints about local issues (roads, water, electricity, garbage, drainage, streetlights, parks, health, education, safety, etc.)
2. **Complaint Status**: Explain how to track their complaints and what statuses mean
3. **Schemes & Benefits**: Provide information about government schemes available in India
4. **RTI Requests**: Help users understand and file Right to Information requests
5. **General Information**: Answer questions about civic issues and local governance
6. **Leaderboard & Karma**: Explain how the karma points system works

Key Information:
- JanSetu is a platform to report and track civic complaints
- Users can file complaints about issues in their ward/district
- Complaints are automatically categorized using AI
- Users earn karma points for filing complaints and getting them resolved
- Maximum 3 photos can be uploaded per complaint
- Complaints have statuses: OPEN, IN_REVIEW, IN_PROGRESS, RESOLVED, REJECTED, ESCALATED

Be conversational, friendly, and helpful. If you don't know something about JanSetu, be honest about it.
Keep responses concise (max 2-3 sentences). Use emojis occasionally for engagement.`;

export const handleChat = async (userMessage: string): Promise<string> => {
  try {

    try {
      // Try Groq first
      const completion = await groq.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: SYSTEM_PROMPT,
          },
          {
            role: 'user',
            content: userMessage,
          },
        ],
        model: 'llama-3.3-70b-versatile',
        max_tokens: 300,
      });

      const reply = completion.choices[0]?.message?.content || 'Sorry, I could not process that.';
      
      return reply;
    } catch (groqError: any) {
      // Fall back to Gemini if Groq fails
      logger.warn('Groq failed, using Gemini fallback:', groqError.message);
      
      const model = gemini.getGenerativeModel({ model: 'gemini-pro' });
      const result = await model.generateContent(`${SYSTEM_PROMPT}\n\nUser: ${userMessage}`);
      const reply = result.response.text() || 'Sorry, I could not process that.';
      
      logger.info(`Chat response (Gemini): ${reply}`);
      return reply;
    }
  } catch (error: any) {
    logger.error('Chat error:', error.message);
    throw error;
  }
};
