# Hardware System - Soil Expert (Minimal Demo)

This project demonstrates a minimal end-to-end flow:
- Arduino Nano reading a soil moisture sensor (analog) and printing JSON via Serial
- Optional serial forwarder (Node) to POST readings to the backend
- Express backend that stores latest reading, classifies condition (Dry/Optimal/Excess), runs a simple rule-based AI and an expert simulation
- React (Vite) frontend with a single "Hardware" page to view live readings and interact with the AI/expert chat

---

## Structure

- `hardware-backend/` - Node + Express backend (port 4000)
- `hardware-frontend/` - Vite + React frontend
- `arduino/soil_sensor.ino` - Arduino Nano sketch
- `hardware-backend/serial-forwarder.js` - Optional script to forward Serial -> HTTP

---

## Run Backend

1. Open a terminal in `hardware-backend`:

```bash
cd hardware-system/hardware-backend
npm install
npm run start
```

Server will run at http://localhost:4000

Endpoints:
- `POST /api/sensor` { "moisture": number } => store latest reading
- `GET /api/latest` => { connected, moisture, condition, timestamp }
- `POST /api/analyze` { crop, soilType, location } => start AI session, returns conversationId and next question
- `POST /api/answer` { conversationId, answer } => submit an answer and progress expert simulation
- `GET /api/conversation/:id` => fetch messages for a session

Notes: This demo uses in-memory storage. To persist data, wire up MongoDB in `server.js` (left intentionally simple).

---

## Run Frontend

1. Open another terminal in `hardware-frontend`:

```bash
cd hardware-system/hardware-frontend
npm install
npm run dev
```

Open the Vite URL (usually http://localhost:5173). The single page is named **Hardware** and shows connection status, live moisture, condition, and a form to contact the Soil Expert.

---

## Arduino

- Connect soil moisture sensor analog output to A0.
- Use `arduino/soil_sensor.ino` sketch on an Arduino Nano.
- The sketch prints lines like: `{ "moisture": 420 }` every 5 seconds at 9600 baud.

### Forward Serial -> HTTP (optional)

If you have Arduino connected to your machine and want readings to be forwarded to the backend:

1. Install required packages in `hardware-backend`:

```bash
cd hardware-system/hardware-backend
npm install serialport @serialport/parser-readline axios
```

2. Run the forwarder with your COM port (Windows example `COM3`):

```bash
node serial-forwarder.js COM3
```

This reads Serial lines, parses JSON, and posts `{ moisture }` to `http://localhost:4000/api/sensor`.

Alternatively, if you don't have hardware, you can simulate sensor readings with curl:

```bash
curl -X POST http://localhost:4000/api/sensor -H "Content-Type: application/json" -d "{ \"moisture\": 420 }"
```

---

## Typical Flow

1. Start backend and frontend.
2. Run the Arduino sketch on your Nano and the serial forwarder OR simulate readings via curl.
3. On the Hardware page, you'll see "Connected" when a recent reading exists. Live moisture and condition update automatically.
4. Fill the form (crop, soil type, location) and start analysis. The AI will give an initial recommendation, then ask follow-up questions. Answer them to receive final expert recommendations. The final message ends with: "Thank you for contacting the Soil Expert." (as required)

---

## Extending to LLM

The AI module is simple and rule-based. This repo includes an optional LLM adapter (`hardware-backend/llm.js`) that calls an LLM (OpenAI) if configured. To enable it, set the environment variable `USE_LLM=1` and provide `OPENAI_API_KEY` (and optionally `OPENAI_MODEL`) in your environment. The adapter falls back to deterministic advice if the key is missing.

Example (Linux/macOS):

```bash
export USE_LLM=1
export OPENAI_API_KEY="sk-..."
export OPENAI_MODEL="gpt-4o-mini"
node server.js
```

On Windows (PowerShell):

```powershell
$env:USE_LLM = "1"
$env:OPENAI_API_KEY = "sk-..."
node server.js
```

Notes:
- Prompts are kept concise and the final expert message always ends with: "Thank you for contacting the Soil Expert."
- Keep API keys secret and only configure them on the server side.
- If you prefer not to use an LLM, do not set `USE_LLM` or `OPENAI_API_KEY` and the server will use the rule-based fallback.

---

If anything needs changing or you want a MongoDB-backed version, tell me which parts to convert and I will update the code. Enjoy! 🎯
