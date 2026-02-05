const OpenAI = require('openai');

const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: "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",
});

async function checkNow() {
    console.log("Testing with openrouter/auto...");
    try {
        const response = await openai.chat.completions.create({
            model: "openrouter/auto",
            messages: [{ role: "user", content: "Hi" }],
            max_tokens: 10
        });
        console.log("--- SUCCESS! ---");
        console.log("Chatbot said:", response.choices[0].message.content);
        return true;
    } catch (error) {
        console.log("--- FAILED ---");
        console.log("Error Message:", error.message);
        console.log("Error Code:", error.status || error.code);
        return false;
    }
}

checkNow();
