const axios = require('axios');

const OPENAI_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-3.5-turbo';

async function callOpenAI(messages) {
  if (!OPENAI_KEY) throw new Error('OPENAI_API_KEY not set');
  const res = await axios.post('https://api.openai.com/v1/chat/completions', {
    model: OPENAI_MODEL,
    messages,
    max_tokens: 400,
    temperature: 0.2,
  }, {
    headers: { Authorization: `Bearer ${OPENAI_KEY}` }
  });
  return res.data.choices[0].message.content.trim();
}

function classify(moisture){
  if (moisture === null || moisture === undefined) return 'Unknown';
  if (moisture < 300) return 'Dry';
  if (moisture <= 600) return 'Optimal';
  return 'Excess';
}

async function generateInitialAdvice(moisture, crop, soilType){
  // If no LLM key, fallback to deterministic advice
  if (!OPENAI_KEY) {
    const condition = classify(moisture);
    const adv = `Current moisture: ${moisture} (${condition}). ` +
      (condition === 'Dry'
        ? `Soil looks dry for ${crop} on ${soilType} soil. Consider light irrigation and monitor.`
        : condition === 'Optimal'
          ? `Moisture is within the expected range for ${crop}. Maintain current watering schedule.`
          : `Soil moisture is high. Avoid irrigation and improve drainage to protect ${crop}.`);
    return adv;
  }

  const condition = classify(moisture);
  const messages = [
    { role: 'system', content: 'You are a concise and helpful soil expert. Keep advice short and practical.' },
    { role: 'user', content: `Provide a short advisory sentence for a farm:

Moisture: ${moisture} (${condition})
Crop: ${crop}
Soil: ${soilType}

Keep it practical and end the message with the exact sentence: "Thank you for contacting the Soil Expert."` }
  ];

  const out = await callOpenAI(messages);
  return out.endsWith('Thank you for contacting the Soil Expert.') ? out : `${out}\n\nThank you for contacting the Soil Expert.`;
}

async function generateFinalAdvice(conversation, moisture){
  if (!OPENAI_KEY){
    const condition = classify(moisture);
    return `Final Expert Advice for ${conversation.crop} (${conversation.soilType}) at ${conversation.location}:\n\nCurrent moisture: ${moisture ?? 'N/A'} (${condition}). Based on your answers: time since last irrigation ${conversation.answers.q1}, method ${conversation.answers.q2}.\n\nRecommendation: ${condition === 'Dry' ? 'Irrigate now with light drip irrigation. Monitor frequently.' : condition === 'Optimal' ? 'Keep current schedule and monitor.' : 'Stop irrigation, check drainage and avoid waterlogging.'}\n\nThank you for contacting the Soil Expert.`;
  }

  const condition = classify(moisture);
  const messages = [
    { role: 'system', content: 'You are a soil expert. Produce a helpful final advisory message summarizing data, answers, and giving a clear recommendation. End the message with the exact sentence: "Thank you for contacting the Soil Expert."' },
    { role: 'user', content: `Produce a final advice for this case:

Crop: ${conversation.crop}
Soil: ${conversation.soilType}
Location: ${conversation.location}
Moisture: ${moisture ?? 'N/A'} (${condition})
Answers: ${JSON.stringify(conversation.answers)}

Write a short final recommendation and ensure the last line is: "Thank you for contacting the Soil Expert."` }
  ];

  const out = await callOpenAI(messages);
  return out.endsWith('Thank you for contacting the Soil Expert.') ? out : `${out}\n\nThank you for contacting the Soil Expert.`;
}

module.exports = { generateInitialAdvice, generateFinalAdvice };
