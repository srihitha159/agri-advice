const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
require('dotenv').config();
const llm = require('./llm');
const USE_LLM = process.env.USE_LLM === '1';
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 4000;

// In-memory store (small demo). Can be replaced by MongoDB.
let latestReading = null;
let conversations = {}; // conversationId -> {crop, soilType, location, messages, step}

function classify(moisture) {
  if (moisture < 300) return 'Dry';
  if (moisture <= 600) return 'Optimal';
  return 'Excess';
}

function generateAdvice(moisture, crop, soilType) {
  const condition = classify(moisture);
  let advice = `Current moisture: ${moisture} (${condition}). `;
  if (condition === 'Dry') {
    advice += `Soil looks dry for ${crop} on ${soilType} soil. Consider light irrigation and monitor.`;
  } else if (condition === 'Optimal') {
    advice += `Moisture is within the expected range for ${crop}. Maintain current watering schedule.`;
  } else {
    advice += `Soil moisture is high. Avoid irrigation and improve drainage to protect ${crop}.`;
  }
  return advice;
}

// Endpoint for Arduino or forwarder to POST sensor data
app.post('/api/sensor', (req, res) => {
  const { moisture } = req.body;
  if (typeof moisture !== 'number') {
    return res.status(400).json({ error: 'moisture must be a number' });
  }
  latestReading = { moisture, timestamp: Date.now() };
  console.log('Received moisture:', moisture);
  return res.json({ ok: true });
});

// Get latest reading and condition
app.get('/api/latest', (req, res) => {
  if (!latestReading) return res.json({ connected: false });
  return res.json({
    connected: true,
    moisture: latestReading.moisture,
    condition: classify(latestReading.moisture),
    timestamp: latestReading.timestamp,
  });
});

// Start an AI analysis session based on user form
app.post('/api/analyze', async (req, res) => {
  const { crop, soilType, location } = req.body;
  if (!crop || !soilType || !location) {
    return res.status(400).json({ error: 'crop, soilType, and location required' });
  }
  const moisture = latestReading ? latestReading.moisture : null;
  let initialText;
  if (moisture === null) {
    initialText = `No sensor data available. Please ensure your sensor is connected.`;
  } else if (USE_LLM) {
    try {
      initialText = await llm.generateInitialAdvice(moisture, crop, soilType);
    } catch (err) {
      console.error('LLM initial advice error:', err.message);
      initialText = generateAdvice(moisture, crop, soilType);
    }
  } else {
    initialText = generateAdvice(moisture, crop, soilType);
  }

  // Create a conversation
  const id = uuidv4();
  const followUps = [
    'How long has it been since the last irrigation (in days)?',
    'What is your irrigation method (drip/sprinkler/manual)?',
  ];
  conversations[id] = {
    crop, soilType, location, step: 0, answers: {}, messages: [
      { role: 'ai', text: initialText }
    ], followUps
  };

  return res.json({ conversationId: id, initial: initialText, nextQuestion: followUps[0] });
});

// Submit answer(s) and progress expert simulation
app.post('/api/answer', async (req, res) => {
  const { conversationId, answer } = req.body;
  if (!conversationId || typeof answer !== 'string') return res.status(400).json({ error: 'conversationId and answer required' });
  const conv = conversations[conversationId];
  if (!conv) return res.status(404).json({ error: 'Conversation not found' });

  // Store answer
  conv.answers[`q${conv.step + 1}`] = answer;
  conv.step += 1;
  conv.messages.push({ role: 'user', text: answer });

  // If there are more questions, ask next
  if (conv.step < conv.followUps.length) {
    const q = conv.followUps[conv.step];
    conv.messages.push({ role: 'ai', text: q });
    return res.json({ nextQuestion: q, messages: conv.messages });
  }

  // Otherwise, produce final expert solution
  const moisture = latestReading ? latestReading.moisture : null;
  const condition = moisture === null ? 'Unknown' : classify(moisture);
  let finalText;
  if (USE_LLM) {
    try {
      finalText = await llm.generateFinalAdvice(conv, moisture);
    } catch (err) {
      console.error('LLM final advice error:', err.message);
      finalText = `Final Expert Advice for ${conv.crop} (${conv.soilType}) at ${conv.location}:\n\nCurrent moisture: ${moisture ?? 'N/A'} (${condition}). Based on your answers: time since last irrigation ${conv.answers.q1}, method ${conv.answers.q2}.\n\nRecommendation: ${condition === 'Dry' ? 'Irrigate now with light drip irrigation. Monitor frequently.' : condition === 'Optimal' ? 'Keep current schedule and monitor.' : 'Stop irrigation, check drainage and avoid waterlogging.'}\n\nThank you for contacting the Soil Expert.`;
    }
  } else {
    finalText = `Final Expert Advice for ${conv.crop} (${conv.soilType}) at ${conv.location}:\n\nCurrent moisture: ${moisture ?? 'N/A'} (${condition}). Based on your answers: time since last irrigation ${conv.answers.q1}, method ${conv.answers.q2}.\n\nRecommendation: ${condition === 'Dry' ? 'Irrigate now with light drip irrigation. Monitor frequently.' : condition === 'Optimal' ? 'Keep current schedule and monitor.' : 'Stop irrigation, check drainage and avoid waterlogging.'}\n\nThank you for contacting the Soil Expert.`;
  }

  conv.messages.push({ role: 'ai', text: finalText });
  conv.finished = true;

  return res.json({ final: finalText, messages: conv.messages });
});

// Get conversation messages
app.get('/api/conversation/:id', (req, res) => {
  const conv = conversations[req.params.id];
  if (!conv) return res.status(404).json({ error: 'Not found' });
  return res.json({ messages: conv.messages, finished: !!conv.finished });
});

app.listen(PORT, () => {
  console.log(`Hardware backend running on http://localhost:${PORT}`);
});
