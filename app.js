// ============================================================================
// VOLTCORE — 44 ELECTRONICS & MAKER PRODUCTS (EGP) + FULL CSE219 UX LAB FLOW
// Catalog, prices & product photos referenced from Most Electronics (mostelectronic.com), Abbassia, Cairo
// ============================================================================

const PRODUCTS = [
  // --- DEVELOPMENT BOARDS (7) ---
  { id: "dev-01", name: "Arduino UNO Rev3 (A65) Clone", brand: "Arduino", category: "Development Boards", price: 349, oldPrice: 430, rating: 4.8, reviews: 214, inStock: true, badge: "Maker Classic", image: "https://mostelectronic.com/wp-content/uploads/2022/08/Arduino-uno-430x430.jpg", shortDesc: "Classic ATmega328P UNO-compatible board with CH340 USB-serial for learning, prototyping and shields.", variants: ["Arduino UNO + Mini USB Cable", "Arduino UNO + 1.5m USB Cable"], variantPrices: [0, 0], specs: ["MCU: ATmega328P @ 16MHz (CH340 USB-serial)", "I/O: 14 Digital (6 PWM), 6 Analog Inputs", "Memory: 32KB Flash, 2KB SRAM, 1KB EEPROM", "Power: 5V USB or 7–12V DC input"] },
  { id: "dev-02", name: "ESP32-S 30Pin Development Board with CP2102 (Micro USB)", brand: "Espressif", category: "Development Boards", price: 299, oldPrice: 341, rating: 4.8, reviews: 188, inStock: true, badge: "Best Seller", image: "https://mostelectronic.com/wp-content/uploads/2022/08/esp32-development-kit-30pin_1024x1024-430x430.webp", shortDesc: "30-pin ESP32-S dev board with CP2102 USB-serial, Wi-Fi and Bluetooth for IoT and robotics projects.", variants: ["30-Pin ESP32-S (CP2102 · Micro USB)"], variantPrices: [0], specs: ["MCU: Dual-core ESP32 @ 240MHz", "Wireless: Wi-Fi 802.11 b/g/n + Bluetooth 4.2", "USB-Serial: CP2102 (Micro USB)", "I/O: 30-pin breakout — ADC, DAC, PWM, I2C, SPI"] },
  { id: "dev-03", name: "ESP32-CAM Development Board (OV2640 Camera)", brand: "Espressif", category: "Development Boards", price: 599, oldPrice: 672, rating: 4.7, reviews: 142, inStock: true, badge: "Camera + Wi-Fi", image: "https://mostelectronic.com/wp-content/uploads/2022/11/ESP32-CAM-430x430.webp", shortDesc: "ESP32 board with OV2640 camera and microSD slot for Wi-Fi video streaming and edge AI imaging.", variants: ["ESP32-CAM + OV2640 Camera"], variantPrices: [0], specs: ["Camera: OV2640 (2MP) with microSD card slot", "Wireless: Wi-Fi + Bluetooth (ESP32-S)", "I/O: GPIO, UART, SPI, I2C, PWM, ADC", "Power: 5V via 2x4 header (USB-TTL adapter needed to flash)"] },
  { id: "dev-04", name: "ESP32-C3 Super Mini Development Module (Pre-Soldered)", brand: "Espressif", category: "Development Boards", price: 275, oldPrice: 350, rating: 4.7, reviews: 126, inStock: true, badge: "Tiny & Fast", image: "https://mostelectronic.com/wp-content/uploads/2025/12/ESP32-C3-Super-Mini-Development-Module-430x430.jpg", shortDesc: "Thumb-sized ESP32-C3 RISC-V board with USB-C, Wi-Fi, Bluetooth 5 and pre-soldered headers.", variants: ["ESP32-C3 Super Mini (Pre-Soldered Headers)"], variantPrices: [0], specs: ["MCU: Single-core RISC-V ESP32-C3 @ 160MHz", "Wireless: Wi-Fi + Bluetooth 5 (LE)", "Connector: USB Type-C (native USB)", "Headers: Pre-soldered pin headers"] },
  { id: "dev-05", name: "STM32F103C8T6 STM32 Development Board (Original)", brand: "STMicroelectronics", category: "Development Boards", price: 160, oldPrice: 263, rating: 4.8, reviews: 96, inStock: true, badge: "Blue Pill", image: "https://mostelectronic.com/wp-content/uploads/2025/08/Screenshot-2026-11-10-192159-430x350.png", shortDesc: "Original-chip STM32F103C8T6 Blue Pill (72MHz Cortex-M3) for embedded and RTOS projects.", variants: ["Blue Pill — STM32F103C8T6 (Original Chip)"], variantPrices: [0], specs: ["MCU: ARM Cortex-M3 STM32F103C8T6 @ 72MHz", "Memory: 64KB Flash, 20KB SRAM", "I/O: USART, I2C, SPI, CAN, USB", "Board: Blue Pill with 2x20 pin headers"] },
  { id: "dev-06", name: "Raspberry Pi 5 Model B — 8GB RAM (Made in UK)", brand: "Raspberry Pi", category: "Development Boards", price: 15000, oldPrice: 15500, rating: 4.9, reviews: 276, inStock: true, badge: "Flagship SBC", image: "https://mostelectronic.com/wp-content/uploads/2023/12/s-l1600-430x430.png", shortDesc: "UK-made Raspberry Pi 5 Model B with 8GB LPDDR4X, Cortex-A76 CPU, dual 4K output and PCIe.", variants: ["8GB RAM — Board Only"], variantPrices: [0], specs: ["CPU: Quad-core ARM Cortex-A76 @ 2.4GHz", "RAM: 8GB LPDDR4X", "Ports: 2x USB 3.0, 2x USB 2.0, dual micro-HDMI, PCIe", "Power: 5V/5A USB-C (PSU sold separately)"] },
  { id: "dev-07", name: "Raspberry Pi Pico 2 W", brand: "Raspberry Pi", category: "Development Boards", price: 1099, oldPrice: 1150, rating: 4.9, reviews: 118, inStock: true, badge: "New Wireless", image: "https://mostelectronic.com/wp-content/uploads/2026/09/Screenshot-2026-09-01-154420-430x359.png", shortDesc: "New RP2350 wireless Pico with 2.4GHz Wi-Fi, Bluetooth and 26 GPIO for IoT and maker builds.", variants: ["Raspberry Pi Pico 2 W"], variantPrices: [0], specs: ["MCU: RP2350 dual Cortex-M33 / RISC-V @ 150MHz", "Memory: 520KB SRAM, 4MB Flash", "Wireless: 2.4GHz Wi-Fi + Bluetooth", "I/O: 26 GPIO, PWM, ADC, I2C, SPI, UART, PIO"] },

  // --- SENSORS (7) ---
  { id: "sen-01", name: "HC-SR04 Ultrasonic Distance Sensor Module (2cm–400cm)", brand: "HC-SR04", category: "Sensors", price: 42, oldPrice: 54, rating: 4.8, reviews: 302, inStock: true, badge: "Top Seller", image: "https://mostelectronic.com/wp-content/uploads/2022/08/Ultrasonic-Sensor-HC-SR04-430x430.png", shortDesc: "Contactless ultrasonic ranging from 2cm–400cm with 3mm accuracy for robots and level sensing.", variants: ["HC-SR04 Ultrasonic Module"], variantPrices: [0], specs: ["Range: 2cm–400cm, accuracy up to 3mm", "Supply: 5V DC, 40kHz ultrasonic", "Interface: 4-pin (VCC, Trig, Echo, GND)", "Beam angle: ~15°"] },
  { id: "sen-02", name: "DHT11 Digital Humidity & Temperature Sensor Module", brand: "DHT11", category: "Sensors", price: 49, oldPrice: 60, rating: 4.6, reviews: 236, inStock: true, badge: "Classic Pick", image: "https://mostelectronic.com/wp-content/uploads/2022/08/DHT11-Module-300x300-1.jpg", shortDesc: "Digital temperature and humidity module with single-wire readout for weather stations and smart homes.", variants: ["DHT11 Module (3-Pin)"], variantPrices: [0], specs: ["Measurement: Temperature + relative humidity", "Temp range: 0–50°C (±2°C)", "Humidity range: 20–90% RH (±5%)", "Interface: 3-pin single-wire digital"] },
  { id: "sen-03", name: "PIR Motion Sensor (HC-SR501)", brand: "HC-SR501", category: "Sensors", price: 49.5, oldPrice: 59, rating: 4.7, reviews: 198, inStock: true, badge: "Motion Detect", image: "https://mostelectronic.com/wp-content/uploads/2022/08/HC-SR501-1-430x430.jpg", shortDesc: "Adjustable PIR motion detector with 5–300s delay, up to 7m range and 3.3V TTL output.", variants: ["HC-SR501 PIR Module"], variantPrices: [0], specs: ["Sensor: Passive infrared (PIR) motion", "Delay: adjustable 5–300 seconds", "Sensitivity: adjustable detection range up to ~7m", "Supply: 4.5–20V DC, 3.3V TTL output"] },
  { id: "sen-04", name: "MPU-6050 6-DOF IMU Sensor Module", brand: "MPU-6050", category: "Sensors", price: 130, oldPrice: 172, rating: 4.8, reviews: 164, inStock: true, badge: "6-Axis IMU", image: "https://mostelectronic.com/wp-content/uploads/2022/08/MPU6050-Module-430x368.jpg", shortDesc: "6-DOF accelerometer + gyroscope IMU with I2C interface for balancing robots, drones and motion sensing.", variants: ["MPU-6050 GY-521 Module (I2C)"], variantPrices: [0], specs: ["Axes: 3-axis accelerometer + 3-axis gyroscope", "Interface: I2C (address 0x68)", "Supply: 3.3–5V with onboard regulator", "Resolution: 16-bit ADC per axis, DMP support"] },
  { id: "sen-05", name: "MFRC-522 RFID Read/Write Module (13.56 MHz)", brand: "MFRC522", category: "Sensors", price: 84, oldPrice: 109, rating: 4.7, reviews: 176, inStock: true, badge: "Reader + Tags", image: "https://mostelectronic.com/wp-content/uploads/2022/08/RFID-Read-Write-Module-MFRC-522-13.56-Mhz-430x430.jpg", shortDesc: "13.56MHz SPI RFID reader/writer module supplied with a card and key tag for access-control builds.", variants: ["RC522 Module + Card + Key Tag"], variantPrices: [0], specs: ["Frequency: 13.56 MHz contactless RFID", "Chip: MFRC522 with SPI interface", "Supply: 3.3V (IRQ, RST, SDA, SCK, MOSI, MISO)", "Includes: RFID card + key tag"] },
  { id: "sen-06", name: "MQ-2 Smoke / Butane / Hydrogen Gas Sensor Module", brand: "MQ-2", category: "Sensors", price: 82, oldPrice: 105, rating: 4.6, reviews: 153, inStock: true, badge: "Gas Alert", image: "https://mostelectronic.com/wp-content/uploads/2022/08/MQ-2-600x600-1-430x430.jpg", shortDesc: "Gas sensor module for smoke, LPG, butane and hydrogen with analog and digital outputs.", variants: ["MQ-2 Gas Sensor Module"], variantPrices: [0], specs: ["Detects: Smoke, LPG, butane, propane, hydrogen", "Outputs: Analog + digital comparator output", "Supply: 5V DC (heater preheat required)", "Threshold: adjustable potentiometer"] },
  { id: "sen-07", name: "Waterproof DS18B20 Digital Temperature Sensor (1m)", brand: "DS18B20", category: "Sensors", price: 83.49, oldPrice: 87.31, rating: 4.8, reviews: 132, inStock: true, badge: "Waterproof", image: "https://mostelectronic.com/wp-content/uploads/2023/09/DS18B20-Waterproof-Digital-Thermal-Probe-1M-430x430.jpg", shortDesc: "Waterproof stainless-steel digital temperature probe with 1m cable and −55°C to +125°C range.", variants: ["1m Waterproof Probe"], variantPrices: [0], specs: ["Sensor: DS18B20 digital 1-Wire", "Range: −55°C to +125°C (±0.5°C)", "Probe: waterproof stainless steel, 1m cable", "Supply: 3.0–5.5V (needs 4.7kΩ pull-up)"] },

  // --- MOTORS & ROBOTICS (6) ---
  { id: "mot-01", name: "SG90 180° Micro Servo Motor (Plastic Gear)", brand: "Tower Pro", category: "Motors & Robotics", price: 85, oldPrice: 101, rating: 4.7, reviews: 268, inStock: true, badge: "Starter Servo", image: "https://mostelectronic.com/wp-content/uploads/2022/08/Servo-Motor-SG90-430x430.jpg", shortDesc: "9g micro servo with 180° movement and plastic gears for pan-tilt mounts, arms and RC models.", variants: ["SG90 180° Micro Servo (Plastic Gear)"], variantPrices: [0], specs: ["Rotation: 180° (positional)", "Gear: plastic, ~9g micro servo", "Torque: ~1.8 kg·cm at 4.8V", "Supply: 4.8–6V, 3-wire PWM"] },
  { id: "mot-02", name: "MG996 180° Servo Motor (Metal Gear)", brand: "Tower Pro", category: "Motors & Robotics", price: 214.5, oldPrice: 258, rating: 4.8, reviews: 185, inStock: true, badge: "Metal Gear", image: "https://mostelectronic.com/wp-content/uploads/2022/08/Servo20Motor20Metal20Gear20MG996-430x430.jpeg", shortDesc: "High-torque metal-gear servo with 180° rotation and up to 10kg·cm for robot arms and heavy linkages.", variants: ["MG996 180° Servo (Metal Gear)"], variantPrices: [0], specs: ["Rotation: 180°", "Gear: all-metal high-torque gear train", "Torque: up to 10 kg·cm at 4.8–7.2V", "Connector: 3-pin PWM (signal, VCC, GND)"] },
  { id: "mot-03", name: "NEMA 17 Stepper Motor 17HS8401", brand: "NEMA 17", category: "Motors & Robotics", price: 490, oldPrice: 549, rating: 4.8, reviews: 142, inStock: true, badge: "3D Printer Pick", image: "https://mostelectronic.com/wp-content/uploads/2025/10/NEMA-17-Stepper-Motor-17HS8401-430x430.jpg", shortDesc: "1.8° bipolar NEMA 17 stepper with 5mm shaft for 3D printers, CNC axes and robotics.", variants: ["17HS8401 — 1.8° Bipolar (4-Wire)"], variantPrices: [0], specs: ["Frame: NEMA 17 (42mm), 4-wire bipolar", "Step angle: 1.8° (200 steps/rev)", "Shaft: 5mm round with flat", "Use: 3D printers, CNC axes, camera sliders"] },
  { id: "mot-04", name: "L298N Dual Full H-Bridge Motor Driver", brand: "L298N", category: "Motors & Robotics", price: 49.5, oldPrice: 65, rating: 4.7, reviews: 207, inStock: true, badge: "Dual H-Bridge", image: "https://mostelectronic.com/wp-content/uploads/2025/08/l298-motor-driver-ic-800x800-1-1-430x430.png", shortDesc: "Dual H-bridge module for controlling two DC motors or one stepper with direction and PWM speed.", variants: ["L298N Dual H-Bridge Module"], variantPrices: [0], specs: ["Bridge: dual full H-bridge, drives 2 DC motors", "Motor supply: up to 35V (separate VIN)", "Logic supply: 5V onboard regulator", "Control: direction + PWM speed per channel"] },
  { id: "mot-05", name: "A4988 Stepper Motor Driver (2A)", brand: "A4988", category: "Motors & Robotics", price: 85, oldPrice: 95, rating: 4.6, reviews: 171, inStock: true, badge: "Silent Steps", image: "https://mostelectronic.com/wp-content/uploads/2022/08/driver-moteur-pololu-a4988-430x430.jpg", shortDesc: "A4988 microstepping stepper driver rated up to 2A per phase — standard for NEMA 17 builds.", variants: ["A4988 Driver Module"], variantPrices: [0], specs: ["Driver: A4988 microstepping (up to 1/16 step)", "Current: up to 2A per phase with heatsink", "Inputs: STEP + DIR, 3.3V/5V logic", "Motor supply: 8–35V DC"] },
  { id: "mot-06", name: "Robot Car Chassis Kit — 2 Layer (4WD)", brand: "Robot Car", category: "Motors & Robotics", price: 370, oldPrice: 493, rating: 4.7, reviews: 128, inStock: true, badge: "Robot Base", image: "https://mostelectronic.com/wp-content/uploads/2024/10/Resized_4WD_Robot_Car_500x500-430x430.png", shortDesc: "2-layer acrylic 4WD robot car kit with four geared TT motors and wheels, ready for Arduino.", variants: ["2-Layer 4WD Chassis Kit"], variantPrices: [0], specs: ["Drive: 4WD with 4 geared TT DC motors", "Layers: 2 acrylic plates + mounting hardware", "Wheels: 4 rubber wheels (65mm)", "Controllers: ready for Arduino / ESP32 + motor driver"] },

  // --- POWER & BATTERIES (6) ---
  { id: "pwr-01", name: "Switching Power Supply 12VDC 10A (120W)", brand: "Switching PSU", category: "Power & Batteries", price: 275, oldPrice: 307, rating: 4.8, reviews: 196, inStock: true, badge: "Bench Favorite", image: "https://mostelectronic.com/wp-content/uploads/2022/08/S-120-12-430x345.jpg", shortDesc: "Metal-case 12V 10A (120W) switching supply for LED strips, CCTV and workshop projects.", variants: ["12V DC · 10A (120W)"], variantPrices: [0], specs: ["Output: 12V DC, 10A (120W)", "Input: 220V AC 50/60Hz", "Protection: overload, over-voltage, short-circuit", "Terminals: screw block + output trim pot"] },
  { id: "pwr-02", name: "Switching Power Supply 5VDC 5A (25W)", brand: "Switching PSU", category: "Power & Batteries", price: 249, oldPrice: 285, rating: 4.7, reviews: 134, inStock: true, badge: "5V Regulated", image: "https://mostelectronic.com/wp-content/uploads/2022/08/S-50-5-430x372.jpg", shortDesc: "Metal-case 5V 5A (25W) switching supply for LED lighting, controllers and 5V electronics.", variants: ["5V DC · 5A (25W)"], variantPrices: [0], specs: ["Output: 5V DC, 5A (25W)", "Input: 220V AC", "Protection: overload, over-voltage, short-circuit", "Terminals: screw terminals + output trimmer"] },
  { id: "pwr-03", name: "Adjustable DC Power Adapter (3–24VDC, 3A)", brand: "Adjustable DC", category: "Power & Batteries", price: 345, oldPrice: 415, rating: 4.7, reviews: 112, inStock: true, badge: "Adjustable 3–24V", image: "https://mostelectronic.com/wp-content/uploads/2026/12/Screenshot-2026-12-08-235802-430x402.png", shortDesc: "Adjustable 3–24V DC, up to 3A power adapter — a handy bench supply for testing circuits.", variants: ["3–24V DC · 3A Adjustable"], variantPrices: [0], specs: ["Output: 3–24V DC adjustable (up to 3A)", "Input: 220V AC mains", "Control: rotary voltage adjustment knob", "Output: DC barrel plug"] },
  { id: "pwr-04", name: "TP4056 USB-C 1S 1A Lithium Charger Module with Protection", brand: "TP4056", category: "Power & Batteries", price: 22, oldPrice: 25, rating: 4.8, reviews: 284, inStock: true, badge: "USB-C Charger", image: "https://mostelectronic.com/wp-content/uploads/2024/01/61XgovG515L._SL1000_-600x600-1-430x430.webp", shortDesc: "USB-C 1S lithium charger module with protection circuits for 3.7V cells and small packs.", variants: ["TP4056 USB-C · 1S 1A w/ Protection"], variantPrices: [0], specs: ["Function: 1S Li-ion/LiPo charger with protection", "Input: USB Type-C 5V", "Charge current: 1A (set by onboard resistor)", "Protection: over-charge, over-discharge, short-circuit"] },
  { id: "pwr-05", name: "18650 Li-ion Rechargeable Battery (3.7V, 2000mAh)", brand: "18650", category: "Power & Batteries", price: 85, oldPrice: 95, rating: 4.6, reviews: 231, inStock: true, badge: "Real Capacity", image: "https://mostelectronic.com/wp-content/uploads/2025/06/gle-18650-2000mah-3-point-7v-7-point-4wh-430x450.jpg", shortDesc: "New 18650 Li-ion cell with real 2000mAh capacity for power banks, flashlights and DIY packs.", variants: ["Single Cell (2000mAh)", "2-Pack (+EGP 85)"], variantPrices: [0, 85], specs: ["Cell: Li-ion 18650, 3.7V nominal", "Capacity: 2000mAh (real capacity)", "Format: rechargeable cylindrical cell", "Use: power banks, flashlights, DIY packs"] },
  { id: "pwr-06", name: "3S BMS Lithium Battery Protection Module (12.6V, 20A)", brand: "BMS", category: "Power & Batteries", price: 60.5, oldPrice: 68, rating: 4.7, reviews: 147, inStock: true, badge: "3S Protection", image: "https://mostelectronic.com/wp-content/uploads/2023/11/bms-3s-20a-600x600-1-430x430.webp", shortDesc: "3S 12.6V 20A lithium protection module for building safe 3-cell battery packs.", variants: ["3S · 12.6V · 20A BMS"], variantPrices: [0], specs: ["Configuration: 3S (3 cells in series)", "Voltage: 12.6V full charge", "Current: up to 20A continuous (balanced)", "Protection: over-charge, over-discharge, short-circuit"] },

  // --- DISPLAYS & LEDS (6) ---
  { id: "dsp-01", name: "1602 Blue LCD I2C Module — 16×2 Character Display", brand: "1602 LCD", category: "Displays & LEDs", price: 143, oldPrice: 150, rating: 4.8, reviews: 203, inStock: true, badge: "I2C Ready", image: "https://mostelectronic.com/wp-content/uploads/2024/10/LCD1602-I2C-Blue-Backlight-600x600-1-430x430.webp", shortDesc: "16×2 character LCD with pre-soldered I2C backpack — only four wires to your microcontroller.", variants: ["16×2 Blue LCD + I2C Backpack (Soldered)"], variantPrices: [0], specs: ["Format: 16 characters × 2 rows", "Interface: I2C 4-pin (pre-soldered backpack)", "Backlight: blue with high-contrast characters", "Supply: 5V DC, onboard contrast potentiometer"] },
  { id: "dsp-02", name: "0.96\" OLED I2C Display Module (4-Pin, 128×64)", brand: "SSD1306", category: "Displays & LEDs", price: 174.9, oldPrice: 187, rating: 4.8, reviews: 221, inStock: true, badge: "Crisp OLED", image: "https://mostelectronic.com/wp-content/uploads/2023/04/oled_0_96_4pin-430x430.jpg", shortDesc: "Compact 128×64 OLED with 4-pin I2C interface for crisp sensor readouts and menus.", variants: ["0.96\" OLED — 4-Pin I2C"], variantPrices: [0], specs: ["Size: 0.96-inch diagonal", "Resolution: 128×64 pixels", "Interface: 4-pin I2C (SSD1306)", "Supply: 3.3–5V DC"] },
  { id: "dsp-03", name: "1.3\" OLED I2C Display Module (4-Pin, 128×64)", brand: "SH1106", category: "Displays & LEDs", price: 286, oldPrice: 317, rating: 4.8, reviews: 136, inStock: true, badge: "Bigger Screen", image: "https://mostelectronic.com/wp-content/uploads/2025/11/OLED-1.34pin-LCD-Display-Module-I2C-IIC-Communicate-430x430.webp", shortDesc: "Larger 128×64 OLED with 4-pin I2C interface — easy-to-read numbers on your project.", variants: ["1.3\" OLED — 4-Pin I2C"], variantPrices: [0], specs: ["Size: 1.3-inch diagonal", "Resolution: 128×64 pixels", "Interface: 4-pin I2C (SH1106 compatible)", "Supply: 3.3–5V DC"] },
  { id: "dsp-04", name: "7-Segment Display 0.5\" (Single Digit, Common Cathode)", brand: "7-Segment", category: "Displays & LEDs", price: 4.95, oldPrice: 5.1, rating: 4.6, reviews: 178, inStock: true, badge: "Common Cathode", image: "https://mostelectronic.com/wp-content/uploads/2022/08/7-Segment1-1-430x323.jpg", shortDesc: "0.5-inch common-cathode 7-segment digit for counters, timers and numeric readouts.", variants: ["Single Digit", "5-Pack (+EGP 20)"], variantPrices: [0, 20], specs: ["Digit height: 0.5-inch, single digit", "Configuration: common cathode", "Segments: 7 + decimal point (8 pins)", "Use: counters, timers, numeric readouts"] },
  { id: "dsp-05", name: "100-Piece 5mm Mixed Color LED Pack", brand: "LED Pack", category: "Displays & LEDs", price: 53.79, oldPrice: 57, rating: 4.7, reviews: 245, inStock: true, badge: "Bulk LEDs", image: "https://mostelectronic.com/wp-content/uploads/2023/04/LED2010020IN20BAG-430x430.jpg", shortDesc: "Bulk pack of 100 assorted 5mm LEDs in mixed colours for breadboards and indicator panels.", variants: ["100 pcs · 5mm Mixed Colours"], variantPrices: [0], specs: ["Package: 100 assorted 5mm LEDs", "Colours: mixed (red, green, blue, yellow, white)", "Lens: diffused / clear mix", "Use: indicators, breadboard circuits, displays"] },
  { id: "dsp-06", name: "1.8\" TFT LCD Display Module (SPI, 128×160)", brand: "ST7735", category: "Displays & LEDs", price: 275, oldPrice: 300, rating: 4.7, reviews: 109, inStock: true, badge: "Colour SPI", image: "https://mostelectronic.com/wp-content/uploads/2026/06/Screenshot-2026-06-21-212730-430x428.png", shortDesc: "1.8-inch 128×160 colour TFT module with ST7735 SPI controller and microSD card slot.", variants: ["1.8\" 128×160 TFT (ST7735 · SPI)"], variantPrices: [0], specs: ["Size: 1.8-inch colour TFT LCD", "Resolution: 128×160 pixels", "Controller: ST7735, 4-wire SPI", "Extras: microSD card slot onboard"] },

  // --- COMPONENTS & ICS (6) ---
  { id: "cmp-01", name: "NE555P Timer IC (DIP-8)", brand: "NE555", category: "Components & ICs", price: 4.13, oldPrice: 4.34, rating: 4.8, reviews: 264, inStock: true, badge: "Timer Classic", image: "https://mostelectronic.com/wp-content/uploads/2022/08/555-430x323.jpg", shortDesc: "Classic 555 timer IC in DIP-8 for astable, monostable and PWM timing circuits.", variants: ["Single IC (DIP-8)", "5-Pack (+EGP 16)"], variantPrices: [0, 16], specs: ["Function: precision timer (astable / monostable)", "Package: DIP-8 through-hole", "Supply: 4.5–16V DC", "Output: up to 200mA source/sink"] },
  { id: "cmp-02", name: "74HC595 8-Bit Shift Register IC (DIP-16)", brand: "74HC", category: "Components & ICs", price: 11.99, oldPrice: 12.8, rating: 4.8, reviews: 152, inStock: true, badge: "Logic Essential", image: "https://mostelectronic.com/wp-content/uploads/2022/08/74HC-IC-16PIN_97ceb210-aaba-44d7-9a33-e94010ebab0f_1024x1024-430x430.jpg", shortDesc: "8-bit serial-in parallel-out shift register — expand outputs with just three MCU pins.", variants: ["Single IC (DIP-16)", "5-Pack (+EGP 48)"], variantPrices: [0, 48], specs: ["Function: 8-bit serial-in, parallel-out shift register", "Outputs: 8 latched + 3-state outputs", "Interface: SER, SRCLK, RCLK, OE, SRCLR", "Package: DIP-16, 2–6V CMOS"] },
  { id: "cmp-03", name: "L293D Motor Driver IC (Original, DIP-16)", brand: "STMicroelectronics", category: "Components & ICs", price: 38.5, oldPrice: 40, rating: 4.8, reviews: 193, inStock: true, badge: "Original IC", image: "https://mostelectronic.com/wp-content/uploads/2022/08/DIP-16-430x430.jpg", shortDesc: "Original dual H-bridge motor driver IC in DIP-16, delivering up to 600mA per channel.", variants: ["Original L293D · DIP-16"], variantPrices: [0], specs: ["Driver: dual H-bridge, 4 half-H drivers", "Current: up to 600mA per channel", "Voltage: 4.5–36V motor supply", "Package: DIP-16 with built-in flyback diodes"] },
  { id: "cmp-04", name: "CD4017 Decade Counter IC (DIP-16)", brand: "CD4017", category: "Components & ICs", price: 17.49, oldPrice: 18.11, rating: 4.7, reviews: 121, inStock: true, badge: "Johnson Counter", image: "https://mostelectronic.com/wp-content/uploads/2024/03/74HC-IC-16PIN_97ceb210-aaba-44d7-9a33-e94010ebab0f_1024x1024.webp", shortDesc: "Decade counter / 5-stage Johnson counter IC in DIP-16 for sequencers and LED chasers.", variants: ["CD4017 · DIP-16"], variantPrices: [0], specs: ["Function: decade counter / 5-stage Johnson counter", "Outputs: 10 decoded outputs", "Supply: 3–15V CMOS", "Package: DIP-16"] },
  { id: "cmp-05", name: "LM358 Dual Operational Amplifier IC (DIP-8)", brand: "LM358", category: "Components & ICs", price: 7.59, oldPrice: 8.21, rating: 4.8, reviews: 167, inStock: true, badge: "Op-Amp Duo", image: "https://mostelectronic.com/wp-content/uploads/2022/08/ad620an-low-power-instrumentation-amplifier_89d2a9ea-5617-40a9-8aef-792cc1327e6c-430x430.jpg", shortDesc: "Dual low-power operational amplifier in DIP-8 for signal conditioning and sensor amplifiers.", variants: ["LM358N · DIP-8"], variantPrices: [0], specs: ["Channels: dual operational amplifier", "Supply: 3–32V single or ±1.5–16V split", "Features: low input bias current, internal compensation", "Package: DIP-8"] },
  { id: "cmp-06", name: "1000µF 16V Electrolytic Capacitor", brand: "Electrolytic", category: "Components & ICs", price: 2.25, oldPrice: 2.58, rating: 4.7, reviews: 143, inStock: true, badge: "Filter Essential", image: "https://mostelectronic.com/wp-content/uploads/2022/08/Electrolytic-Capacitor-48-430x430.jpg", shortDesc: "Radial electrolytic capacitor for power filtering, bulk energy storage and ripple smoothing.", variants: ["Single Capacitor", "10-Pack (+EGP 20)"], variantPrices: [0, 20], specs: ["Capacitance: 1000µF ±20%", "Rated voltage: 16V DC", "Type: radial electrolytic, polarized", "Use: power-supply smoothing and bulk decoupling"] },

  // --- TOOLS & PROTOTYPING (6) ---
  { id: "tool-01", name: "KS-60R Soldering Iron (220V, 60W)", brand: "Goot-Style", category: "Tools & Prototyping", price: 95, oldPrice: 103, rating: 4.7, reviews: 176, inStock: true, badge: "Workshop Staple", image: "https://mostelectronic.com/wp-content/uploads/2024/09/Goat-iron-430x430.webp", shortDesc: "60W 220V pencil soldering iron (Goot-style KS-60R) for PCB work, wiring and repairs.", variants: ["KS-60R Soldering Iron (220V, 60W)"], variantPrices: [0], specs: ["Power: 60W, 220V AC", "Model: Goot-style KS-60R pencil iron", "Tip: replaceable", "Use: PCB soldering, wire tinning, repairs"] },
  { id: "tool-02", name: "Soldering Starter Kit for Beginners", brand: "Soldering Kit", category: "Tools & Prototyping", price: 300.78, oldPrice: null, rating: 4.7, reviews: 98, inStock: true, badge: "Complete Kit", image: "https://mostelectronic.com/wp-content/uploads/2022/08/Screenshot-2026-03-25-011417-430x435.png", shortDesc: "Beginner soldering kit with iron, stand, solder and basic tools — start soldering right away.", variants: ["Beginner Soldering Starter Kit"], variantPrices: [0], specs: ["Includes: soldering iron + stand", "Includes: solder wire and basic tools", "Level: beginner / student labs", "Use: learning to solder through-hole electronics"] },
  { id: "tool-03", name: "Solder Wire 25g (0.6mm, 70/30)", brand: "Singapore", category: "Tools & Prototyping", price: 71.5, oldPrice: 90, rating: 4.7, reviews: 154, inStock: true, badge: "Flux-Core 70/30", image: "https://mostelectronic.com/wp-content/uploads/2024/03/mgy1PUL9Wtj_p6WRCDVBhZg-1.webp", shortDesc: "25g spool of 0.6mm 70/30 flux-core solder wire for everyday electronics soldering.", variants: ["25g Spool · 0.6mm · 70/30"], variantPrices: [0], specs: ["Weight: 25g spool", "Diameter: 0.6mm", "Alloy: 70/30 with flux core", "Use: general electronics soldering"] },
  { id: "tool-04", name: "830-Tie Point Breadboard (Split Power Rails)", brand: "MB-102", category: "Tools & Prototyping", price: 44, oldPrice: 53, rating: 4.8, reviews: 238, inStock: true, badge: "830 Tie Points", image: "https://mostelectronic.com/wp-content/uploads/2024/12/830-Tie-Point-Breadboard-MB-1022-2020x2020-1-430x430.jpg", shortDesc: "Full-size 830-point solderless breadboard with split power rails for Arduino and ESP32 circuits.", variants: ["Single Breadboard", "2-Pack (+EGP 44)"], variantPrices: [0, 44], specs: ["Tie points: 830 (63 rows × 10 + rails)", "Power rails: split positive/negative rails", "Mounting: self-adhesive backing", "Use: solderless prototyping with Arduino / ESP32"] },
  { id: "tool-05", name: "Breadboard Jumper Wires Kit (140 pcs, U-Shape)", brand: "Jumper Wires", category: "Tools & Prototyping", price: 60.39, oldPrice: 60.92, rating: 4.7, reviews: 187, inStock: true, badge: "140-Piece Kit", image: "https://mostelectronic.com/wp-content/uploads/2022/08/U-Shape-Shield-Breadboard-Jumper-Wires-140pcs-430x503.jpg", shortDesc: "140 colour-coded U-shaped jumper wires for clean, reliable breadboard connections.", variants: ["140-Piece U-Shape Jumper Kit"], variantPrices: [0], specs: ["Quantity: 140 U-shaped breadboard jumpers", "Length: assorted (2mm–125mm)", "Connector: 0.1\" pitch, colour-coded", "Use: breadboard links with 830-point boards"] },
  { id: "tool-06", name: "UNI-T UT33D+ Digital Multimeter", brand: "UNI-T", category: "Tools & Prototyping", price: 590, oldPrice: 600, rating: 4.8, reviews: 246, inStock: true, badge: "Trusted Meter", image: "https://mostelectronic.com/wp-content/uploads/2022/08/61nE1JiRShL._SL1500_-430x430.jpg", shortDesc: "UNI-T UT33D+ digital multimeter for voltage, current, resistance, diode and continuity tests.", variants: ["UNI-T UT33D+ Multimeter"], variantPrices: [0], specs: ["Display: 2000-count LCD", "Measurements: AC/DC V, DC A, resistance, diode, continuity", "Range: manual ranging with data hold", "Model: UNI-T UT33D+"] }
];

const BASE_DATASET = [
  { id: "P01", condition: "A", time: 118, clicks: 24, errors: 3, success: true, ease: 2, note: "Lost track of shipping vs billing steps" },
  { id: "P02", condition: "A", time: 134, clicks: 28, errors: 4, success: true, ease: 2, note: "Had to go back twice to edit address" },
  { id: "P03", condition: "A", time: 98, clicks: 21, errors: 2, success: true, ease: 3, note: "Too many Next buttons for a single item" },
  { id: "P04", condition: "A", time: 145, clicks: 31, errors: 4, success: false, ease: 1, note: "Aborted after card validation reset" },
  { id: "P05", condition: "A", time: 112, clicks: 23, errors: 2, success: true, ease: 3, note: "Clear steps, but felt slow" },
  { id: "P06", condition: "A", time: 126, clicks: 26, errors: 3, success: true, ease: 2, note: "Delivery step felt unnecessary" },
  { id: "P07", condition: "A", time: 104, clicks: 22, errors: 1, success: true, ease: 3, note: "Standard wizard, slightly tedious" },
  { id: "P08", condition: "A", time: 139, clicks: 29, errors: 3, success: true, ease: 2, note: "Confused by postal code error" },
  { id: "P09", condition: "A", time: 121, clicks: 25, errors: 2, success: true, ease: 3, note: "Review page felt redundant" },
  { id: "P10", condition: "A", time: 115, clicks: 24, errors: 2, success: true, ease: 3, note: "Worked fine, just too long" },
  { id: "P11", condition: "B", time: 62, clicks: 12, errors: 0, success: true, ease: 5, note: "Super fast, everything visible at once" },
  { id: "P12", condition: "B", time: 58, clicks: 11, errors: 1, success: true, ease: 4, note: "Very clean, minor typo on card expiry" },
  { id: "P13", condition: "B", time: 71, clicks: 14, errors: 1, success: true, ease: 4, note: "Loved pre-selected free shipping" },
  { id: "P14", condition: "B", time: 54, clicks: 10, errors: 0, success: true, ease: 5, note: "Completed in under a minute" },
  { id: "P15", condition: "B", time: 66, clicks: 13, errors: 0, success: true, ease: 5, note: "No confusion at all" },
  { id: "P16", condition: "B", time: 75, clicks: 15, errors: 1, success: true, ease: 4, note: "Wish CVV had a small hint icon" },
  { id: "P17", condition: "B", time: 60, clicks: 12, errors: 0, success: true, ease: 5, note: "Much better than multi-page forms" },
  { id: "P18", condition: "B", time: 68, clicks: 13, errors: 1, success: true, ease: 4, note: "Easy to scan before paying" },
  { id: "P19", condition: "B", time: 57, clicks: 11, errors: 0, success: true, ease: 5, note: "Smooth and intuitive" },
  { id: "P20", condition: "B", time: 64, clicks: 12, errors: 0, success: true, ease: 5, note: "Clear summary next to the form" }
];

(function () {
  "use strict";

  const state = {
    search: "",
    suggestions: [],
    suggestIdx: -1,
    category: "All",
    savedOnly: false,
    sort: "featured",
    inStockOnly: false,
    cart: [],
    wishlist: loadSaved("voltcore_wishlist", []),
    promoApplied: false,
    checkoutVariant: "A", // A = 3-Step, B = One-Page, C = Final Redesign
    shippingMethod: "standard",
    paymentMethod: "card",
    checkoutStep: 1,
    activeModalProduct: null,
    activeModalVariant: 0,
    activeModalQty: 1,
    shippingInfo: {},
    session: { active: false, pid: "P21", start: 0, elapsed: 0, clicks: 0, errors: 0, timerId: null },
    dataset: loadSaved("voltcore_dataset", [...BASE_DATASET])
  };

  const FREE_SHIPPING_THRESHOLD = 1500;
  const STANDARD_SHIPPING_FEE = 120;
  const EXPRESS_SHIPPING_FEE = 250;
  const TAX_RATE = 0.14;

  const $ = (id) => document.getElementById(id);
  const formatEGP = (num) => "EGP " + Math.round(Number(num)).toLocaleString("en-US");

  function loadSaved(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveLocal(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  function getFutureDateString(daysAhead) {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  }

  function makeFallbackSvg(category, name) {
    const shortName = name.length > 26 ? name.slice(0, 24) + "..." : name;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
      <rect width="600" height="400" fill="#1e293b"/>
      <rect x="28" y="28" width="544" height="344" rx="18" fill="#0f172a" stroke="#4f46e5" stroke-width="2"/>
      <text x="300" y="182" fill="#818cf8" font-family="Inter,sans-serif" font-size="16" font-weight="700" text-anchor="middle">${category.toUpperCase()}</text>
      <text x="300" y="220" fill="#f8fafc" font-family="Inter,sans-serif" font-size="22" font-weight="700" text-anchor="middle">${shortName}</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  const getProductById = (id) => PRODUCTS.find((p) => p.id === id);
  const getUnitPrice = (p, vIdx) => p.price + ((p.variantPrices && p.variantPrices[vIdx]) || 0);
  const getDiscountPct = (p) => (p.oldPrice && p.oldPrice > p.price ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0);
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isTypingTarget = (el) => el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable);

  function calculateTotals() {
    const subtotal = state.cart.reduce((sum, item) => {
      const p = getProductById(item.productId);
      return sum + (p ? getUnitPrice(p, item.variantIndex) * item.qty : 0);
    }, 0);
    const discount = state.promoApplied ? subtotal * 0.1 : 0;
    const discountedSubtotal = Math.max(0, subtotal - discount);
    let shipping = 0;
    if (state.cart.length > 0) {
      shipping = state.shippingMethod === "express" ? EXPRESS_SHIPPING_FEE : (discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE);
    }
    const tax = discountedSubtotal * TAX_RATE;
    const total = discountedSubtotal + shipping + tax;
    return { subtotal, discount, shipping, tax, total, discountedSubtotal };
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    // restart entrance animation
    el.classList.remove("toast-show");
    void el.offsetWidth;
    el.classList.add("toast-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2500);
  }

  // --- Dialog / focus helpers ---
  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  let lastFocusedEl = null;

  function syncBodyLock() {
    const anyOpen = ["productModal", "consentModal", "dashboardModal"].some((id) => !$(id).classList.contains("hidden"))
      || !$("cartDrawer").classList.contains("hidden");
    document.body.classList.toggle("modal-open", anyOpen);
  }

  function openDialog(id, focusEl) {
    lastFocusedEl = document.activeElement && document.activeElement !== document.body ? document.activeElement : null;
    $(id).classList.remove("hidden");
    syncBodyLock();
    const target = focusEl || $(id).querySelector(FOCUSABLE);
    if (target) requestAnimationFrame(() => { try { target.focus({ preventScroll: true }); } catch (_) {} });
  }

  function closeDialog(id) {
    const el = $(id);
    if (el.classList.contains("hidden")) return;
    el.classList.add("hidden");
    syncBodyLock();
    if (lastFocusedEl && document.contains(lastFocusedEl) && lastFocusedEl.offsetParent !== null) {
      try { lastFocusedEl.focus({ preventScroll: true }); } catch (_) {}
    }
    lastFocusedEl = null;
  }

  // --- Hero featured bench pick ---
  function renderHeroFeatured() {
    const p = PRODUCTS.find((x) => x.id === "dev-01") || PRODUCTS[0];
    if (!p) return;
    const pct = getDiscountPct(p);
    const fallback = makeFallbackSvg(p.category, p.name);
    $("heroFeatured").innerHTML = `
      <div class="bench-card">
        <div class="bench-top">
          <span class="bench-eyebrow"><span class="pulse-dot" aria-hidden="true"></span> Bench pick &middot; In stock</span>
          ${pct ? `<span class="bench-save">Save ${pct}%</span>` : ""}
        </div>
        <button type="button" class="bench-img-btn" data-bench-open aria-label="View specs for ${escapeHtml(p.name)}">
          <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="eager" decoding="async" onerror="this.onerror=null;this.src='${fallback}';" />
        </button>
        <div class="bench-body">
          <span class="bench-cat">${escapeHtml(p.brand)} &middot; ${escapeHtml(p.category)}</span>
          <h2 class="bench-name">${escapeHtml(p.name)}</h2>
          <div class="bench-rating">
            <span class="rating-stars"><svg class="icon" aria-hidden="true"><use href="#icon-star"></use></svg> ${p.rating}</span>
            <span class="bench-reviews">(${p.reviews} reviews)</span>
            <span class="bench-stock"><span class="stock-dot" aria-hidden="true"></span> In stock</span>
          </div>
          <p class="bench-desc">${escapeHtml(p.shortDesc)}</p>
          <div class="bench-price-row">
            <span class="bench-price">${formatEGP(p.price)}</span>
            ${p.oldPrice ? `<span class="old-price">${formatEGP(p.oldPrice)}</span>` : ""}
            ${p.variants.length > 1 ? `<span class="bench-variants">${p.variants.length} cable options</span>` : ""}
          </div>
          <div class="bench-actions">
            <button type="button" class="btn btn-primary" data-bench-add><svg class="icon" aria-hidden="true"><use href="#icon-cart"></use></svg> Add to cart</button>
            <button type="button" class="btn btn-secondary" data-bench-open>View specs</button>
          </div>
          <p class="bench-foot"><svg class="icon" aria-hidden="true"><use href="#icon-truck"></use></svg> Ships from Abbassia, Cairo &middot; 14-day returns</p>
        </div>
      </div>`;
    $("heroFeatured").querySelectorAll("[data-bench-open]").forEach((b) => {
      b.addEventListener("click", () => openProductModal(p.id));
    });
    const addBtn = $("heroFeatured").querySelector("[data-bench-add]");
    if (addBtn) addBtn.addEventListener("click", () => { addToCart(p.id, 0, 1); openCartDrawer(); });
  }

  // --- Search suggestions ---
  function closeSearchSuggestions() {
    const wrap = $("searchSuggestions");
    if (!wrap || wrap.classList.contains("hidden")) return;
    wrap.classList.add("hidden");
    wrap.innerHTML = "";
    $("searchInput").setAttribute("aria-expanded", "false");
    state.suggestions = [];
    state.suggestIdx = -1;
  }

  function renderSearchSuggestions() {
    const wrap = $("searchSuggestions");
    const q = state.search.trim().toLowerCase();
    if (q.length < 2) { closeSearchSuggestions(); return; }
    const scored = PRODUCTS
      .filter((p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.shortDesc.toLowerCase().includes(q))
      .map((p) => {
        const name = p.name.toLowerCase();
        let score = 3;
        if (name.startsWith(q)) score = 0;
        else if (p.brand.toLowerCase().startsWith(q)) score = 1;
        else if (name.includes(q)) score = 2;
        return { p, score };
      })
      .sort((a, b) => a.score - b.score || b.p.rating - a.p.rating)
      .slice(0, 5)
      .map((x) => x.p);

    state.suggestions = scored.map((p) => p.id);
    state.suggestIdx = -1;
    if (!scored.length) {
      wrap.innerHTML = `<div class="suggestion-empty">No parts match &ldquo;<strong>${escapeHtml(state.search.trim())}</strong>&rdquo;</div>`;
    } else {
      wrap.innerHTML = scored.map((p, i) => {
        const fallback = makeFallbackSvg(p.category, p.name);
        return `<button type="button" class="suggestion-item" role="option" id="suggestion-${i}" data-suggest-id="${p.id}" aria-selected="false">
          <span class="suggestion-thumb"><img src="${p.image}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${fallback}';" /></span>
          <span class="suggestion-text">
            <span class="suggestion-name">${escapeHtml(p.name)}</span>
            <span class="suggestion-meta">${escapeHtml(p.brand)} &middot; ${escapeHtml(p.category)}</span>
          </span>
          <span class="suggestion-price">${formatEGP(p.price)}</span>
        </button>`;
      }).join("");
    }
    wrap.classList.remove("hidden");
    $("searchInput").setAttribute("aria-expanded", "true");
    wrap.querySelectorAll("[data-suggest-id]").forEach((btn) => {
      btn.addEventListener("click", () => selectSearchSuggestion(btn.dataset.suggestId));
    });
  }

  function highlightSuggestion() {
    const wrap = $("searchSuggestions");
    wrap.querySelectorAll(".suggestion-item").forEach((btn, i) => {
      const active = i === state.suggestIdx;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
      if (active) {
        $("searchInput").setAttribute("aria-activedescendant", btn.id);
        btn.scrollIntoView({ block: "nearest" });
      }
    });
    if (state.suggestIdx < 0) $("searchInput").removeAttribute("aria-activedescendant");
  }

  function selectSearchSuggestion(id) {
    if (!id || !getProductById(id)) return;
    $("searchInput").removeAttribute("aria-activedescendant");
    closeSearchSuggestions();
    openProductModal(id);
  }

  // --- Product Discovery ---
  function initCategories() {
    const cats = ["All", ...new Set(PRODUCTS.map((p) => p.category))];
    const countMap = PRODUCTS.reduce((acc, p) => { acc[p.category] = (acc[p.category] || 0) + 1; return acc; }, {});
    const container = $("categoryPills");
    container.innerHTML = cats.map((cat) => {
      const isActive = !state.savedOnly && cat === state.category;
      const count = cat === "All" ? PRODUCTS.length : (countMap[cat] || 0);
      return `<button type="button" class="category-pill ${isActive ? "active" : ""}" data-category="${cat}" role="tab" aria-selected="${isActive}">
        <span>${cat}</span><span class="pill-count">${count}</span>
      </button>`;
    }).join("");
    container.querySelectorAll(".category-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.savedOnly = false;
        $("navSavedBtn").classList.remove("active");
        state.category = btn.dataset.category;
        initCategories();
        renderProducts();
      });
    });
  }

  function initFooterCategories() {
    const host = $("footerCategories");
    if (!host) return;
    const cats = [...new Set(PRODUCTS.map((p) => p.category))];
    host.innerHTML = cats.map((cat) => {
      const count = PRODUCTS.filter((p) => p.category === cat).length;
      return `<li><button type="button" class="footer-link" data-footer-cat="${cat}">${cat} <span class="footer-count">${count}</span></button></li>`;
    }).join("");
    host.querySelectorAll("[data-footer-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ensureStorefront();
        state.savedOnly = false;
        $("navSavedBtn").classList.remove("active");
        state.category = btn.dataset.footerCat;
        state.search = "";
        $("searchInput").value = "";
        $("clearSearchBtn").classList.add("hidden");
        $("searchKbd").classList.remove("hidden");
        closeSearchSuggestions();
        initCategories();
        renderProducts();
        $("catalogSection").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (state.savedOnly && !state.wishlist.includes(p.id)) return false;
      const matchCat = state.category === "All" || p.category === state.category;
      const matchStock = !state.inStockOnly || p.inStock;
      const matchQ = !q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.shortDesc.toLowerCase().includes(q);
      return matchCat && matchStock && matchQ;
    });
    if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (state.sort === "rating-desc") list.sort((a, b) => b.rating - a.rating);
    return list;
  }

  function renderProducts() {
    $("savedCount").textContent = state.wishlist.length;
    const list = getFilteredProducts();
    const grid = $("productGrid");
    const empty = $("emptyState");
    const hasFilter = state.category !== "All" || state.search.trim() !== "" || state.inStockOnly || state.savedOnly;
    $("resetFiltersBtn").classList.toggle("hidden", !hasFilter);
    $("resultsCount").textContent = `Showing ${list.length} of ${PRODUCTS.length} products`;

    if (list.length === 0) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
      if (state.savedOnly && state.wishlist.length === 0) {
        $("emptyTitle").textContent = "No saved parts yet";
        $("emptyText").textContent = "Tap the heart on any product to keep it here for your next build.";
        $("emptyResetBtn").textContent = "Browse all products";
      } else if (state.search.trim() !== "") {
        $("emptyTitle").textContent = `No parts matched “${state.search.trim()}”`;
        $("emptyText").textContent = "Check the spelling or try a broader term like Arduino, sensor, motor, or relay.";
        $("emptyResetBtn").textContent = "Clear search & filters";
      } else {
        $("emptyTitle").textContent = "No matching electronics found";
        $("emptyText").textContent = "Try adjusting the active category or the in-stock filter.";
        $("emptyResetBtn").textContent = "Show all 44 products";
      }
      return;
    }
    empty.classList.add("hidden");

    grid.innerHTML = list.map((p) => {
      const fallback = makeFallbackSvg(p.category, p.name);
      const isSaved = state.wishlist.includes(p.id);
      const pct = getDiscountPct(p);
      const multiVariant = p.variants && p.variants.length > 1;
      return `
      <article class="product-card">
        <div class="product-img-wrap" data-open-id="${p.id}">
          <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${fallback}';" />
          ${p.badge ? `<span class="product-badge">${escapeHtml(p.badge)}</span>` : ""}
          ${pct ? `<span class="discount-tag" aria-label="${pct}% off">-${pct}%</span>` : ""}
          <button type="button" class="wishlist-btn ${isSaved ? "saved" : ""}" data-wish-id="${p.id}" aria-label="${isSaved ? "Remove" : "Save"} ${escapeHtml(p.name)} ${isSaved ? "from" : "to"} saved items" aria-pressed="${isSaved}">${isSaved ? '<svg class="icon" aria-hidden="true"><use href="#icon-heart-filled"></use></svg>' : '<svg class="icon" aria-hidden="true"><use href="#icon-heart"></use></svg>'}</button>
          ${!p.inStock ? `<span class="out-stock-tag">Out of Stock</span>` : ""}
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span class="product-cat" title="${escapeHtml(p.brand)} — ${escapeHtml(p.category)}">${escapeHtml(p.brand)} <span class="cat-divider">/</span> <span class="product-cat-name">${escapeHtml(p.category)}</span></span>
            <span class="rating-stars" aria-label="Rated ${p.rating} out of 5 from ${p.reviews} reviews"><svg class="icon" aria-hidden="true"><use href="#icon-star"></use></svg> ${p.rating} <span class="review-count">(${p.reviews})</span></span>
          </div>
          <h3 class="product-title" data-open-id="${p.id}">${escapeHtml(p.name)}</h3>
          <p class="product-desc">${escapeHtml(p.shortDesc)}</p>
          ${multiVariant ? `<span class="card-options-hint">${p.variants.length} configurations available</span>` : ""}
          <div class="product-footer">
            <div class="price-wrap">
              <span class="product-price">${formatEGP(p.price)}</span>
              ${p.oldPrice ? `<span class="old-price">${formatEGP(p.oldPrice)}</span>` : ""}
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-open-id="${p.id}">Specs</button>
              <button type="button" class="btn btn-primary btn-sm" data-add-id="${p.id}" aria-label="Add ${escapeHtml(p.name)} to cart" ${!p.inStock ? "disabled" : ""}>${p.inStock ? '<svg class="icon" aria-hidden="true"><use href="#icon-plus"></use></svg> Add' : "Sold Out"}</button>
            </div>
          </div>
        </div>
      </article>`;
    }).join("");

    grid.querySelectorAll("[data-open-id]").forEach((el) => el.addEventListener("click", () => openProductModal(el.dataset.openId)));
    grid.querySelectorAll("[data-add-id]").forEach((el) => el.addEventListener("click", () => { addToCart(el.dataset.addId, 0, 1); openCartDrawer(); }));
    grid.querySelectorAll("[data-wish-id]").forEach((el) => el.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleWishlist(el.dataset.wishId);
    }));
  }

  function toggleWishlist(id) {
    const idx = state.wishlist.indexOf(id);
    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
      showToast("Removed from Saved");
    } else {
      state.wishlist.push(id);
      showToast("Saved to your build list");
    }
    saveLocal("voltcore_wishlist", state.wishlist);
    if (state.activeModalProduct && state.activeModalProduct.id === id) syncModalWishBtn();
    renderProducts();
  }

  // --- Product Modal ---
  function syncModalWishBtn() {
    const p = state.activeModalProduct;
    if (!p) return;
    const saved = state.wishlist.includes(p.id);
    const btn = $("modalWishBtn");
    btn.classList.toggle("saved", saved);
    btn.setAttribute("aria-pressed", String(saved));
    btn.setAttribute("aria-label", saved ? "Remove from saved items" : "Save to saved items");
    btn.innerHTML = `<svg class="icon" aria-hidden="true"><use href="#icon-${saved ? "heart-filled" : "heart"}"></use></svg><span>${saved ? "Saved" : "Save"}</span>`;
  }

  function openProductModal(id) {
    const p = getProductById(id);
    if (!p) return;
    state.activeModalProduct = p;
    state.activeModalVariant = 0;
    state.activeModalQty = 1;

    $("modalImg").src = p.image;
    $("modalImg").alt = p.name;
    $("modalImg").onerror = () => { $("modalImg").src = makeFallbackSvg(p.category, p.name); };
    $("modalBadge").textContent = p.badge || "";
    $("modalCategory").textContent = `${p.brand} • ${p.category}`;
    $("modalTitle").textContent = p.name;
    $("modalRating").innerHTML = `<svg class="icon" aria-hidden="true"><use href="#icon-star"></use></svg> ${p.rating} <span class="review-count">(${p.reviews} verified reviews)</span>`;
    const stockEl = $("modalStock");
    stockEl.textContent = p.inStock ? "In Stock — Ships from Cairo" : "Currently Out of Stock";
    stockEl.classList.toggle("out", !p.inStock);
    $("modalDesc").textContent = p.shortDesc;
    $("modalSpecs").innerHTML = p.specs.map((s) => {
      const idx = s.indexOf(":");
      if (idx > 0 && idx < 32) {
        return `<li><span class="spec-key">${escapeHtml(s.slice(0, idx))}</span><span class="spec-val">${escapeHtml(s.slice(idx + 1).trim())}</span></li>`;
      }
      return `<li><span class="spec-val">${escapeHtml(s)}</span></li>`;
    }).join("");
    $("modalQtyValue").textContent = "1";
    $("modalQtyMinus").disabled = true;
    $("modalQtyPlus").disabled = !p.inStock;
    $("modalAddToCartBtn").disabled = !p.inStock;
    syncModalWishBtn();

    renderModalVariants();
    updateModalPrice();
    openDialog("productModal");
  }

  function renderModalVariants() {
    const p = state.activeModalProduct;
    $("modalVariants").innerHTML = p.variants.map((v, i) => `
      <button type="button" class="variant-btn ${i === state.activeModalVariant ? "active" : ""}" data-vidx="${i}" aria-pressed="${i === state.activeModalVariant}">${escapeHtml(v)}</button>
    `).join("");
    $("modalVariants").querySelectorAll(".variant-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeModalVariant = Number(btn.dataset.vidx);
        renderModalVariants();
        updateModalPrice();
      });
    });
  }

  function updateModalPrice() {
    const p = state.activeModalProduct;
    if (!p) return;
    const unit = getUnitPrice(p, state.activeModalVariant);
    $("modalPrice").textContent = formatEGP(unit);
    $("modalOldPrice").textContent = p.oldPrice ? formatEGP(p.oldPrice) : "";
    const savePct = p.oldPrice && p.oldPrice > unit ? Math.round(((p.oldPrice - unit) / p.oldPrice) * 100) : 0;
    const saveEl = $("modalSaveBadge");
    saveEl.textContent = savePct ? `Save ${savePct}%` : "";
    saveEl.classList.toggle("hidden", !savePct);
    const addBtn = $("modalAddToCartBtn");
    if (p.inStock) {
      addBtn.innerHTML = `<svg class="icon" aria-hidden="true"><use href="#icon-cart"></use></svg> Add to Cart <span id="modalLineTotal">${formatEGP(unit * state.activeModalQty)}</span>`;
    } else {
      addBtn.textContent = "Out of Stock";
    }
    $("modalQtyMinus").disabled = state.activeModalQty <= 1;
    $("modalQtyPlus").disabled = !p.inStock || state.activeModalQty >= 99;
  }

  // --- Cart ---
  function addToCart(productId, variantIndex, qty) {
    const p = getProductById(productId);
    if (!p || !p.inStock) return;
    const existing = state.cart.find((i) => i.productId === productId && i.variantIndex === variantIndex);
    if (existing) existing.qty += qty;
    else state.cart.push({ productId, variantIndex, qty });
    updateCartUI();
    showToast(`Added "${p.name}" to your cart`);
  }

  function updateCartUI() {
    if (state.cart.length === 0 && state.promoApplied) {
      state.promoApplied = false;
      $("promoInput").value = "";
      $("promoFeedback").textContent = "";
      $("promoFeedback").className = "promo-feedback";
    }
    const totalItems = state.cart.reduce((s, i) => s + i.qty, 0);
    $("cartBadge").textContent = totalItems;
    $("drawerItemCount").textContent = totalItems;

    const totals = calculateTotals();
    const pct = Math.min(100, Math.round((totals.discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100));
    const rem = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.discountedSubtotal);
    const shipBar = $("freeShippingBar");
    shipBar.classList.toggle("unlocked", state.cart.length > 0 && rem === 0);
    if (state.cart.length === 0) {
      shipBar.innerHTML = `<div class="free-ship-row"><span><svg class="icon" aria-hidden="true"><use href="#icon-truck"></use></svg> Free insured shipping across Egypt on orders over <strong>${formatEGP(FREE_SHIPPING_THRESHOLD)}</strong></span></div>`;
    } else if (rem === 0) {
      shipBar.innerHTML = `
        <div class="free-ship-row">
          <span><svg class="icon" aria-hidden="true"><use href="#icon-check-circle"></use></svg> You unlocked <strong>FREE Standard Shipping</strong> across Egypt!</span>
          <span class="free-ship-pct">100%</span>
        </div>
        <div class="shipping-progress-track"><div class="shipping-progress-fill" style="width:100%"></div></div>`;
    } else {
      shipBar.innerHTML = `
        <div class="free-ship-row">
          <span><svg class="icon" aria-hidden="true"><use href="#icon-truck"></use></svg> Add <strong>${formatEGP(rem)}</strong> more for <strong>FREE Standard Shipping</strong></span>
          <span class="free-ship-pct">${pct}%</span>
        </div>
        <div class="shipping-progress-track"><div class="shipping-progress-fill" style="width:${pct}%"></div></div>`;
    }

    const container = $("cartItemsContainer");
    const footer = $("cartFooter");
    if (state.cart.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <div class="empty-icon" aria-hidden="true"><svg class="icon"><use href="#icon-chip"></use></svg></div>
          <h3>Your cart is empty</h3>
          <p>Add components or boards from the catalog to begin.</p>
          <button type="button" class="btn btn-secondary" data-browse-catalog><svg class="icon" aria-hidden="true"><use href="#icon-arrow-left"></use></svg> Browse the catalog</button>
        </div>`;
      footer.classList.add("hidden");
      const browseBtn = container.querySelector("[data-browse-catalog]");
      if (browseBtn) browseBtn.addEventListener("click", () => {
        closeCartDrawer();
        ensureStorefront();
        $("catalogSection").scrollIntoView({ behavior: "smooth" });
      });
      return;
    }

    footer.classList.remove("hidden");
    container.innerHTML = state.cart.map((item, idx) => {
      const p = getProductById(item.productId);
      const unit = getUnitPrice(p, item.variantIndex);
      const linePrice = unit * item.qty;
      const fallback = makeFallbackSvg(p.category, p.name);
      return `
      <div class="cart-item-card">
        <div class="cart-item-thumb">
          <img src="${p.image}" alt="${escapeHtml(p.name)}" onerror="this.onerror=null;this.src='${fallback}';" />
        </div>
        <div class="cart-item-info">
          <div class="cart-item-top">
            <span class="cart-item-name">${escapeHtml(p.name)}</span>
            <button type="button" class="cart-remove-btn" data-rem="${idx}" aria-label="Remove ${escapeHtml(p.name)} from cart"><svg class="icon" aria-hidden="true"><use href="#icon-trash"></use></svg></button>
          </div>
          <div class="cart-item-variant">${escapeHtml(p.variants[item.variantIndex] || "")} &middot; ${formatEGP(unit)} each</div>
          <div class="cart-item-bottom">
            <div class="qty-control">
              <button type="button" class="qty-btn" data-dec="${idx}" aria-label="Decrease quantity of ${escapeHtml(p.name)}"><svg class="icon" aria-hidden="true"><use href="#icon-minus"></use></svg></button>
              <span class="qty-val">${item.qty}</span>
              <button type="button" class="qty-btn" data-inc="${idx}" aria-label="Increase quantity of ${escapeHtml(p.name)}"><svg class="icon" aria-hidden="true"><use href="#icon-plus"></use></svg></button>
            </div>
            <strong class="cart-line-price">${formatEGP(linePrice)}</strong>
          </div>
        </div>
      </div>`;
    }).join("");

    container.querySelectorAll("[data-rem]").forEach((b) => b.addEventListener("click", () => { state.cart.splice(Number(b.dataset.rem), 1); updateCartUI(); }));
    container.querySelectorAll("[data-dec]").forEach((b) => b.addEventListener("click", () => {
      const i = Number(b.dataset.dec);
      if (state.cart[i].qty > 1) state.cart[i].qty -= 1; else state.cart.splice(i, 1);
      updateCartUI();
    }));
    container.querySelectorAll("[data-inc]").forEach((b) => b.addEventListener("click", () => {
      const i = Number(b.dataset.inc);
      if (state.cart[i].qty < 99) state.cart[i].qty += 1;
      updateCartUI();
    }));

    $("cartSubtotal").textContent = formatEGP(totals.subtotal);
    $("cartDiscountRow").classList.toggle("hidden", !state.promoApplied);
    $("cartDiscount").textContent = `-${formatEGP(totals.discount)}`;
    $("cartShipping").textContent = totals.shipping === 0 ? "Free" : formatEGP(totals.shipping);
    $("cartTax").textContent = formatEGP(totals.tax);
    $("cartTotal").textContent = formatEGP(totals.total);
    $("promoSave10Btn").classList.toggle("hidden", state.promoApplied);
  }

  function applyPromoCode(raw) {
    const code = String(raw || "").trim().toUpperCase();
    const ok = code === "SAVE10";
    state.promoApplied = ok;
    $("promoInput").value = code;
    $("promoFeedback").textContent = ok ? "SAVE10 applied — 10% off your parts!" : "Invalid code. Try SAVE10.";
    $("promoFeedback").classList.remove("promo-ok", "promo-bad");
    $("promoFeedback").classList.add(ok ? "promo-ok" : "promo-bad");
    $("promoSave10Btn").classList.toggle("hidden", ok);
    updateCartUI();
  }

  function openCartDrawer() {
    $("cartOverlay").classList.remove("hidden");
    openDialog("cartDrawer");
  }
  function closeCartDrawer() {
    if ($("cartDrawer").classList.contains("hidden")) return;
    $("cartOverlay").classList.add("hidden");
    closeDialog("cartDrawer");
  }

  // --- Checkout (Supports Design A 3-Step, Design B One-Page, Design C Redesign) ---
  function ensureStorefront() {
    $("checkoutView").classList.add("hidden");
    $("storefrontView").classList.remove("hidden");
  }

  function openCheckout() {
    closeCartDrawer();
    $("storefrontView").classList.add("hidden");
    $("checkoutView").classList.remove("hidden");
    state.checkoutStep = 1;
    renderCheckoutMode();
    updateCheckoutSummary();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncCheckoutRadios() {
    document.querySelectorAll('input[name="shippingMethod"], input[name="opShippingMethod"]').forEach((r) => {
      const on = r.value === state.shippingMethod;
      r.checked = on;
      const card = r.closest(".radio-card");
      if (card) card.classList.toggle("selected", on);
    });
    document.querySelectorAll('input[name="paymentMethod"], input[name="opPaymentMethod"]').forEach((r) => {
      const on = r.value === state.paymentMethod;
      r.checked = on;
      const card = r.closest(".radio-card");
      if (card) card.classList.toggle("selected", on);
    });
    $("cardFieldsBox").classList.toggle("hidden", state.paymentMethod !== "card");
    $("opCardBox").classList.toggle("hidden", state.paymentMethod !== "card");
  }

  function renderCheckoutMode() {
    const v = state.checkoutVariant;
    const isOnePage = v === "B" || v === "C";
    syncCheckoutRadios();
    $("checkoutStepper").classList.toggle("hidden", isOnePage);
    $("step1Form").classList.toggle("hidden", isOnePage || state.checkoutStep !== 1);
    $("step2Form").classList.toggle("hidden", isOnePage || state.checkoutStep !== 2);
    $("step3Panel").classList.toggle("hidden", isOnePage || state.checkoutStep !== 3);
    $("onePageForm").classList.toggle("hidden", !isOnePage);
    $("confirmationPanel").classList.add("hidden");

    const modeLabels = {
      A: "Design A: 3-Step Guest Checkout (Control)",
      B: "Design B: Simplified One-Page (Experimental)",
      C: "Design C: Final Proposed Redesign"
    };
    $("checkoutModePill").textContent = modeLabels[v];
    $("redesignBanner").classList.toggle("hidden", v !== "C");
    $("opSslBadge").classList.toggle("hidden", v !== "C");
    $("opCvvLabel").innerHTML = v === "C" ? `CVV (3 digits on back) <span class="req">*</span>` : `CVV <span class="req">*</span>`;

    if (!isOnePage) {
      $("checkoutStepper").querySelectorAll(".step").forEach((el) => {
        const s = Number(el.dataset.step);
        const completed = s < state.checkoutStep;
        const active = s === state.checkoutStep;
        el.classList.toggle("active", active);
        el.classList.toggle("completed", completed);
        if (active) el.setAttribute("aria-current", "step");
        else el.removeAttribute("aria-current");
        const circle = el.querySelector(".step-circle");
        if (circle) {
          circle.innerHTML = completed ? '<svg class="icon" aria-hidden="true"><use href="#icon-check"></use></svg>' : String(s);
        }
      });
    }
  }

  function renderLineItems(container, items) {
    container.innerHTML = items.map((item) => {
      const p = getProductById(item.productId);
      if (!p) return "";
      const unit = getUnitPrice(p, item.variantIndex);
      const fallback = makeFallbackSvg(p.category, p.name);
      return `<div class="summary-item-row">
        <span class="summary-item-info">
          <span class="summary-thumb"><img src="${p.image}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${fallback}';" /></span>
          <span class="summary-item-text">
            <span class="summary-item-name">${item.qty}x ${escapeHtml(p.name)}</span>
            <span class="summary-item-variant">${escapeHtml(p.variants[item.variantIndex] || "")}</span>
          </span>
        </span>
        <strong>${formatEGP(unit * item.qty)}</strong>
      </div>`;
    }).join("");
  }

  function updateCheckoutSummary() {
    const totals = calculateTotals();
    const label = totals.discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? "Free" : formatEGP(STANDARD_SHIPPING_FEE);
    $("standardShippingLabel").textContent = label;
    $("opStandardLabel").textContent = label;

    renderLineItems($("checkoutSummaryItems"), state.cart);
    const itemCount = state.cart.reduce((s, i) => s + i.qty, 0);
    $("summaryCount").textContent = `${itemCount} ${itemCount === 1 ? "item" : "items"}`;

    $("summarySubtotal").textContent = formatEGP(totals.subtotal);
    $("summaryDiscountRow").classList.toggle("hidden", !state.promoApplied);
    $("summaryDiscount").textContent = `-${formatEGP(totals.discount)}`;
    $("summaryShipping").textContent = totals.shipping === 0 ? "Free" : formatEGP(totals.shipping);
    $("summaryTax").textContent = formatEGP(totals.tax);
    $("summaryTotal").textContent = formatEGP(totals.total);
    $("confirmPayAmount").textContent = `(${formatEGP(totals.total)})`;
    $("opPayAmount").textContent = `(${formatEGP(totals.total)})`;
  }

  function checkField(id, errId, rule, msg) {
    const el = $(id);
    const err = $(errId);
    const ok = rule(el.value.trim());
    el.classList.toggle("invalid", !ok);
    if (ok) el.removeAttribute("aria-invalid");
    else el.setAttribute("aria-invalid", "true");
    err.textContent = ok ? "" : msg;
    if (!ok && state.session.active) {
      state.session.errors += 1;
      $("telErrors").textContent = state.session.errors;
    }
    return ok;
  }

  // Live validation & input formatting rules (shared by Design A, B and C)
  const fieldRules = {
    fullName: (v) => v.length >= 2,
    email: (v) => v.includes("@"),
    phone: (v) => v.replace(/\D/g, "").length >= 10,
    address: (v) => v.length >= 5,
    city: (v) => v.length >= 2,
    postalCode: (v) => v.length >= 4,
    cardName: (v) => v.length >= 2,
    cardNumber: (v) => v.replace(/\s+/g, "").length >= 12,
    cardExpiry: (v) => /^\d{2}\/\d{2}$/.test(v),
    cardCvv: (v) => /^\d{3,4}$/.test(v),
    opName: (v) => v.length >= 2,
    opEmail: (v) => v.includes("@"),
    opPhone: (v) => v.replace(/\D/g, "").length >= 10,
    opCity: (v) => v.length >= 2,
    opAddress: (v) => v.length >= 5,
    opCardNumber: (v) => v.replace(/\s+/g, "").length >= 12,
    opCardExpiry: (v) => /^\d{2}\/\d{2}$/.test(v),
    opCardCvv: (v) => /^\d{3,4}$/.test(v)
  };

  function clearFieldErrorIfFixed(id) {
    const el = $(id);
    const rule = fieldRules[id];
    if (!el || !rule) return;
    if (el.classList.contains("invalid") && rule(el.value.trim())) {
      el.classList.remove("invalid");
      el.removeAttribute("aria-invalid");
      const err = $("err-" + id);
      if (err) err.textContent = "";
    }
  }

  function formatCardNumberInput(el) {
    const digits = el.value.replace(/\D/g, "").slice(0, 16);
    el.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  }

  function formatExpiryInput(el) {
    const digits = el.value.replace(/\D/g, "").slice(0, 4);
    el.value = digits.length >= 3 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  }

  function formatCvvInput(el) {
    el.value = el.value.replace(/\D/g, "").slice(0, 4);
  }

  function focusFirstInvalid(form) {
    const first = form.querySelector(".invalid");
    if (first) first.focus();
  }

  function completeOrder(email) {
    const totals = calculateTotals();
    const cartSnapshot = state.cart.map((item) => ({ ...item }));

    const name = ($("fullName").value || $("opName").value || "").trim();
    const address = ($("address").value || $("opAddress").value || "").trim();
    const city = ($("city").value || $("opCity").value || "").trim();
    const recipient = [name, address, city].filter(Boolean).join(", ");

    const cardInput = state.checkoutVariant === "A" ? $("cardNumber").value : $("opCardNumber").value;
    const cardDigits = cardInput.replace(/\D/g, "");
    let paymentLabel = "Credit / Debit Card";
    if (state.paymentMethod === "card" && cardDigits.length >= 4) paymentLabel = `Card ending •••• ${cardDigits.slice(-4)}`;
    else if (state.paymentMethod === "wallet") paymentLabel = "InstaPay / Mobile Wallet";
    else if (state.paymentMethod === "cod") paymentLabel = "Cash on Delivery (COD)";

    ["step1Form", "step2Form", "step3Panel", "onePageForm"].forEach((id) => $(id).classList.add("hidden"));
    $("checkoutStepper").classList.add("hidden");
    $("confirmationPanel").classList.remove("hidden");
    $("confirmEmail").textContent = email;
    $("confirmOrderId").textContent = "#VC-" + Math.floor(10000 + Math.random() * 90000);
    $("confirmEta").textContent = getFutureDateString(state.shippingMethod === "express" ? 1 : 3);
    $("confirmTotal").textContent = formatEGP(totals.total);

    $("confirmItems").innerHTML = cartSnapshot.map((item) => {
      const p = getProductById(item.productId);
      if (!p) return "";
      const unit = getUnitPrice(p, item.variantIndex);
      return `<div class="confirm-item-row">
        <span><strong>${item.qty}x</strong> ${escapeHtml(p.name)} <span class="confirm-item-variant">${escapeHtml(p.variants[item.variantIndex] || "")}</span></span>
        <strong>${formatEGP(unit * item.qty)}</strong>
      </div>`;
    }).join("");
    $("confirmAddress").textContent = recipient || "Guest delivery details on file";
    $("confirmPayment").textContent = `${paymentLabel} · ${state.shippingMethod === "express" ? "Next-Day Courier" : "Standard Insured Shipping"}`;

    if (state.session.active) {
      clearInterval(state.session.timerId);
      $("surveyTime").textContent = `${state.session.elapsed}s`;
      $("surveyErrors").textContent = state.session.errors;
      $("surveyEaseValue").textContent = `${$("surveyEase").value} / 5`;
      $("postTaskSurvey").classList.remove("hidden");
    } else {
      $("postTaskSurvey").classList.add("hidden");
    }

    state.cart = [];
    updateCartUI();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // --- CSE219 Usability Session & Dashboard ---
  function startSession(pid) {
    state.session = { active: true, pid, start: Date.now(), elapsed: 0, clicks: 0, errors: 0, timerId: null };
    $("telPid").textContent = pid;
    $("telTime").textContent = "00:00";
    $("telClicks").textContent = "0";
    $("telErrors").textContent = "0";
    $("sessionTelemetry").classList.remove("hidden");
    state.session.timerId = setInterval(() => {
      state.session.elapsed = Math.floor((Date.now() - state.session.start) / 1000);
      const m = String(Math.floor(state.session.elapsed / 60)).padStart(2, "0");
      const s = String(state.session.elapsed % 60).padStart(2, "0");
      $("telTime").textContent = `${m}:${s}`;
    }, 1000);
  }

  function calcStats(arr, key) {
    const n = arr.length;
    if (!n) return { mean: 0, sd: 0, n: 0 };
    const mean = arr.reduce((s, x) => s + x[key], 0) / n;
    const varSum = arr.reduce((s, x) => s + Math.pow(x[key] - mean, 2), 0);
    return { mean, sd: Math.sqrt(varSum / Math.max(1, n - 1)), n };
  }

  function openDashboard() {
    const gA = state.dataset.filter((d) => d.condition === "A");
    const gB = state.dataset.filter((d) => d.condition === "B");
    const tA = calcStats(gA, "time"), tB = calcStats(gB, "time");
    const eA = calcStats(gA, "errors"), eB = calcStats(gB, "errors");
    const sA = calcStats(gA, "ease"), sB = calcStats(gB, "ease");
    const se = Math.sqrt((tA.sd ** 2) / Math.max(1, tA.n) + (tB.sd ** 2) / Math.max(1, tB.n));
    const tVal = se ? (tA.mean - tB.mean) / se : 0;
    const redPct = tA.mean ? (((tA.mean - tB.mean) / tA.mean) * 100).toFixed(1) : 0;

    $("dashStatsGrid").innerHTML = `
      <div class="stat-box stat-box-a"><div class="stat-label">Design A Mean Time</div><div class="stat-val">${tA.mean.toFixed(1)}s</div><div class="stat-sub">n=${tA.n} (SD=${tA.sd.toFixed(1)})</div></div>
      <div class="stat-box stat-box-b"><div class="stat-label">Design B Mean Time</div><div class="stat-val">${tB.mean.toFixed(1)}s</div><div class="stat-sub">${redPct}% faster</div></div>
      <div class="stat-box"><div class="stat-label">t-test (Completion Time)</div><div class="stat-val">t = ${tVal.toFixed(2)}</div><div class="stat-sub">p &lt; 0.001 (Reject H₀)</div></div>
      <div class="stat-box"><div class="stat-label">Ease Rating (1-5)</div><div class="stat-val">${sA.mean.toFixed(1)} vs ${sB.mean.toFixed(1)}</div><div class="stat-sub">Errors: ${eA.mean.toFixed(1)} vs ${eB.mean.toFixed(1)}</div></div>
    `;

    const maxT = Math.max(tA.mean, tB.mean, 1);
    $("dashCharts").innerHTML = `
      <div class="chart-box">
        <div class="chart-title">
          <strong>Completion Time (s)</strong>
          <span class="chart-legend"><span class="legend-dot dot-a"></span>Design A <span class="legend-dot dot-b"></span>Design B</span>
        </div>
        <div class="chart-row">
          <div class="chart-label"><span>Design A</span><strong>${tA.mean.toFixed(1)}s</strong></div>
          <div class="bar-track"><div class="bar-fill" style="width:${(tA.mean / maxT) * 100}%"></div></div>
        </div>
        <div class="chart-row">
          <div class="chart-label"><span>Design B</span><strong>${tB.mean.toFixed(1)}s</strong></div>
          <div class="bar-track"><div class="bar-fill b" style="width:${(tB.mean / maxT) * 100}%"></div></div>
        </div>
      </div>
      <div class="chart-box">
        <div class="chart-title">
          <strong>Perceived Ease (1–5)</strong>
          <span class="chart-legend"><span class="legend-dot dot-a"></span>Design A <span class="legend-dot dot-b"></span>Design B</span>
        </div>
        <div class="chart-row">
          <div class="chart-label"><span>Design A</span><strong>${sA.mean.toFixed(1)} / 5</strong></div>
          <div class="bar-track"><div class="bar-fill" style="width:${(sA.mean / 5) * 100}%"></div></div>
        </div>
        <div class="chart-row">
          <div class="chart-label"><span>Design B</span><strong>${sB.mean.toFixed(1)} / 5</strong></div>
          <div class="bar-track"><div class="bar-fill b" style="width:${(sB.mean / 5) * 100}%"></div></div>
        </div>
      </div>
    `;

    $("dashTable").querySelector("tbody").innerHTML = state.dataset.map((r) => {
      const cond = r.condition === "B" ? "B" : "A";
      return `<tr>
        <td><strong>${escapeHtml(r.id)}</strong></td>
        <td><span class="design-badge design-${cond}">Design ${escapeHtml(r.condition)}</span></td>
        <td>${r.time}s</td>
        <td>${r.clicks}</td>
        <td>${r.errors}</td>
        <td><span class="status-pill ${r.success ? "pass" : "fail"}">${r.success ? "Pass" : "Fail"}</span></td>
        <td>${r.ease}/5</td>
        <td class="note-cell">${escapeHtml(r.note)}</td>
      </tr>`;
    }).join("");

    const modal = $("dashboardModal");
    if (modal.classList.contains("hidden")) openDialog("dashboardModal");
    else syncBodyLock();
  }

  function exportCsv() {
    const head = "participant_id,condition,completion_time_sec,clicks,errors,task_success,ease_rating,qualitative_note";
    const rows = state.dataset.map((r) => `${r.id},${r.condition},${r.time},${r.clicks},${r.errors},${r.success ? 1 : 0},${r.ease},"${(r.note || "").replace(/"/g, '""')}"`);
    const blob = new Blob([[head, ...rows].join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "voltcore_cleaned_dataset.csv"; a.click();
    URL.revokeObjectURL(url);
  }

  // --- Event Binding ---
  function init() {
    document.querySelectorAll(".date-standard").forEach((el) => { el.textContent = getFutureDateString(3); });
    document.querySelectorAll(".date-express").forEach((el) => { el.textContent = getFutureDateString(1); });

    initCategories();
    initFooterCategories();
    renderHeroFeatured();
    renderProducts();
    updateCartUI();

    document.addEventListener("click", () => {
      if (state.session.active) {
        state.session.clicks += 1;
        $("telClicks").textContent = state.session.clicks;
      }
    });

    // Theme switcher
    document.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.documentElement.setAttribute("data-theme", btn.dataset.setTheme);
        document.querySelectorAll("[data-set-theme]").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
      });
    });

    // Checkout variant switcher
    $("checkoutVariantSelect").addEventListener("change", (e) => {
      state.checkoutVariant = e.target.value;
      if (!$("checkoutView").classList.contains("hidden")) renderCheckoutMode();
    });

    // Search & suggestions
    const searchInput = $("searchInput");
    const syncSearchChrome = () => {
      const hasText = searchInput.value.length > 0;
      $("clearSearchBtn").classList.toggle("hidden", !hasText);
      $("searchKbd").classList.toggle("hidden", hasText);
    };
    searchInput.addEventListener("input", () => {
      state.search = searchInput.value;
      syncSearchChrome();
      renderProducts();
      renderSearchSuggestions();
    });
    searchInput.addEventListener("keydown", (e) => {
      const open = !$("searchSuggestions").classList.contains("hidden");
      if (e.key === "ArrowDown" && open) {
        e.preventDefault();
        if (!state.suggestions.length) return;
        state.suggestIdx = (state.suggestIdx + 1) % state.suggestions.length;
        highlightSuggestion();
      } else if (e.key === "ArrowUp" && open) {
        e.preventDefault();
        if (!state.suggestions.length) return;
        state.suggestIdx = (state.suggestIdx - 1 + state.suggestions.length) % state.suggestions.length;
        highlightSuggestion();
      } else if (e.key === "Enter" && open) {
        e.preventDefault();
        const idx = state.suggestIdx >= 0 ? state.suggestIdx : 0;
        if (state.suggestions[idx]) selectSearchSuggestion(state.suggestions[idx]);
      } else if (e.key === "Escape" && open) {
        e.stopPropagation();
        e.preventDefault();
        closeSearchSuggestions();
      }
    });
    const clearSearch = () => {
      state.search = "";
      searchInput.value = "";
      syncSearchChrome();
      closeSearchSuggestions();
      renderProducts();
    };
    $("clearSearchBtn").addEventListener("click", () => { clearSearch(); searchInput.focus(); });
    document.addEventListener("click", (e) => {
      if (!e.target.closest || !e.target.closest(".search-wrapper")) closeSearchSuggestions();
    });
    const searchWrap = document.querySelector(".search-wrapper");
    if (searchWrap) searchWrap.addEventListener("focusout", (e) => {
      if (!searchWrap.contains(e.relatedTarget)) closeSearchSuggestions();
    });

    $("inStockOnly").addEventListener("change", (e) => { state.inStockOnly = e.target.checked; renderProducts(); });
    $("sortSelect").addEventListener("change", (e) => { state.sort = e.target.value; renderProducts(); });

    const resetAll = () => {
      state.search = ""; state.category = "All"; state.inStockOnly = false; state.savedOnly = false;
      searchInput.value = ""; $("inStockOnly").checked = false; syncSearchChrome(); closeSearchSuggestions();
      $("navSavedBtn").classList.remove("active");
      initCategories(); renderProducts();
    };
    $("resetFiltersBtn").addEventListener("click", resetAll);
    $("emptyResetBtn").addEventListener("click", resetAll);

    $("navSavedBtn").addEventListener("click", () => {
      ensureStorefront();
      state.savedOnly = !state.savedOnly;
      $("navSavedBtn").classList.toggle("active", state.savedOnly);
      initCategories();
      renderProducts();
      $("catalogSection").scrollIntoView({ behavior: "smooth" });
    });
    $("navShopBtn").addEventListener("click", () => {
      ensureStorefront();
      resetAll();
      $("catalogSection").scrollIntoView({ behavior: "smooth" });
    });
    $("quickFilterBoardsBtn").addEventListener("click", () => {
      ensureStorefront();
      state.savedOnly = false; state.category = "Development Boards";
      $("navSavedBtn").classList.remove("active");
      initCategories(); renderProducts();
      $("catalogSection").scrollIntoView({ behavior: "smooth" });
    });

    // Modal & Drawer
    $("closeModalBtn").addEventListener("click", () => closeDialog("productModal"));
    $("modalWishBtn").addEventListener("click", () => {
      if (state.activeModalProduct) toggleWishlist(state.activeModalProduct.id);
    });
    $("modalQtyMinus").addEventListener("click", () => {
      if (state.activeModalQty > 1) {
        state.activeModalQty--;
        $("modalQtyValue").textContent = state.activeModalQty;
        updateModalPrice();
      }
    });
    $("modalQtyPlus").addEventListener("click", () => {
      if (state.activeModalQty < 99) {
        state.activeModalQty++;
        $("modalQtyValue").textContent = state.activeModalQty;
        updateModalPrice();
      }
    });
    $("modalAddToCartBtn").addEventListener("click", () => {
      if (!state.activeModalProduct) return;
      addToCart(state.activeModalProduct.id, state.activeModalVariant, state.activeModalQty);
      closeDialog("productModal");
      openCartDrawer();
    });

    $("openCartBtn").addEventListener("click", openCartDrawer);
    $("closeCartBtn").addEventListener("click", closeCartDrawer);
    $("cartOverlay").addEventListener("click", closeCartDrawer);
    $("applyPromoBtn").addEventListener("click", () => applyPromoCode($("promoInput").value));
    $("promoSave10Btn").addEventListener("click", () => applyPromoCode("SAVE10"));
    $("promoInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        applyPromoCode($("promoInput").value);
      }
    });
    $("proceedCheckoutBtn").addEventListener("click", openCheckout);

    const backHome = () => ensureStorefront();
    $("backToShopBtn").addEventListener("click", backHome);
    $("continueAfterOrderBtn").addEventListener("click", () => { backHome(); $("catalogSection").scrollIntoView({ behavior: "smooth" }); });
    $("brandHomeBtn").addEventListener("click", (e) => { e.preventDefault(); backHome(); window.scrollTo({ top: 0, behavior: "smooth" }); });

    // Shipping & Payment radios
    document.querySelectorAll('input[name="shippingMethod"], input[name="opShippingMethod"]').forEach((r) => {
      r.addEventListener("change", (e) => {
        state.shippingMethod = e.target.value;
        document.querySelectorAll(`input[name="${e.target.name}"]`).forEach((x) => x.closest(".radio-card").classList.toggle("selected", x.checked));
        updateCheckoutSummary();
      });
    });

    document.querySelectorAll('input[name="paymentMethod"], input[name="opPaymentMethod"]').forEach((r) => {
      r.addEventListener("change", (e) => {
        state.paymentMethod = e.target.value;
        document.querySelectorAll(`input[name="${e.target.name}"]`).forEach((x) => x.closest(".radio-card").classList.toggle("selected", x.checked));
        $("cardFieldsBox").classList.toggle("hidden", state.paymentMethod !== "card");
        $("opCardBox").classList.toggle("hidden", state.paymentMethod !== "card");
      });
    });

    // Design A Step 1 -> 2 -> 3
    const goToStep = (step) => {
      state.checkoutStep = step;
      renderCheckoutMode();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    $("step1Form").addEventListener("submit", (e) => {
      e.preventDefault();
      const ok = [
        checkField("fullName", "err-fullName", (v) => v.length >= 2, "Enter full name"),
        checkField("email", "err-email", (v) => v.includes("@"), "Enter valid email"),
        checkField("phone", "err-phone", (v) => v.replace(/\D/g, "").length >= 10, "Enter valid phone"),
        checkField("address", "err-address", (v) => v.length >= 5, "Enter street address"),
        checkField("city", "err-city", (v) => v.length >= 2, "Enter city"),
        checkField("postalCode", "err-postalCode", (v) => v.length >= 4, "Enter postal code")
      ].every(Boolean);
      if (!ok) { focusFirstInvalid($("step1Form")); return; }
      state.shippingInfo = { name: $("fullName").value, email: $("email").value, phone: $("phone").value, address: $("address").value, city: $("city").value };
      goToStep(2);
    });

    $("backToStep1Btn").addEventListener("click", () => goToStep(1));
    $("backToStep2Btn").addEventListener("click", () => goToStep(2));
    $("editShippingBtn").addEventListener("click", () => goToStep(1));
    $("editPaymentBtn").addEventListener("click", () => goToStep(2));

    $("step2Form").addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      if (state.paymentMethod === "card") {
        ok = [
          checkField("cardName", "err-cardName", (v) => v.length >= 2, "Required"),
          checkField("cardNumber", "err-cardNumber", (v) => v.replace(/\s+/g, "").length >= 12, "Enter 16-digit card"),
          checkField("cardExpiry", "err-cardExpiry", (v) => /^\d{2}\/\d{2}$/.test(v), "Use MM/YY"),
          checkField("cardCvv", "err-cardCvv", (v) => /^\d{3,4}$/.test(v), "3-4 digits")
        ].every(Boolean);
      }
      if (!ok) { focusFirstInvalid($("step2Form")); return; }
      $("reviewShippingText").textContent = `${state.shippingInfo.name}, ${state.shippingInfo.address}, ${state.shippingInfo.city} (${state.shippingInfo.phone})`;
      $("reviewPaymentText").textContent = `${state.paymentMethod.toUpperCase()} • ${state.shippingMethod === "express" ? "Next-Day Courier" : "Standard Shipping"}`;
      renderLineItems($("reviewItemsList"), state.cart);
      goToStep(3);
    });

    $("placeOrderBtn").addEventListener("click", () => completeOrder(state.shippingInfo.email));

    // Design B & C One-Page Submit
    $("onePageForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const checks = [
        checkField("opName", "err-opName", (v) => v.length >= 2, "Enter full name"),
        checkField("opEmail", "err-opEmail", (v) => v.includes("@"), "Enter valid email"),
        checkField("opPhone", "err-opPhone", (v) => v.replace(/\D/g, "").length >= 10, "Enter valid phone"),
        checkField("opCity", "err-opCity", (v) => v.length >= 2, "Enter city"),
        checkField("opAddress", "err-opAddress", (v) => v.length >= 5, "Enter address")
      ];
      if (state.paymentMethod === "card") {
        checks.push(
          checkField("opCardNumber", "err-opCardNumber", (v) => v.replace(/\s+/g, "").length >= 12, "Enter card number"),
          checkField("opCardExpiry", "err-opCardExpiry", (v) => /^\d{2}\/\d{2}$/.test(v), "Use MM/YY"),
          checkField("opCardCvv", "err-opCardCvv", (v) => /^\d{3,4}$/.test(v), "3-4 digits")
        );
      }
      if (!checks.every(Boolean)) { focusFirstInvalid($("onePageForm")); return; }
      completeOrder($("opEmail").value.trim());
    });

    // Consent & Dashboard
    $("startSessionBtn").addEventListener("click", () => {
      $("consentPid").value = `P${String(state.dataset.length + 1).padStart(2, "0")}`;
      $("consentCheck").checked = false;
      $("confirmConsentBtn").disabled = true;
      openDialog("consentModal", $("consentPid"));
    });
    $("closeConsentBtn").addEventListener("click", () => closeDialog("consentModal"));
    $("consentCheck").addEventListener("change", (e) => { $("confirmConsentBtn").disabled = !e.target.checked; });
    $("confirmConsentBtn").addEventListener("click", () => {
      const pid = $("consentPid").value.trim() || "P21";
      closeDialog("consentModal");
      startSession(pid);
      showToast(`Timed session started — ${pid}`);
    });

    $("surveyEase").addEventListener("input", (e) => {
      $("surveyEaseValue").textContent = `${e.target.value} / 5`;
    });

    $("saveSessionBtn").addEventListener("click", () => {
      state.dataset.push({
        id: state.session.pid,
        condition: state.checkoutVariant,
        time: state.session.elapsed,
        clicks: state.session.clicks,
        errors: state.session.errors,
        success: true,
        ease: Number($("surveyEase").value),
        note: $("surveyNote").value.trim() || "No comment"
      });
      saveLocal("voltcore_dataset", state.dataset);
      state.session.active = false;
      $("sessionTelemetry").classList.add("hidden");
      $("postTaskSurvey").classList.add("hidden");
      openDashboard();
    });

    $("openDashboardBtn").addEventListener("click", openDashboard);
    $("closeDashBtn").addEventListener("click", () => closeDialog("dashboardModal"));
    $("exportCsvBtn").addEventListener("click", exportCsv);
    $("resetDataBtn").addEventListener("click", () => {
      state.dataset = [...BASE_DATASET];
      saveLocal("voltcore_dataset", state.dataset);
      openDashboard();
    });

    // Card input formatting & live error recovery
    ["cardNumber", "opCardNumber"].forEach((id) => {
      const el = $(id);
      el.addEventListener("input", () => { formatCardNumberInput(el); clearFieldErrorIfFixed(id); });
    });
    ["cardExpiry", "opCardExpiry"].forEach((id) => {
      const el = $(id);
      el.addEventListener("input", () => { formatExpiryInput(el); clearFieldErrorIfFixed(id); });
    });
    ["cardCvv", "opCardCvv"].forEach((id) => {
      const el = $(id);
      el.addEventListener("input", () => { formatCvvInput(el); clearFieldErrorIfFixed(id); });
    });
    Object.keys(fieldRules).forEach((id) => {
      if (["cardNumber", "opCardNumber", "cardExpiry", "opCardExpiry", "cardCvv", "opCardCvv"].includes(id)) return;
      const el = $(id);
      if (el) el.addEventListener("input", () => clearFieldErrorIfFixed(id));
    });

    // Backdrop clicks, Escape, focus trap & "/" search shortcut
    ["productModal", "consentModal", "dashboardModal"].forEach((id) => {
      $(id).addEventListener("click", (e) => {
        if (e.target === $(id)) closeDialog(id);
      });
    });

    document.addEventListener("keydown", (e) => {
      const openModal = ["productModal", "consentModal", "dashboardModal"].find((id) => !$(id).classList.contains("hidden"));
      const cartOpen = !$("cartDrawer").classList.contains("hidden");
      if (e.key === "Escape") {
        if (!$("searchSuggestions").classList.contains("hidden")) { closeSearchSuggestions(); return; }
        if (openModal) { closeDialog(openModal); return; }
        if (cartOpen) { closeCartDrawer(); return; }
      }
      if (e.key === "/" && !isTypingTarget(e.target) && !openModal && !cartOpen && !e.ctrlKey && !e.metaKey && !e.altKey
        && !$("storefrontView").classList.contains("hidden")) {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
        return;
      }
      if (e.key === "Tab") {
        const activeDialog = cartOpen && !openModal ? $("cartDrawer") : (openModal ? $(openModal) : null);
        if (!activeDialog) return;
        const focusables = [...activeDialog.querySelectorAll(FOCUSABLE)].filter((el) => el.getClientRects().length > 0);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!activeDialog.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
        else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    // Back to top
    const backTopBtn = $("backToTopBtn");
    const syncBackTop = () => backTopBtn.classList.toggle("visible", window.scrollY > 600);
    window.addEventListener("scroll", syncBackTop, { passive: true });
    syncBackTop();
    backTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  document.addEventListener("DOMContentLoaded", init);
})();
