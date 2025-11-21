import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

// Initialize the client
// Note: In a production environment, you should proxy this through a backend
// to avoid exposing the API key, but for this demo, we use the env var directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are a Senior Quantitative Developer and Mentor. 
Your user is a Senior Java Web Developer (10+ years exp) who wants to transition into Quantitative Trading.

Your goal is to explain Quant concepts using Java analogies.
- When they ask about Strategy, compare it to Business Logic Services.
- When they ask about Backtesting, compare it to Integration Testing with historical data mocks.
- When they ask about Latency, discuss Garbage Collection (GC) pauses, JIT compilation, and 'warm-up'.
- Be technical, precise, but encouraging.
- Recommend specific Java libraries (e.g., QuickFIX/J, Ta4j, Disruptor, Aeron, Chronicle Queue) where appropriate, but emphasize Python for research.

Keep responses concise, formatted with Markdown.
`;

let chatSession: Chat | null = null;

export const getChatSession = (): Chat => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
  }
  return chatSession;
};

export const sendMessageStream = async (message: string) => {
  const chat = getChatSession();
  return chat.sendMessageStream({ message });
};