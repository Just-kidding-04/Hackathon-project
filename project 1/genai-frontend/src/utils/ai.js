// Utility to call Google Gemini API
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

export const getAIResponse = async (messages) => {
    if (!GEMINI_API_KEY) {
        // Hardcoded fallback responses
        await new Promise(resolve => setTimeout(resolve, 1000));
        const lastMsg = messages[messages.length - 1].content.toLowerCase();

        if (lastMsg.includes('hello') || lastMsg.includes('hi')) {
            return "Hello there! I'm your GenAI SaaS assistant. How can I help you today?";
        }

        if (lastMsg.includes('price') || lastMsg.includes('cost')) {
            return "Our Pro plan starts at just $19/month and includes unlimited RAG capabilities.";
        }

        return "I'm currently in simulation mode. Please provide a Gemini API key in your environment variables to enable real-time intelligence.";
    }

    try {
        const history = messages.slice(0, -1).map(m => ({
            role: m.role === 'user' ? 'user' : 'model',
            parts: [{ text: m.content }]
        }));

        const response = await fetch(GEMINI_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [
                    ...history,
                    {
                        role: "user",
                        parts: [{ text: messages[messages.length - 1].content }]
                    }
                ]
            })
        });

        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
    } catch (error) {
        console.error("Gemini API Error:", error);
        throw error;
    }
};
