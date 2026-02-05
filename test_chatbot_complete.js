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

async function testChatbotComplete() {
    console.log("Testing chatbot with complete flow...\n");

    const testQueries = [
        "Hello! Who are you?",
        "Who created you?",
        "Tell me about Fiza Nazz"
    ];

    for (const query of testQueries) {
        console.log(`\n📝 Query: "${query}"`);
        try {
            const model = genAI.getGenerativeModel({
                model: "gemini-2.5-flash-lite",
                systemInstruction: SYSTEM_PROMPT
            });

            const result = await model.generateContent(query);
            const response = result.response.text();

            console.log(`✅ Response: ${response}\n`);
        } catch (error) {
            console.log(`❌ Error: ${error.message}\n`);
        }
    }
}

testChatbotComplete();
