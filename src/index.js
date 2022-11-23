// Day 119 src
require('dotenv').config(); const express = require('express'); const { OpenAI } = require('openai'); const path = require('path');
const app = express(); app.use(express.static(path.join(__dirname, 'public'))); app.use(express.json());
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
app.post('/api/parse-resume', async (req, res) => {
    try {
        const { text } = req.body;
        const completion = await openai.chat.completions.create({ model: 'gpt-3.5-turbo', messages: [{ role: 'user', content: `Parse resume into JSON (name, email, skills): ${text}` }]});
        res.json({ result: completion.choices[0].message.content });
    } catch (e) { res.status(500).json({ error: 'Failed' }); }
});
app.listen(3000, () => console.log('Port 3000'));
