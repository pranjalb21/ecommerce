export type Product = {
  id: number;
  slug: string;
  name: string;
  partNumber: string;
  brand: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  stock: string;
  stockCount: number;
  leadTime: string;
  specs: { label: string; value: string }[];
  tiers: { qty: string; price: number }[];
  compatibility: string[];
  images: string[];
  createdAt: string;
  isBestSeller: boolean;
  href: string;
};

const productCatalog: Omit<Product, "href">[] = [
  {
    id: 1,
    slug: "arduino-uno-r3",
    name: "Arduino Uno R3",
    partNumber: "A000066",
    brand: "Arduino",
    description:
      "A versatile ATmega328P development board for electronics projects, prototyping, and learning embedded programming.",
    category: "microcontrollers",
    price: 24.99,
    rating: 4.8,
    stock: "In stock",
    stockCount: 142,
    leadTime: "Ships in 1-2 business days",
    specs: [
      { label: "Microcontroller", value: "ATmega328P" },
      { label: "Operating voltage", value: "5V" },
      { label: "Input voltage", value: "7-12V" },
      { label: "Digital I/O pins", value: "14 (6 PWM)" },
      { label: "Analog input pins", value: "6" },
      { label: "Flash memory", value: "32 KB" },
      { label: "SRAM", value: "2 KB" },
      { label: "Clock speed", value: "16 MHz" },
    ],
    tiers: [
      { qty: "1-9", price: 24.99 },
      { qty: "10-49", price: 22.49 },
      { qty: "50-99", price: 19.99 },
      { qty: "100+", price: 17.49 },
    ],
    compatibility: ["Arduino Uno R3", "Arduino Uno R2", "Genuino Uno"],
    images: ["/51KuwK+TZVL_.jpg"],
    createdAt: "2026-11-12",
    isBestSeller: true,
  },
  {
    id: 2,
    slug: "resistor-10k",
    name: "10kΩ Resistor Pack (100 pieces)",
    partNumber: "RES-10K-100",
    brand: "VOLTCORE",
    description:
      "A pack of 100 10kΩ carbon film resistors with ±5% tolerance for prototyping and repairs.",
    category: "resistors",
    price: 4.5,
    rating: 4.6,
    stock: "In stock",
    stockCount: 580,
    leadTime: "Ships in 1-2 business days",
    specs: [
      { label: "Resistance", value: "10kΩ" },
      { label: "Tolerance", value: "±5%" },
      { label: "Power rating", value: "1/4W" },
      { label: "Type", value: "Carbon film" },
      { label: "Quantity", value: "100 pieces" },
    ],
    tiers: [
      { qty: "1-9", price: 4.5 },
      { qty: "10-49", price: 4.05 },
      { qty: "50-99", price: 3.6 },
      { qty: "100+", price: 3.15 },
    ],
    compatibility: [],
    images: ["/51KuwK+TZVL_.jpg"],
    createdAt: "2026-10-20",
    isBestSeller: true,
  },
  {
    id: 3,
    slug: "usbc-cable",
    name: "USB-C Cable 1m",
    partNumber: "CBL-USBC-1M",
    brand: "VOLTCORE",
    description:
      "A durable 1-meter USB-C cable for charging and data transfer with compatible development boards and devices.",
    category: "cables",
    price: 6.99,
    rating: 4.7,
    stock: "In stock",
    stockCount: 96,
    leadTime: "Ships in 1-2 business days",
    specs: [
      { label: "Connector", value: "USB-C to USB-A" },
      { label: "Length", value: "1 meter" },
      { label: "Use", value: "Charging and data transfer" },
    ],
    tiers: [
      { qty: "1-9", price: 6.99 },
      { qty: "10-49", price: 6.25 },
      { qty: "50+", price: 5.6 },
    ],
    compatibility: ["Arduino Uno R3", "Raspberry Pi Pico"],
    images: ["/51KuwK+TZVL_.jpg"],
    createdAt: "2026-12-02",
    isBestSeller: true,
  },
  {
    id: 4,
    slug: "dht22",
    name: "DHT22 Temperature & Humidity Sensor",
    partNumber: "DHT22-AM2302",
    brand: "Aosong",
    description:
      "A digital sensor module for measuring ambient temperature and relative humidity in projects and monitoring systems.",
    category: "sensors",
    price: 9.99,
    rating: 4.5,
    stock: "In stock",
    stockCount: 74,
    leadTime: "Ships in 1-2 business days",
    specs: [
      { label: "Temperature range", value: "-40 to 80°C" },
      { label: "Humidity range", value: "0-100% RH" },
      { label: "Interface", value: "Digital, single-wire" },
      { label: "Supply voltage", value: "3.3-5V" },
    ],
    tiers: [
      { qty: "1-9", price: 9.99 },
      { qty: "10-49", price: 8.99 },
      { qty: "50+", price: 7.99 },
    ],
    compatibility: ["Arduino Uno R3", "ESP32", "Raspberry Pi Pico"],
    images: ["/51KuwK+TZVL_.jpg"],
    createdAt: "2026-12-01",
    isBestSeller: true,
  },
  {
    id: 5,
    slug: "breadboard-830",
    name: "830-Point Solderless Breadboard",
    partNumber: "BB-830-WHT",
    brand: "VOLTCORE",
    description:
      "A reusable 830-point solderless breadboard with power rails for quick, tool-free circuit prototyping.",
    category: "tools",
    price: 5.49,
    rating: 4.4,
    stock: "In stock",
    stockCount: 121,
    leadTime: "Ships in 1-2 business days",
    specs: [
      { label: "Tie points", value: "830" },
      { label: "Terminal strips", value: "630" },
      { label: "Power rails", value: "200" },
      { label: "Pitch", value: "2.54 mm" },
    ],
    tiers: [
      { qty: "1-9", price: 5.49 },
      { qty: "10-49", price: 4.95 },
      { qty: "50+", price: 4.4 },
    ],
    compatibility: ["Jumper wires", "Arduino Uno R3"],
    images: ["/51KuwK+TZVL_.jpg"],
    createdAt: "2026-11-25",
    isBestSeller: true,
  },
  {
    id: 6,
    slug: "led-pack",
    name: "Assorted LED Pack (100 pieces)",
    partNumber: "LED-MIX-100",
    brand: "VOLTCORE",
    description:
      "A mixed-color assortment of 5 mm LEDs for indicators, experiments, and electronics projects.",
    category: "components",
    price: 3.99,
    rating: 4.3,
    stock: "In stock",
    stockCount: 210,
    leadTime: "Ships in 1-2 business days",
    specs: [
      { label: "Package quantity", value: "100 LEDs" },
      { label: "Diameter", value: "5 mm" },
      { label: "Colors", value: "Red, green, blue, yellow, white" },
    ],
    tiers: [
      { qty: "1-9", price: 3.99 },
      { qty: "10-49", price: 3.59 },
      { qty: "50+", price: 3.19 },
    ],
    compatibility: ["830-point breadboard", "Arduino Uno R3"],
    images: ["/51KuwK+TZVL_.jpg"],
    createdAt: "2026-11-18",
    isBestSeller: false,
  },
  {
    id: 7,
    slug: "esp32-devkit-v1",
    name: "ESP32 DevKit V1",
    partNumber: "ESP32-DEVKIT-V1",
    brand: "Espressif",
    description:
      "A Wi-Fi and Bluetooth enabled development board for connected devices and embedded projects.",
    category: "microcontrollers",
    price: 12.99,
    rating: 4.8,
    stock: "In stock",
    stockCount: 63,
    leadTime: "Ships in 1-2 business days",
    specs: [
      { label: "Processor", value: "Dual-core Xtensa LX6" },
      { label: "Wireless", value: "2.4 GHz Wi-Fi and Bluetooth" },
      { label: "Operating voltage", value: "3.3V" },
      { label: "USB interface", value: "Micro USB" },
    ],
    tiers: [
      { qty: "1-9", price: 12.99 },
      { qty: "10-49", price: 11.69 },
      { qty: "50+", price: 10.39 },
    ],
    compatibility: ["Arduino IDE", "ESP-IDF"],
    images: ["/51KuwK+TZVL_.jpg"],
    createdAt: "2026-12-03",
    isBestSeller: false,
  },
  {
    id: 8,
    slug: "jumper-wire-kit",
    name: "Jumper Wire Kit (120 pieces)",
    partNumber: "JW-MIX-120",
    brand: "VOLTCORE",
    description:
      "A mixed-length set of male-to-male, male-to-female, and female-to-female jumper wires for prototyping.",
    category: "tools",
    price: 7.49,
    rating: 4.5,
    stock: "In stock",
    stockCount: 88,
    leadTime: "Ships in 1-2 business days",
    specs: [
      { label: "Quantity", value: "120 wires" },
      { label: "Wire types", value: "Male-male, male-female, female-female" },
      { label: "Pitch", value: "2.54 mm" },
    ],
    tiers: [
      { qty: "1-9", price: 7.49 },
      { qty: "10-49", price: 6.74 },
      { qty: "50+", price: 5.99 },
    ],
    compatibility: [
      "830-point breadboard",
      "Arduino Uno R3",
      "ESP32 DevKit V1",
    ],
    images: ["/51KuwK+TZVL_.jpg"],
    createdAt: "2026-12-04",
    isBestSeller: false,
  },
  {
    id: 9,
    slug: "raspberry-pi-pico-w",
    name: "Raspberry Pi Pico W",
    partNumber: "SC0918",
    brand: "Raspberry Pi",
    description:
      "A compact RP2040 microcontroller board with built-in wireless networking for connected projects.",
    category: "microcontrollers",
    price: 8.99,
    rating: 4.8,
    stock: "In stock",
    stockCount: 52,
    leadTime: "Ships in 1-2 business days",
    specs: [
      { label: "Processor", value: "Dual-core RP2040" },
      { label: "Wireless", value: "2.4 GHz Wi-Fi and Bluetooth 5.2" },
      { label: "Operating voltage", value: "3.3V" },
      { label: "Flash memory", value: "2 MB" },
    ],
    tiers: [
      { qty: "1-9", price: 8.99 },
      { qty: "10-49", price: 8.09 },
      { qty: "50+", price: 7.19 },
    ],
    compatibility: ["MicroPython", "Pico SDK", "Arduino IDE"],
    images: ["/51KuwK+TZVL_.jpg"],
    createdAt: "2026-12-04",
    isBestSeller: true,
  },
  {
    id: 10,
    slug: "capacitor-kit-500",
    name: "Ceramic Capacitor Kit (500 pieces)",
    partNumber: "CAP-CER-500",
    brand: "VOLTCORE",
    description:
      "A sorted assortment of common ceramic capacitor values for circuit prototyping and repair work.",
    category: "capacitors",
    price: 11.5,
    rating: 4.5,
    stock: "In stock",
    stockCount: 37,
    leadTime: "Ships in 1-2 business days",
    specs: [
      { label: "Quantity", value: "500 capacitors" },
      { label: "Values", value: "10pF to 10µF assortment" },
      { label: "Type", value: "Radial ceramic" },
    ],
    tiers: [
      { qty: "1-9", price: 11.5 },
      { qty: "10-49", price: 10.35 },
      { qty: "50+", price: 9.2 },
    ],
    compatibility: ["830-point breadboard"],
    images: ["/51KuwK+TZVL_.jpg"],
    createdAt: "2026-12-04",
    isBestSeller: false,
  },
  {
    id: 11,
    slug: "jumper-wire-male-female",
    name: "Male-to-Female Jumper Wires (40 pieces)",
    partNumber: "JW-MF-40",
    brand: "VOLTCORE",
    description:
      "Flexible male-to-female jumper wires for connecting modules, sensors, and breadboards.",
    category: "tools",
    price: 3.49,
    rating: 4.4,
    stock: "In stock",
    stockCount: 164,
    leadTime: "Ships in 1-2 business days",
    specs: [
      { label: "Quantity", value: "40 wires" },
      { label: "Length", value: "20 cm" },
      { label: "Pitch", value: "2.54 mm" },
    ],
    tiers: [
      { qty: "1-9", price: 3.49 },
      { qty: "10-49", price: 3.14 },
      { qty: "50+", price: 2.79 },
    ],
    compatibility: [
      "830-point breadboard",
      "Arduino Uno R3",
      "ESP32 DevKit V1",
    ],
    images: ["/51KuwK+TZVL_.jpg"],
    createdAt: "2026-12-03",
    isBestSeller: false,
  },
  {
    id: 12,
    slug: "hc-sr04-ultrasonic-sensor",
    name: "HC-SR04 Ultrasonic Distance Sensor",
    partNumber: "HC-SR04",
    brand: "VOLTCORE",
    description:
      "An ultrasonic module for measuring distance in robotics, ranging, and obstacle detection projects.",
    category: "sensors",
    price: 4.99,
    rating: 4.3,
    stock: "In stock",
    stockCount: 91,
    leadTime: "Ships in 1-2 business days",
    specs: [
      { label: "Measurement range", value: "2-400 cm" },
      { label: "Accuracy", value: "Up to 3 mm" },
      { label: "Operating voltage", value: "5V" },
      { label: "Interface", value: "Trigger and echo" },
    ],
    tiers: [
      { qty: "1-9", price: 4.99 },
      { qty: "10-49", price: 4.49 },
      { qty: "50+", price: 3.99 },
    ],
    compatibility: ["Arduino Uno R3", "ESP32 DevKit V1"],
    images: ["/51KuwK+TZVL_.jpg"],
    createdAt: "2026-12-02",
    isBestSeller: true,
  },
  {
    id: 13,
    slug: "sg90-micro-servo",
    name: "SG90 9g Micro Servo Motor",
    partNumber: "SG90-9G",
    brand: "TowerPro",
    description:
      "A lightweight positional servo for small robotics, model mechanisms, and classroom projects.",
    category: "components",
    price: 5.99,
    rating: 4.6,
    stock: "In stock",
    stockCount: 68,
    leadTime: "Ships in 1-2 business days",
    specs: [
      { label: "Weight", value: "9 g" },
      { label: "Rotation", value: "0-180°" },
      { label: "Operating voltage", value: "4.8-6V" },
      { label: "Connector", value: "3-pin servo plug" },
    ],
    tiers: [
      { qty: "1-9", price: 5.99 },
      { qty: "10-49", price: 5.39 },
      { qty: "50+", price: 4.79 },
    ],
    compatibility: ["Arduino Uno R3", "Raspberry Pi Pico W"],
    images: ["/51KuwK+TZVL_.jpg"],
    createdAt: "2026-12-01",
    isBestSeller: false,
  },
  {
    id: 14,
    slug: "tactile-switch-kit",
    name: "Tactile Push Button Switch Kit (20 pieces)",
    partNumber: "SW-TACT-20",
    brand: "VOLTCORE",
    description:
      "A set of momentary tactile push buttons for input controls, reset switches, and breadboard projects.",
    category: "components",
    price: 2.49,
    rating: 4.2,
    stock: "In stock",
    stockCount: 245,
    leadTime: "Ships in 1-2 business days",
    specs: [
      { label: "Quantity", value: "20 switches" },
      { label: "Actuation", value: "Momentary, normally open" },
      { label: "Mounting", value: "Through-hole" },
    ],
    tiers: [
      { qty: "1-9", price: 2.49 },
      { qty: "10-49", price: 2.24 },
      { qty: "50+", price: 1.99 },
    ],
    compatibility: ["830-point breadboard"],
    images: ["/51KuwK+TZVL_.jpg"],
    createdAt: "2026-11-30",
    isBestSeller: true,
  },
  {
    id: 15,
    slug: "lm2596-buck-converter",
    name: "LM2596 Adjustable Buck Converter",
    partNumber: "LM2596-ADJ",
    brand: "VOLTCORE",
    description:
      "An adjustable step-down power module for converting higher DC input voltage to a regulated lower output.",
    category: "components",
    price: 6.49,
    rating: 4.5,
    stock: "In stock",
    stockCount: 44,
    leadTime: "Ships in 1-2 business days",
    specs: [
      { label: "Input voltage", value: "4-40V DC" },
      { label: "Output voltage", value: "1.25-37V DC, adjustable" },
      { label: "Maximum current", value: "3A (with cooling)" },
      { label: "Conversion", value: "Step-down (buck)" },
    ],
    tiers: [
      { qty: "1-9", price: 6.49 },
      { qty: "10-49", price: 5.84 },
      { qty: "50+", price: 5.19 },
    ],
    compatibility: ["12V DC supplies", "Arduino projects"],
    images: ["/51KuwK+TZVL_.jpg"],
    createdAt: "2026-11-29",
    isBestSeller: false,
  },
  {
    id: 16,
    slug: "solderless-breadboard-mini",
    name: "Mini Solderless Breadboard",
    partNumber: "BB-MINI-170",
    brand: "VOLTCORE",
    description:
      "A compact 170-point breadboard for small circuits, portable prototypes, and quick sensor tests.",
    category: "tools",
    price: 2.99,
    rating: 4.1,
    stock: "In stock",
    stockCount: 133,
    leadTime: "Ships in 1-2 business days",
    specs: [
      { label: "Tie points", value: "170" },
      { label: "Terminal strips", value: "170" },
      { label: "Pitch", value: "2.54 mm" },
    ],
    tiers: [
      { qty: "1-9", price: 2.99 },
      { qty: "10-49", price: 2.69 },
      { qty: "50+", price: 2.39 },
    ],
    compatibility: ["Jumper wires", "Raspberry Pi Pico W"],
    images: ["/51KuwK+TZVL_.jpg"],
    createdAt: "2026-11-28",
    isBestSeller: false,
  },
  {
    id: 17,
    slug: "ds18b20-waterproof-probe",
    name: "DS18B20 Waterproof Temperature Probe",
    partNumber: "DS18B20-WP",
    brand: "VOLTCORE",
    description:
      "A sealed digital temperature probe for liquid, outdoor, and other moisture-prone measurements.",
    category: "sensors",
    price: 7.99,
    rating: 4.6,
    stock: "In stock",
    stockCount: 57,
    leadTime: "Ships in 1-2 business days",
    specs: [
      { label: "Temperature range", value: "-55 to 125°C" },
      { label: "Accuracy", value: "±0.5°C (typical)" },
      { label: "Interface", value: "1-Wire digital" },
      { label: "Probe cable", value: "1 meter" },
    ],
    tiers: [
      { qty: "1-9", price: 7.99 },
      { qty: "10-49", price: 7.19 },
      { qty: "50+", price: 6.39 },
    ],
    compatibility: ["Arduino Uno R3", "ESP32 DevKit V1", "Raspberry Pi Pico W"],
    images: ["/51KuwK+TZVL_.jpg"],
    createdAt: "2026-11-27",
    isBestSeller: false,
  },
  {
    id: 18,
    slug: "dupont-connector-kit",
    name: "Dupont Connector Housing Kit",
    partNumber: "CON-DUPONT-120",
    brand: "VOLTCORE",
    description:
      "A connector set with crimp pins and housings for making custom jumper leads and cable assemblies.",
    category: "connectors",
    price: 8.49,
    rating: 4.3,
    stock: "In stock",
    stockCount: 32,
    leadTime: "Ships in 1-2 business days",
    specs: [
      { label: "Connector pitch", value: "2.54 mm" },
      { label: "Pin types", value: "Male and female crimp pins" },
      { label: "Housing sizes", value: "1-6 positions" },
    ],
    tiers: [
      { qty: "1-9", price: 8.49 },
      { qty: "10-49", price: 7.64 },
      { qty: "50+", price: 6.79 },
    ],
    compatibility: ["Breadboards", "Arduino Uno R3", "ESP32 DevKit V1"],
    images: ["/51KuwK+TZVL_.jpg"],
    createdAt: "2026-11-26",
    isBestSeller: false,
  },
];
export const categories = new Set(
  productCatalog.map((product) => product.category),
).add("All");

export const products: Product[] = productCatalog.map((product) => ({
  ...product,
  href: `/products/${product.slug}`,
}));

export const bestSellingProducts = products
  .filter((product) => product.isBestSeller)
  .splice(0, 8);

export const latestProducts = [...products]
  .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  .slice(0, 6);

export const getProductBySlug = (slug: string): Product | null => {
  const product = productCatalog.find(
    (p) => p.slug.toLowerCase() === slug.toLowerCase(),
  );
  return product ? { ...product, href: `/products/${product.slug}` } : null;
};
export type ProductResponse = {
  products: Product[];
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  totalProducts: number;
  totalPages: number;
  currentPage: number;
};
export const getProducts = (
  category: string = "All",
  sort: string = "latest",
  search: string = "",
  page: number = 1,
  limit: number = 8,
): ProductResponse => {
  let filteredProducts = [...products];
  const normalizedCategory = category.toLowerCase();
  const normalizedSearch = search.trim().toLowerCase();

  if (normalizedCategory !== "all") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category.toLowerCase() === normalizedCategory,
    );
  }

  if (normalizedSearch) {
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.description.toLowerCase().includes(normalizedSearch) ||
        product.category.toLowerCase().includes(normalizedSearch) ||
        product.partNumber.toLowerCase().includes(normalizedSearch) ||
        product.brand.toLowerCase().includes(normalizedSearch),
    );
  }

  switch (sort) {
    case "price-asc":
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case "rating":
    case "rating-desc":
      filteredProducts.sort((a, b) => b.rating - a.rating);
      break;
    case "latest":
    case "newest":
      filteredProducts.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      break;
  }

  const safePage = Number.isFinite(page) ? Math.max(1, Math.floor(page)) : 1;
  const safeLimit = Number.isFinite(limit)
    ? Math.max(1, Math.floor(limit))
    : 8;
  const totalProducts = filteredProducts.length;
  const totalPages = Math.max(1, Math.ceil(totalProducts / safeLimit));
  const currentPage = Math.min(safePage, totalPages);
  const startIndex = (currentPage - 1) * safeLimit;
  const endIndex = startIndex + safeLimit;

  return {
    products: filteredProducts.slice(startIndex, endIndex),
    hasNextPage: currentPage < totalPages,
    hasPreviousPage: currentPage > 1,
    totalProducts,
    totalPages,
    currentPage,
  };
};
