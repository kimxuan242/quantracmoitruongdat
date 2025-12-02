const express = require('express');
const path = require('path');
const OpenAI = require('openai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/host', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'host.html'));
});
app.get('/overview', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'overview.html'));
});
app.get('/chat', (req, res) => res.sendFile(path.join(__dirname, 'public', 'chat.html')));
app.get('/baocaoloi', (req, res) => res.sendFile(path.join(__dirname, 'public', 'baocaoloi.html')));
app.get('/k', (req, res) => res.sendFile(path.join(__dirname, 'public', 'k.html')));
app.get('/k-30days', (req, res) => res.sendFile(path.join(__dirname, 'public', 'k-30days.html')));
app.get('/lienlac', (req, res) => res.sendFile(path.join(__dirname, 'public', 'lienlac.html')));
app.get('/n', (req, res) => res.sendFile(path.join(__dirname, 'public', 'n.html')));
app.get('/n-30days', (req, res) => res.sendFile(path.join(__dirname, 'public', 'n-30days.html')));
app.get('/p', (req, res) => res.sendFile(path.join(__dirname, 'public', 'p.html')));
app.get('/p-30days', (req, res) => res.sendFile(path.join(__dirname, 'public', 'p-30days.html')));
app.get('/pH', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pH.html')));
app.get('/pH-30days', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pH-30days.html')));
app.get('/quanly', (req, res) => res.sendFile(path.join(__dirname, 'public', 'quanly.html')));
app.get('/report', (req, res) => res.sendFile(path.join(__dirname, 'public', 'report.html')));
app.get('/stats', (req, res) => res.sendFile(path.join(__dirname, 'public', 'stats.html')));

app.post('/chat', async (req, res) => {
  const userMessage = req.body.message;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: 'Bạn là một trợ lý AI thân thiện.' },
        { role: 'user', content: userMessage },
      ],
    });

    const reply = completion.choices[0].message.content;
    res.json({ reply });
  } catch (error) {
    console.error('OpenAI API Error:', error.message);
    res.status(500).json({ reply: '❌ Lỗi máy chủ hoặc API. Vui lòng thử lại sau.' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại: http://localhost:${PORT}`);
});
