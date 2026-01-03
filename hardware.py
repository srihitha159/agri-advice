import serial
import serial.tools.list_ports
import requests
import time
import logging
import traceback
import sys

PORT = "COM3"        # change if needed
BAUD = 9600
URL = "http://localhost:5000/api/soil-data"
SLEEP_SEC = 1
LOG_FILE = "hardware.log"

# Configure logging: console + file
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s: %(message)s",
    handlers=[
        logging.StreamHandler(sys.stdout),
        logging.FileHandler(LOG_FILE, encoding="utf-8"),
    ],
)

def available_ports():
    return [p.device for p in serial.tools.list_ports.comports()]

def main():
    logging.info("Available serial ports: %s", available_ports())
    try:
        arduino = serial.Serial(PORT, BAUD, timeout=2)
        logging.info("Opened serial port %s at %d baud", PORT, BAUD)
    except Exception:
        logging.exception("Could not open serial port %s", PORT)
        return

    try:
        while True:
            try:
                raw = arduino.readline().decode(errors="ignore").strip()
                if not raw:
                    continue
                logging.info("Raw reading: %s", raw)

                try:
                    moisture = int(raw)
                except ValueError:
                    logging.warning("Non-integer reading — skipping: %s", raw)
                    continue

                data = {"moisture": moisture}
                try:
                    resp = requests.post(URL, json=data, timeout=5)
                    resp.raise_for_status()
                    logging.info("Data sent, status: %s", resp.status_code)
                except Exception:
                    logging.exception("Failed to send data to %s", URL)

                time.sleep(SLEEP_SEC)

            except KeyboardInterrupt:
                logging.info("Interrupted by user (KeyboardInterrupt).")
                break
            except Exception:
                logging.error("Unexpected error in loop: %s", traceback.format_exc())
    finally:
        try:
            arduino.close()
            logging.info("Serial port closed.")
        except Exception:
            logging.exception("Error closing serial port")

if __name__ == "__main__":
    main()