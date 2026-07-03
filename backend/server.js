const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // Serve static files (HTML, CSS, JS) from the current directory

// Initialize the AI SDK
// It automatically picks up the GEMINI_API_KEY from your .env file
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// API Endpoint for the chatbot
app.post('/api/chat', async (req, res) => {
    try {
        const { prompt } = req.body;
        
        if (!prompt) {
            return res.status(400).json({ error: "Prompt is required" });
        }

        // Get the generative model
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        
        // Generate content based on the user's prompt
        const result = await model.generateContent(prompt);
        const responseText = result.response.text();

        res.json({ reply: responseText });
        
    } catch (error) {
        console.error("AI API Error:", error);
        res.status(500).json({ error: "Failed to generate response." });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});