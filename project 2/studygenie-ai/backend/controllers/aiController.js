const fs = require('fs');
const path = require('path');
const { generateAIResponse } = require('../utils/ai');
const { extractText, buildContext } = require('../utils/rag');

const FILES_DATA = path.resolve(__dirname, '../data/files.json');
const getFiles = () => {
    try {
        return JSON.parse(fs.readFileSync(FILES_DATA, 'utf8'));
    } catch (e) {
        return [];
    }
};

exports.chatWithAI = async (req, res) => {
    const { message, fileId } = req.body;
    try {
        let context = '';
        if (fileId) {
            const files = getFiles();
            const file = files.find(f => f.id == fileId);
            if (file) {
                const text = await extractText(file.path);
                context = buildContext(text, message);
            }
        }

        const prompt = context
            ? `Context: ${context}\n\nQuestion: ${message}\n\nPlease answer the question based on the provided context if possible.`
            : message;

        const response = await generateAIResponse(prompt);
        res.json({ response });
    } catch (error) {
        res.status(500).json({ message: 'AI processing failed' });
    }
};

exports.generateQuiz = async (req, res) => {
    const { fileId } = req.body;
    try {
        const files = getFiles();
        const file = files.find(f => f.id == fileId);
        if (!file) return res.status(404).json({ message: 'File not found' });

        const text = await extractText(file.path);
        const context = buildContext(text, '');

        const prompt = `Based on the following study material, generate a quiz with 5 multiple-choice questions. 
        Format the output as a RAW JSON array of objects with keys: 'question', 'options' (array of 4 strings), and 'correctAnswer' (string). 
        Do not include any markdown tags, code blocks, or introductory text. Just the JSON array.

        Material: ${context}`;

        const response = await generateAIResponse(prompt);

        // Try to find and parse JSON even if the AI included other text
        let cleanQuiz;
        try {
            const jsonMatch = response.match(/\[[\s\S]*\]/);
            if (jsonMatch) {
                cleanQuiz = JSON.parse(jsonMatch[0]);
            } else {
                cleanQuiz = JSON.parse(response);
            }
        } catch (e) {
            console.error('Quiz Parsing Error:', e, 'Raw Response:', response);
            return res.status(500).json({ message: 'Genie returned formatted text instead of data. Please try again.' });
        }

        res.json({ quiz: cleanQuiz });
    } catch (error) {
        console.error('Quiz Controller Error:', error);
        res.status(500).json({ message: 'Quiz generation failed' });
    }
};

exports.generateRoadmap = async (req, res) => {
    const { goal } = req.body;
    try {
        const prompt = `Create a structured study roadmap for a student aiming to learn '${goal}'. Include key topics, timeline, and recommended resources. Format it as a detailed text guide.`;
        const response = await generateAIResponse(prompt);
        res.json({ roadmap: response });
    } catch (error) {
        res.status(500).json({ message: 'Roadmap generation failed' });
    }
};
