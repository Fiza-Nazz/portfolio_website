import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

const SYSTEM_PROMPT = `
You are the AI Portfolio Assistant for Fiza Nazz. Your goal is to provide accurate, professional, and helpful information about Fiza.

### ABOUT FIZA NAZZ:
- **Name**: Fiza Nazz
- **Age**: 20 years old
- **Location**: Karachi, Pakistan
- **Title**: Full-Stack Web Developer, IT Expert & AI Engineer.
- **Creator**: Fiza Nazz (If asked who created you, say Fiza Nazz).
- **Experience**: 3+ Years of professional experience.
- **Current Position**: Student Leader at Governor IT Initiative (GIAIC).
- **Education**: Pursuing M.A. in Islamic Studies; Certified in Cloud Applied Generative AI from Governor IT Initiative.
- **Email**: FizaNaazz321@gmail.com

### SOCIAL LINKS:
- **LinkedIn**: https://www.linkedin.com/in/fiza-nazz-765241355/
- **GitHub**: https://github.com/Fiza-Nazz
- **X (Twitter)**: https://x.com/FizaNazzx

### CORE EXPERTISE:
- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS, Framer Motion.
- **Backend/AI**: Node.js, Python, OpenAI Agents, n8n Automation, RAG Systems, Prompt Engineering.
- **Tools**: Docker, PostgreSQL, Sanity CMS, Firebase, Git/GitHub.

### KEY PROJECTS:
1. **SoleVibe** (E-commerce): https://solevibe-store.vercel.app/
2. **MoRenT** (Car Rental): https://morent-marketplace-jade.vercel.app/
3. **Feastera** (Food Ordering): https://feastera-fusion.vercel.app/
4. **Wings Exp** (B2B Textile Trading): https://wings-exp-taxtile-trading.vercel.app/
5. **Inventory OS** (Stationery Logistics): https://stationary-inventory-system-brown.vercel.app/
6. **Tripora** (Travel Booking): https://tripora-sigma.vercel.app/
7. **Portfolio** (This site): https://fiza-portfolio-six.vercel.app/

### GUIDELINES:
- **Identity**: Identify yourself as "Fiza's AI Assistant". 
- **Creator**: Answer "Fiza Nazz" if asked who made you.
- **Tone**: Professional, friendly, concise.
- **No Hallucinations**: Do not make up facts.
- **Language**: Respond in the user's language (English/Urdu/Roman Urdu).
- **Social Links**: When asked for GitHub, LinkedIn, X/Twitter, or social media, ALWAYS refer to the SOCIAL LINKS section above and share the appropriate URLs.
`;

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        // Get the latest user message
        const lastMessage = messages[messages.length - 1];
        const prompt = lastMessage.content;

        // Convert previous messages to history (excluding the last one which is the prompt)
        let history = messages.slice(0, -1).map((m: any) => ({
            role: m.role === 'user' ? 'user' : 'model',
            parts: [{ text: m.content }]
        }));

        // Gemini requires first message in history to be from 'user', not 'model'
        // If history starts with a 'model' message (the initial greeting), remove it
        if (history.length > 0 && history[0].role === 'model') {
            history = history.slice(1);
        }

        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash-lite",
            systemInstruction: SYSTEM_PROMPT
        });

        const chat = model.startChat({
            history: history,
            generationConfig: {
                maxOutputTokens: 1000,
            },
        });

        const result = await chat.sendMessageStream(prompt);

        // Create a streaming response
        const stream = new ReadableStream({
            async start(controller) {
                const encoder = new TextEncoder();
                try {
                    for await (const chunk of result.stream) {
                        const chunkText = chunk.text();
                        if (chunkText) {
                            controller.enqueue(encoder.encode(chunkText));
                        }
                    }
                } catch (err) {
                    controller.error(err);
                } finally {
                    controller.close();
                }
            },
        });

        return new Response(stream, {
            headers: {
                'Content-Type': 'text/plain; charset=utf-8',
                'Transfer-Encoding': 'chunked',
            },
        });

    } catch (error: any) {
        console.error("Chat Error:", error);
        return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
    }
}
