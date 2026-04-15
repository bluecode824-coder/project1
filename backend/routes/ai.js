const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const productivityTips = [
  "Breaking your work down into smaller chunks is highly effective!",
  "Remember to take short breaks. The Pomodoro technique works wonders.",
  "Stay hydrated and avoid screen fatigue. You're doing great!",
  "Try tackling your hardest task first thing in the morning.",
  "Focus on one thing at a time. Multitasking is a productivity killer.",
  "A quick 5-minute walk can completely reset your focus."
];

const greetings = [
  "Hello! Ready to crush some goals today?",
  "Hi Saransh! I am here to keep you on track.",
  "Hey! What's the main focus for today?"
];

router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;
    const lowerMessage = message ? message.toLowerCase() : "";
    
    let responseText = "";
    
    // Simple mock contextual logic
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      responseText = greetings[Math.floor(Math.random() * greetings.length)];
    } else if (lowerMessage.includes('tired') || lowerMessage.includes('exhausted') || lowerMessage.includes('sleep')) {
      responseText = "It sounds like you need a break. Remember, resting is just as important as working. Step away for 10 minutes!";
    } else if (lowerMessage.includes('stuck') || lowerMessage.includes('help') || lowerMessage.includes('hard')) {
      responseText = "When you're feeling stuck, try explaining the problem out loud to yourself (rubber ducking), or break the task into the absolute smallest next step.";
    } else if (lowerMessage.includes('focus') || lowerMessage.includes('distracted')) {
      responseText = "If you're struggling to focus, try closing all other browser tabs and committing to just 5 minutes of work. Getting started is the hardest part.";
    } else {
      responseText = productivityTips[Math.floor(Math.random() * productivityTips.length)];
    }

    res.status(200).json({ response: responseText });
  } catch (error) {
    console.error('AI Error:', error);
    res.status(500).json({ error: 'Failed to generate AI response' });
  }
});

router.post('/breakdown', async (req, res) => {
  try {
    const { taskTitle } = req.body;
    if (!taskTitle) {
      return res.status(400).json({ error: 'taskTitle is required' });
    }

    if (!process.env.GEMINI_API_KEY) {
       // Mock response if no API key is provided
       return res.status(200).json({ subtasks: [`Analyze requirements for ${taskTitle}`, `Draft initial version`, `Review and finalize execution`] });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `Break down the following task into 3 to 5 small, actionable sub-tasks. 
    Return ONLY a valid JSON array of strings representing the sub-tasks. No markdown formatting or explanation.
    Task: "${taskTitle}"`;

    const result = await model.generateContent(prompt);
    let text = result.response.text();
    text = text.replace(/\`\`\`json/g, '').replace(/\`\`\`/g, '').trim();

    const subtasks = JSON.parse(text);
    res.status(200).json({ subtasks });
  } catch (error) {
    console.error('AI Breakdown Error:', error);
    // Fallback response if AI fails
    res.status(200).json({ subtasks: [`Outline steps for ${req.body.taskTitle}`, `Execute steps`, `Verify completion`] });
  }
});

module.exports = router;
