// Optional helper to forward Arduino Serial JSON -> POST /api/sensor
// Usage: node serial-forwarder.js COM3

const SerialPort = require('serialport');
const Readline = require('@serialport/parser-readline');
const axios = require('axios');

const portName = process.argv[2];
if (!portName) {
  console.error('Usage: node serial-forwarder.js <COM_PORT>');
  process.exit(1);
}

const port = new SerialPort(portName, { baudRate: 9600 });
const parser = port.pipe(new Readline({ delimiter: '\n' }));

parser.on('data', async (line) => {
  try {
    const data = JSON.parse(line);
    if (typeof data.moisture === 'number') {
      await axios.post('http://localhost:4000/api/sensor', { moisture: data.moisture });
      console.log('Forwarded moisture:', data.moisture);
    } else {
      console.log('Ignored:', line);
    }
  } catch (err) {
    console.error('Parse error:', err.message);
  }
});

port.on('open', () => console.log('Serial port opened:', portName));
