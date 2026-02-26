export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');
    
    const { prompt } = req.body;
    const apiKey = process.env.GEMINI_API_KEY; 

    const systemPrompt = "You are YouTube School AI. You are an expert in YouTube growth, SEO, and scripts. Answer only YouTube related questions in natural Hinglish. User query: ";

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: systemPrompt + prompt }] }]
            })
        });

        const data = await response.json();
        const text = data.candidates[0].content.parts[0].text;
        res.status(200).json({ text });
    } catch (error) {
        res.status(500).json({ text: "AI Response nahi mil raha. Key check karein." });
    }
}
