const { GoogleGenerativeAI } = require("@google/generative-ai");

// Using the key provided by the user
const genAI = new GoogleGenerativeAI("AIzaSyC3JTM8u1-Z-JF1Nesbqz7_Rw17Pzg6Z0A");

async function verifyChat() {
    // Matching the model set in route.ts by the user
    const modelName = "gemini-2.5-flash-lite-preview-09-2025";
    // Wait, the user put "gemini-2.5-flash-lite" in route.ts. 
    // In the list output earlier: 'models/gemini-2.5-flash-lite' was listed.
    // Let's try exactly what the user put: "gemini-2.5-flash-lite"

    console.log(`Testing model: gemini-2.5-flash-lite ...`);

    try {
        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash-lite"
        });

        const result = await model.generateContent("Hello, who are you?");
        const response = result.response;
        const text = response.text();

        console.log("✅ SUCCESS!");
        console.log("Response:", text);
    } catch (error) {
        console.log("❌ FAILED");
        console.log("Error:", error.message);
    }
}

verifyChat();
