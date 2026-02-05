const OpenAI = require('openai');

const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: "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",
});

async function testChatbot() {
    console.log("Testing Chatbot Response...");
    try {
        const response = await openai.chat.completions.create({
            model: "meta-llama/llama-3.2-3b-instruct:free",
            messages: [
                { role: "system", content: "You are a helpful assistant." },
                { role: "user", content: "Hello, are you working?" }
            ],
            max_tokens: 50,
        });

        console.log("STATUS: SUCCESS");
        console.log("Response:", response.choices[0].message.content);
    } catch (error) {
        console.log("STATUS: FAILED");
        console.log("Error Code:", error.status || "Unknown");
        console.log("Error Message:", error.message);
    }
}

testChatbot();
