const OpenAI = require('openai');

const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: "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",
});

async function identityTest() {
    console.log("Testing Identity with openrouter/auto...");
    try {
        const response = await openai.chat.completions.create({
            model: "openrouter/auto",
            messages: [
                { role: "system", content: "You are Fiza's AI Assistant. If asked who created you, say Fiza Nazz." },
                { role: "user", content: "Who created you?" }
            ],
            max_tokens: 50
        });
        console.log("--- IDENTITY SUCCESS ---");
        console.log("Chatbot said:", response.choices[0].message.content);
        return true;
    } catch (error) {
        console.log("--- IDENTITY FAILED ---");
        console.log("Error:", error.message);
        return false;
    }
}

identityTest();
