import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

// Initialize Gemini with proper error handling
const initializeGemini = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        console.error('GEMINI_API_KEY is missing from environment variables');
        return null;
    }

    try {
        return new GoogleGenerativeAI(apiKey);
    } catch (error) {
        console.error('Failed to initialize Google Generative AI:', error);
        return null;
    }
};

const genAI = initializeGemini();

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
        // Validate API key availability
        if (!genAI) {
            return NextResponse.json(
                { error: 'AI service is not properly configured. Please check your API key.' },
                { status: 500 }
            );
        }

        const { messages } = await req.json();

        // Validate input
        if (!messages || !Array.isArray(messages) || messages.length === 0) {
            return NextResponse.json(
                { error: 'Invalid messages format' },
                { status: 400 }
            );
        }

        // Get the latest user message
        const lastMessage = messages[messages.length - 1];
        if (!lastMessage || lastMessage.role !== 'user') {
            return NextResponse.json(
                { error: 'Last message must be from user' },
                { status: 400 }
            );
        }

        const prompt = lastMessage.content;
        if (!prompt || typeof prompt !== 'string') {
            return NextResponse.json(
                { error: 'Invalid message content' },
                { status: 400 }
            );
        }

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

        try {
            const model = genAI.getGenerativeModel({
                model: "gemini-2.5-flash",
                systemInstruction: SYSTEM_PROMPT
            });

            const chat = model.startChat({
                history: history,
                generationConfig: {
                    maxOutputTokens: 1000,
                },
            });

            // Test the API key by attempting to send a simple message first
            try {
                const testResponse = await chat.sendMessage("Test connection");
                // If test passes, proceed with the actual request
            } catch (connectionError: any) {
                console.error('Gemini API connection test failed:', connectionError);
                if (connectionError.message && (connectionError.message.includes('API key') || connectionError.message.includes('403') || connectionError.message.includes('401'))) {
                    return NextResponse.json(
                        { error: 'AI service configuration error. Please check your API key.' },
                        { status: 500 }
                    );
                }
                throw connectionError; // Re-throw if it's a different error
            }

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
                        console.error('Streaming error:', err);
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
        } catch (modelError: any) {
            console.error('Gemini API Error:', modelError);

            // Handle specific API errors
            if (modelError.message && modelError.message.includes('API key')) {
                return NextResponse.json(
                    { error: 'AI service configuration error. Please check your API key.' },
                    { status: 500 }
                );
            }

            return NextResponse.json(
                { error: `AI service error: ${modelError.message || 'Unknown error'}` },
                { status: 500 }
            );
        }

    } catch (error: any) {
        console.error("Chat API Error:", error);
        return NextResponse.json(
            { error: `Internal server error: ${error.message || 'Unknown error'}` },
            { status: 500 }
        );
    }
}
