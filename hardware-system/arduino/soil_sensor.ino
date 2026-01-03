// Arduino Nano sketch - Soil moisture sensor (analog) -> Serial JSON output
// Connect soil sensor analog output to A0
// Prints JSON like: { "moisture": 420 }

const int SENSOR_PIN = A0;
const unsigned long INTERVAL_MS = 5000;
unsigned long last = 0;

void setup() {
  Serial.begin(9600);
  while (!Serial) { ; }
}

void loop() {
  unsigned long now = millis();
  if (now - last >= INTERVAL_MS) {
    int raw = analogRead(SENSOR_PIN); // 0-1023
    // Optionally map or calibrate here
    Serial.print("{ \"moisture\": ");
    Serial.print(raw);
    Serial.println(" }");
    last = now;
  }
}
