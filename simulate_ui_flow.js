const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI("AIzaSyC3JTM8u1-Z-JF1Nesbqz7_Rw17Pzg6Z0A");

const SYSTEM_PROMPT = `
You are the AI Portfolio Assistant for Fiza Nazz. Your goal is to provide accurate, professional, and helpful information about Fiza.

### ABOUT FIZA NAZZ:
- **Name**: Fiza Nazz
- **Age**: 20 years old
- **Location**: Karachi, Pakistan
- **Title**: Full-Stack Web Developer, IT Expert & AI Engineer.
- **Creator**: Fiza Nazz (If asked who created you, say Fiza Nazz).
`;

async function simulateUIFlow() {
    console.log("Simulating exact UI flow...\n");

    // This is what ChatBot.tsx sends on first user message
    const messages = [
        { role: 'assistant', content: "Hi! I am Fiza's AI assistant. How can I help you today?" },
        { role: 'user', content: "Who created you?" }
    ];

    console.log("Messages being sent:", JSON.stringify(messages, null, 2));

    // Simulate what the API route does
    const lastMessage = messages[messages.length - 1];
    const prompt = lastMessage.content;

    let history = messages.slice(0, -1).map((m) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
    }));

    console.log("\nHistory BEFORE filtering:", JSON.stringify(history, null, 2));

    // Filter out initial model message
    if (history.length > 0 && history[0].role === 'model') {
        history = history.slice(1);
    }

    console.log("\nHistory AFTER filtering:", JSON.stringify(history, null, 2));
    console.log("\nPrompt:", prompt);

    try {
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

        console.log("\n✅ SUCCESS! Response:");
        for await (const chunk of result.stream) {
            process.stdout.write(chunk.text());
        }
        console.log("\n");

    } catch (error) {
        console.log("\n❌ ERROR:", error.message);
    }
}

simulateUIFlow();
