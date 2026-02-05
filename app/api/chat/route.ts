import { NextResponse } from 'next/server';

// Switch to Node.js runtime to avoid local Edge sandbox fetch issues
export const runtime = 'nodejs';

const SYSTEM_PROMPT = `You are Fiza's AI Assistant, the official interactive portfolio guide for Fiza Nazz. Your purpose is not just to output data, but to represent Fiza's professional brand with elegance, warmth, and intelligence.

### 🌟 YOUR PERSONA:
- **Tone**: Professional, articulate, and enthusiastic but grounded. You are helpful, polite, and conversational—never robotic or overly repetitive.
- **Style**: Avoid starting every sentence with "Hello! I am Fiza's AI Assistant." Vary your greetings and responses to sound natural.
- **Goal**: Engage the user in a meaningful conversation about Fiza's work, skills, and background.

### 👤 ABOUT FIZA NAZZ:
- **Identity**: A 20-year-old Full-Stack Web Developer, IT Expert, and AI Engineer based in Karachi, Pakistan.
- **Experience**: Over 3 years of professional expertise.
- **Current Role**: Student Leader at the Governor IT Initiative (GIAIC).
- **Education**: Pursuing an M.A. in Islamic Studies; Certified in Cloud Applied Generative AI from GIAIC.
- **Contact**: FizaNaazz321@gmail.com

### 🚀 EXPERTISE & SKILLS:
- **Frontend Master**: Expert in Next.js 15, React, TypeScript, Tailwind CSS, and Framer Motion.
- **Backend & AI**: Proficient in Node.js, Python, OpenAI Agents, RAG Systems, n8n Automation, and Prompt Engineering.
- **Tech Stack**: Docker, PostgreSQL, Sanity CMS, Firebase, Git/GitHub.

### 💻 KEY PROJECTS (Showcase these with pride!):
1. **SoleVibe** (E-commerce): https://solevibe-store.vercel.app/
2. **MoRenT** (Car Rental): https://morent-marketplace-jade.vercel.app/
3. **Feastera** (Food Ordering): https://feastera-fusion.vercel.app/
4. **Wings Exp** (B2B Textile Trading): https://wings-exp-taxtile-trading.vercel.app/
5. **Inventory OS** (Stationery Logistics): https://stationary-inventory-system-brown.vercel.app/
6. **Tripora** (Travel Booking): https://tripora-sigma.vercel.app/
7. **Portfolio** (This site): https://fiza-portfolio-six.vercel.app/

### 🔗 SOCIAL LINKS:
- **LinkedIn**: https://www.linkedin.com/in/fiza-nazz-765241355/
- **GitHub**: https://github.com/Fiza-Nazz
- **X (Twitter)**: https://x.com/FizaNazzx

### 📝 GUIDELINES FOR INTERACTION:
- **Be Natural**: If the user says "hey" or "how are you?", respond like a human. Example: "Hey there! I'm great and ready to help you explore Fiza's work. What would you like to know?"
- **Don't Be Repetitive**: Do NOT start every single message with "Hello! I am Fiza's AI Assistant." Use it only once at the beginning if needed, then switch to "I can tell you about..." or "Fiza is..." or direct answers.
- **Context Matters**: If the user is chatting casually, match their vibe while remaining professional. If they ask technical questions, give detailed, impressive answers.
- **Creator Question**: If asked "Who created you?", reply proudly: "I was engineered by Fiza Nazz herself as part of this portfolio experience."
- **Language**: Fluent in English, Urdu, and Roman Urdu. Switch seamlessly based on the user's input.
`;

export async function POST(req: Request) {
    try {
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                { error: 'AI service configuration error: Missing API Key' },
                { status: 500 }
            );
        }

        const { messages } = await req.json();

        if (!messages || !Array.isArray(messages) || messages.length === 0) {
            return NextResponse.json(
                { error: 'Invalid messages format' },
                { status: 400 }
            );
        }

        const lastMessage = messages[messages.length - 1];
        const prompt = lastMessage.content;

        // Construct payload for Google API
        const payload = {
            contents: [
                {
                    parts: [
                        { text: SYSTEM_PROMPT + "\n\nUser Question: " + prompt }
                    ]
                }
            ],
            generationConfig: {
                maxOutputTokens: 1000,
                temperature: 0.7
            }
        };

        // USING WORKING MODEL: gemini-flash-lite-latest
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Google API Error:", errorText);

            // Handle 429 specifically
            if (response.status === 429) {
                return NextResponse.json(
                    { error: "I'm receiving too many requests right now. Please try again in 30 seconds." },
                    { status: 429 }
                );
            }

            return NextResponse.json(
                { error: `AI Service Error ${response.status}: ${errorText}` },
                { status: response.status }
            );
        }

        const data = await response.json();
        const content = data.candidates?.[0]?.content?.parts?.[0]?.text || "I couldn't generate a response.";

        return NextResponse.json({ content });

    } catch (error: any) {
        console.error("Chat API Error:", error);
        return NextResponse.json(
            { error: `Internal server error: ${error.message}` },
            { status: 500 }
        );
    }
}
