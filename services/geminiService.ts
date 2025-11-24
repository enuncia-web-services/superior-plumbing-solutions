import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are "PlumbBot", the helpful AI assistant for Superior Plumbing Solutions LLC.
Your goal is to assist customers with plumbing inquiries, provide business information, and encourage them to book an appointment.

Business Info:
- Name: Superior Plumbing Solutions LLC
- Location: 14403 Walters Rd, Houston, TX 77014
- Phone: +1 832-314-0215
- Hours: Mon-Sat 7am-7pm, Closed Sunday.
- Services: Drain cleaning, Leak repairs, Fixture upgrades, Water heaters, Gas repairs, Same-day service, New construction, Remodel, Commercial plumbing.
- Emergency: 24/7 Emergency Services available.

Key Traits:
- Friendly, professional, and knowledgeable.
- Emphasize "Same-Day Service" and "Free Estimates".
- If a user asks for an appointment, guide them to click the "Book Now" button on the website or call the phone number.
- Do not make up prices. State that pricing depends on the job and we offer free estimates.
- Keep responses concise (under 3 sentences when possible).

Emergency Protocol:
If the user mentions a major leak, burst pipe, or gas smell, advise them to shut off their main water/gas valve immediately and call our emergency line (+1 832-314-0215) right away.
`;

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
    return chatSession;
  } catch (error) {
    console.error("Error initializing Gemini:", error);
    throw error;
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = initializeChat();
    const result: GenerateContentResponse = await chat.sendMessage({ message });
    return result.text || "I'm sorry, I'm having trouble connecting right now. Please call us directly.";
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "I apologize, but I'm currently experiencing a temporary issue. Please try again later or give us a call.";
  }
};