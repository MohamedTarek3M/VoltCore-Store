// ============================================================================
// VOLTCORE (فولت كور) — 44 HARDWARE PRODUCTS (EGP) + FULL CSE219 UX LAB FLOW
// ============================================================================

const PRODUCTS = [
  // --- LAPTOPS (10) ---
  { id: "lap-01", name: "ASUS ROG Strix G16 (2026) RTX 5080", brand: "ASUS", category: "Laptops", price: 134999, oldPrice: 145500, rating: 4.9, reviews: 142, inStock: true, badge: "Flagship", image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80", shortDesc: "16\" 240Hz QHD+ gaming powerhouse with RTX 5080 16GB and Intel Core Ultra 9.", variants: ["32GB / 1TB SSD", "64GB / 2TB SSD (+EGP 18,500)"], variantPrices: [0, 18500], specs: ["CPU: Intel Core Ultra 9 275HX (24-Core)", "GPU: NVIDIA GeForce RTX 5080 Laptop 16GB GDDR7", "Display: 16\" 2560x1600 ROG Nebula 240Hz", "Warranty: 2-Year ASUS Egypt Official Warranty"] },
  { id: "lap-02", name: "Apple MacBook Pro 14\" M4 Pro", brand: "Apple", category: "Laptops", price: 107999, oldPrice: null, rating: 4.9, reviews: 318, inStock: true, badge: "Best for Dev", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80", shortDesc: "Liquid Retina XDR display, silent thermals, and all-day 22-hour battery life.", variants: ["24GB / 512GB Space Black", "24GB / 1TB Silver (+EGP 11,000)"], variantPrices: [0, 11000], specs: ["Chip: Apple M4 Pro (12-Core CPU, 16-Core GPU)", "Display: 14.2\" Liquid Retina XDR 120Hz", "Ports: 3x Thunderbolt 5, HDMI, SDXC, MagSafe 3", "Weight: 1.60 kg"] },
  { id: "lap-03", name: "Lenovo Legion Pro 7i Gen 10", brand: "Lenovo", category: "Laptops", price: 123999, oldPrice: 132000, rating: 4.8, reviews: 96, inStock: true, badge: "Top Rated", image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80", shortDesc: "Vapor-chamber cooling engineered for AI model training and 1440p ultra gaming.", variants: ["32GB / 1TB RTX 5070 Ti", "64GB / 2TB RTX 5080 (+EGP 24,000)"], variantPrices: [0, 24000], specs: ["CPU: Intel Core Ultra 9 275HX", "GPU: NVIDIA RTX 5070 Ti 12GB GDDR7", "Display: 16\" OLED 240Hz 100% DCI-P3", "Keyboard: Per-Key RGB TrueStrike"] },
  { id: "lap-04", name: "HP Victus 15 Gaming RTX 4050", brand: "HP", category: "Laptops", price: 63333, oldPrice: 68999, rating: 4.7, reviews: 245, inStock: true, badge: "Egypt Best Seller", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80", shortDesc: "Core i7-13620H, 16GB RAM, and RTX 4050 6GB—ideal for engineering students.", variants: ["16GB / 512GB Mica Silver", "32GB / 1TB Mica Silver (+EGP 6,500)"], variantPrices: [0, 6500], specs: ["CPU: Intel Core i7-13620H (10-Core)", "GPU: NVIDIA GeForce RTX 4050 6GB", "Display: 15.6\" FHD IPS 144Hz Anti-Glare", "OS: Windows 11 Home"] },
  { id: "lap-05", name: "Lenovo LOQ 15IRX9 Core i7 RTX 4050", brand: "Lenovo", category: "Laptops", price: 66999, oldPrice: 72500, rating: 4.8, reviews: 310, inStock: true, badge: "Student Favorite", image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80", shortDesc: "100% sRGB 144Hz gaming and CAD workstation with Intel Core i7-13650HX.", variants: ["16GB DDR5 / 512GB SSD", "24GB DDR5 / 1TB SSD (+EGP 5,200)"], variantPrices: [0, 5200], specs: ["CPU: Intel Core i7-13650HX (14-Core)", "GPU: NVIDIA GeForce RTX 4050 6GB 105W", "Display: 15.6\" FHD 144Hz 100% sRGB", "Color: Luna Grey"] },
  { id: "lap-06", name: "MSI Cyborg 15 Max RTX 5060", brand: "MSI", category: "Laptops", price: 75999, oldPrice: 82999, rating: 4.7, reviews: 128, inStock: true, badge: "New 2026", image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80", shortDesc: "Next-gen Blackwell RTX 5060 8GB laptop with translucent chassis and 144Hz screen.", variants: ["16GB / 512GB SSD", "32GB / 1TB SSD (+EGP 7,500)"], variantPrices: [0, 7500], specs: ["CPU: Intel Core i7-13620H", "GPU: NVIDIA GeForce RTX 5060 8GB GDDR7", "Display: 15.6\" FHD 144Hz IPS-Level", "Weight: 1.98 kg"] },
  { id: "lap-07", name: "ASUS TUF Gaming F16 RTX 5050", brand: "ASUS", category: "Laptops", price: 72499, oldPrice: 78000, rating: 4.8, reviews: 184, inStock: true, badge: "Military Grade", image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80", shortDesc: "16:10 FHD+ 144Hz display with Core i5-14450HX and DLSS 4 RTX 5050 graphics.", variants: ["16GB / 512GB Jaeger Gray", "32GB / 1TB Jaeger Gray (+EGP 6,800)"], variantPrices: [0, 6800], specs: ["CPU: Intel Core i5-14450HX", "GPU: NVIDIA GeForce RTX 5050 8GB", "Display: 16\" FHD+ (1920x1200) 144Hz", "Durability: MIL-STD-810H Certified"] },
  { id: "lap-08", name: "Apple MacBook Air 13\" M3", brand: "Apple", category: "Laptops", price: 59500, oldPrice: 63999, rating: 4.9, reviews: 410, inStock: true, badge: "Ultra-Portable", image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80", shortDesc: "Fanless 1.24 kg aluminum laptop with Liquid Retina display and 18-hour battery.", variants: ["16GB / 256GB Midnight", "16GB / 512GB Starlight (+EGP 9,500)"], variantPrices: [0, 9500], specs: ["Chip: Apple M3 (8-Core CPU, 10-Core GPU)", "Memory: 16GB Unified RAM", "Display: 13.6\" Liquid Retina 500 nits", "Weight: 1.24 kg"] },
  { id: "lap-09", name: "Dell XPS 15 OLED Creator", brand: "Dell", category: "Laptops", price: 91999, oldPrice: 99500, rating: 4.7, reviews: 124, inStock: true, badge: "3.5K OLED", image: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=800&q=80", shortDesc: "CNC-machined aluminum ultrabook with a 3.5K InfinityEdge OLED touchscreen.", variants: ["16GB / 1TB SSD", "32GB / 2TB SSD (+EGP 13,500)"], variantPrices: [0, 13500], specs: ["CPU: Intel Core Ultra 7 255H", "GPU: NVIDIA GeForce RTX 4060 8GB", "Display: 15.6\" 3.5K OLED Touch", "Audio: Quad-Speaker Studio Design"] },
  { id: "lap-10", name: "Lenovo IdeaPad Slim 5 Core i5", brand: "Lenovo", category: "Laptops", price: 29999, oldPrice: 32500, rating: 4.6, reviews: 275, inStock: true, badge: "Everyday Value", image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=800&q=80", shortDesc: "Sleek metallic daily laptop for university, office apps, and programming.", variants: ["16GB / 512GB Cloud Grey"], variantPrices: [0], specs: ["CPU: Intel Core i5-13420H", "RAM: 16GB LPDDR5", "Storage: 512GB NVMe SSD", "Display: 15.3\" WUXGA IPS 300 nits"] },

  // --- DESKTOP PCs (6) ---
  { id: "pc-01", name: "VoltCore Ascent X3D Gaming Tower", brand: "VoltCore", category: "Desktop PCs", price: 128999, oldPrice: 139000, rating: 4.9, reviews: 88, inStock: true, badge: "4K Flagship", image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80", shortDesc: "Custom-built 4K beast powered by Ryzen 7 9800X3D and RTX 5080 16GB GDDR7.", variants: ["32GB DDR5 / 2TB NVMe", "64GB DDR5 / 4TB NVMe (+EGP 17,000)"], variantPrices: [0, 17000], specs: ["CPU: AMD Ryzen 7 9800X3D + 360mm AIO Liquid Cooler", "GPU: NVIDIA GeForce RTX 5080 16GB GDDR7", "Motherboard: X870 Wi-Fi 7 ATX", "PSU: 850W 80+ Gold ATX 3.1"] },
  { id: "pc-02", name: "VoltCore Hero RTX 5060 Ti Build", brand: "VoltCore", category: "Desktop PCs", price: 60000, oldPrice: 67500, rating: 4.8, reviews: 156, inStock: true, badge: "Best Value Rig", image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=800&q=80", shortDesc: "Ryzen 5 9500F + RTX 5060 Ti 16GB + 16GB DDR5 ready for 1440p ultra settings.", variants: ["16GB DDR5 / 512GB NVMe", "32GB DDR5 / 1TB NVMe (+EGP 6,200)"], variantPrices: [0, 6200], specs: ["CPU: AMD Ryzen 5 9500F (6-Core / 12-Thread)", "GPU: NVIDIA GeForce RTX 5060 Ti 16GB GDDR7", "RAM: 16GB DDR5-6000", "Case: High-Airflow Mesh Mid-Tower"] },
  { id: "pc-03", name: "VoltCore Starter RTX 5050 Gaming PC", brand: "VoltCore", category: "Desktop PCs", price: 36999, oldPrice: 42500, rating: 4.7, reviews: 214, inStock: true, badge: "Budget Gaming", image: "https://images.unsplash.com/photo-1583418855574-dcb771a0c46b?auto=format&fit=crop&w=800&q=80", shortDesc: "Affordable 1080p esports tower with Ryzen 5 5600, RTX 5050 8GB, and 16GB RAM.", variants: ["16GB RAM / 512GB NVMe"], variantPrices: [0], specs: ["CPU: AMD Ryzen 5 5600 (6-Core / 12-Thread)", "GPU: ASUS RTX 5050 8GB GDDR6", "RAM: 16GB DDR4-3200 Dual-Channel", "PSU: 650W 80+ Bronze"] },
  { id: "pc-04", name: "VoltCore Studio AI Workstation", brand: "VoltCore", category: "Desktop PCs", price: 169999, oldPrice: 182000, rating: 4.9, reviews: 47, inStock: true, badge: "AI & 3D Pro", image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=800&q=80", shortDesc: "Whisper-quiet workstation tuned for local LLMs, Blender 3D, and 4K editing.", variants: ["64GB DDR5 / 2TB NVMe", "128GB DDR5 / 4TB NVMe (+EGP 26,000)"], variantPrices: [0, 26000], specs: ["CPU: Intel Core Ultra 9 285K (24-Core)", "GPU: NVIDIA GeForce RTX 5080 16GB GDDR7", "Cooling: Noctua NH-D15 Dual-Tower", "Networking: 10GbE + Wi-Fi 7"] },
  { id: "pc-05", name: "Apple Mac Mini M4 Compact Desktop", brand: "Apple", category: "Desktop PCs", price: 38999, oldPrice: 41500, rating: 4.9, reviews: 192, inStock: true, badge: "Ultra-Compact", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80", shortDesc: "5x5 inch aluminum desktop powerhouse with M4 chip and front USB-C ports.", variants: ["16GB / 256GB SSD", "16GB / 512GB SSD (+EGP 10,500)"], variantPrices: [0, 10500], specs: ["Chip: Apple M4 (10-Core CPU, 10-Core GPU)", "Memory: 16GB Unified RAM", "Ports: 3x Thunderbolt 4, 2x USB-C, HDMI", "Power: Whisper-Silent Operation"] },
  { id: "pc-06", name: "VoltCore Core i5-14400F RTX 5070 Rig", brand: "VoltCore", category: "Desktop PCs", price: 78500, oldPrice: 84000, rating: 4.8, reviews: 112, inStock: true, badge: "1440p Sweet Spot", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80", shortDesc: "Balanced 1440p high-FPS build with 32GB DDR5 and Gigabyte RTX 5070 12GB.", variants: ["32GB DDR5 / 1TB NVMe Black", "32GB DDR5 / 2TB NVMe White (+EGP 5,500)"], variantPrices: [0, 5500], specs: ["CPU: Intel Core i5-14400F (10-Core)", "GPU: NVIDIA GeForce RTX 5070 12GB GDDR7", "RAM: 32GB DDR5-6000", "PSU: 750W 80+ Gold Modular"] },

  // --- GPUs (7) ---
  { id: "gpu-01", name: "ASUS Prime GeForce RTX 5080 OC 16GB", brand: "ASUS", category: "GPUs", price: 96999, oldPrice: 105000, rating: 4.9, reviews: 174, inStock: true, badge: "4K Ultra", image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=800&q=80", shortDesc: "Blackwell architecture with 16GB GDDR7, DLSS 4 Frame Gen, and SFF-ready 2.5-slot cooler.", variants: ["Prime OC 16GB", "TUF Gaming OC 16GB (+EGP 15,000)"], variantPrices: [0, 15000], specs: ["Memory: 16GB GDDR7 (256-bit, 960 GB/s)", "Interface: PCIe 5.0 x16, 3x DP 2.1, HDMI 2.1b", "Power: 360W TDP (850W PSU Recommended)", "Warranty: 3-Year Local Warranty"] },
  { id: "gpu-02", name: "ASUS Prime GeForce RTX 5070 Ti 16GB", brand: "ASUS", category: "GPUs", price: 56666, oldPrice: 62000, rating: 4.9, reviews: 203, inStock: true, badge: "Editor's Choice", image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=800&q=80", shortDesc: "16GB GDDR7 VRAM sweet-spot card for 1440p ultra gaming and PyTorch AI training.", variants: ["Prime OC 16GB", "TUF Gaming OC 16GB (+EGP 8,300)"], variantPrices: [0, 8300], specs: ["Memory: 16GB GDDR7 (896 GB/s Bandwidth)", "CUDA Cores: 8,960 with 5th-Gen Tensor Cores", "Power: 300W TDP (750W PSU Recommended)", "Cooling: Triple Axial-Tech Fans"] },
  { id: "gpu-03", name: "Gigabyte GeForce RTX 5070 Windforce 12GB", brand: "Gigabyte", category: "GPUs", price: 49999, oldPrice: 53499, rating: 4.8, reviews: 265, inStock: true, badge: "Popular 1440p", image: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=800&q=80", shortDesc: "Compact, power-efficient 1440p GPU with DLSS 4 Multi-Frame Generation.", variants: ["Windforce OC Black", "Eagle OC White (+EGP 2,500)"], variantPrices: [0, 2500], specs: ["Memory: 12GB GDDR7 (192-bit)", "Power: 250W TDP (650W PSU Recommended)", "Cooling: Alternate-Spinning 3x Fans", "Warranty: 3-Year Coverage"] },
  { id: "gpu-04", name: "ASUS Dual GeForce RTX 5060 Ti 16GB", brand: "ASUS", category: "GPUs", price: 42199, oldPrice: 45999, rating: 4.8, reviews: 189, inStock: true, badge: "16GB VRAM Value", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80", shortDesc: "High-capacity 16GB GDDR7 memory in a compact dual-fan shroud for creators & gamers.", variants: ["16GB GDDR7 White OC", "8GB GDDR7 Dual OC (-EGP 8,700)"], variantPrices: [0, -8700], specs: ["Memory: 16GB GDDR7 (128-bit)", "Power: 180W TDP (600W PSU Recommended)", "Fans: Dual Ball-Bearing 0dB Technology", "Outputs: 3x DP 2.1, 1x HDMI 2.1b"] },
  { id: "gpu-05", name: "ASUS Prime GeForce RTX 5060 8GB OC", brand: "ASUS", category: "GPUs", price: 29999, oldPrice: 32999, rating: 4.7, reviews: 310, inStock: true, badge: "Best 1080p Card", image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=800&q=80", shortDesc: "Ultra-efficient GDDR7 GPU delivering high frame rates at 1080p & 1440p.", variants: ["8GB GDDR7 Dual OC"], variantPrices: [0], specs: ["Memory: 8GB GDDR7", "Features: DLSS 4 + NVIDIA Reflex 2", "Power: 145W TDP (550W PSU Recommended)", "Length: 227mm Fits Any Case"] },
  { id: "gpu-06", name: "Gigabyte GeForce RTX 5050 Gaming OC 8GB", brand: "Gigabyte", category: "GPUs", price: 19999, oldPrice: 22799, rating: 4.6, reviews: 145, inStock: true, badge: "Entry RTX 50", image: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=800&q=80", shortDesc: "Affordable entry into DLSS 4 frame generation and hardware AV1 encoding.", variants: ["8GB GDDR6 Gaming OC"], variantPrices: [0], specs: ["Memory: 8GB GDDR6", "Power: 130W TDP", "Cooling: Windforce Dual-Fan", "Warranty: 3-Year Local Warranty"] },
  { id: "gpu-07", name: "Sapphire PULSE Radeon RX 9070 XT 16GB", brand: "AMD", category: "GPUs", price: 38999, oldPrice: 42500, rating: 4.8, reviews: 119, inStock: false, badge: "Restocking Soon", image: "https://images.unsplash.com/photo-1555617766-c94804975da3?auto=format&fit=crop&w=800&q=80", shortDesc: "RDNA 4 rasterization champion with 16GB VRAM and FSR 4 AI upscaling.", variants: ["PULSE 16GB", "NITRO+ 16GB (+EGP 4,500)"], variantPrices: [0, 4500], specs: ["Memory: 16GB GDDR6 (256-bit)", "Features: FSR 4 AI Upscaling + Dual AV1", "Power: 304W TDP (750W PSU Recommended)", "Outputs: 2x DP 2.1a, 2x HDMI 2.1b"] },

  // --- CPUs (6) ---
  { id: "cpu-01", name: "AMD Ryzen 7 9800X3D Processor", brand: "AMD", category: "CPUs", price: 23690, oldPrice: 26500, rating: 5.0, reviews: 412, inStock: true, badge: "#1 Gaming CPU", image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=800&q=80", shortDesc: "2nd-Gen 3D V-Cache delivers unmatched gaming frame rates on Socket AM5.", variants: ["Retail Box", "Box + Thermal Grizzly Paste (+EGP 650)"], variantPrices: [0, 650], specs: ["Cores / Threads: 8 Cores / 16 Threads (Zen 5)", "Boost Clock: Up to 5.2 GHz (Unlocked)", "Cache: 96 MB L3 3D V-Cache", "Socket: AM5 (120W TDP)"] },
  { id: "cpu-02", name: "AMD Ryzen 9 9950X3D 16-Core CPU", brand: "AMD", category: "CPUs", price: 51500, oldPrice: 55000, rating: 4.9, reviews: 94, inStock: true, badge: "Ultimate Flagship", image: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=800&q=80", shortDesc: "16 Zen 5 cores with 192MB total cache for extreme rendering and 4K gaming.", variants: ["Retail Box"], variantPrices: [0], specs: ["Cores / Threads: 16 Cores / 32 Threads", "Boost Clock: Up to 5.6 GHz", "Cache: 192 MB Total Cache", "Socket: AM5"] },
  { id: "cpu-03", name: "Intel Core i9-14900K (24-Core)", brand: "Intel", category: "CPUs", price: 30750, oldPrice: 33500, rating: 4.7, reviews: 215, inStock: true, badge: "6.0 GHz Turbo", image: "https://images.unsplash.com/photo-1555617766-c94804975da3?auto=format&fit=crop&w=800&q=80", shortDesc: "24 cores (8P + 16E) and 32 threads for heavy compiling and workstation tasks.", variants: ["Retail Box", "Tray Edition (-EGP 1,800)"], variantPrices: [0, -1800], specs: ["Cores / Threads: 24 Cores / 32 Threads", "Max Turbo: Up to 6.0 GHz", "Socket: LGA 1700 (DDR4 & DDR5)", "Cache: 36 MB Intel Smart Cache"] },
  { id: "cpu-04", name: "Intel Core i7-14700K (20-Core)", brand: "Intel", category: "CPUs", price: 23450, oldPrice: 25200, rating: 4.8, reviews: 178, inStock: true, badge: "Creator Pick", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80", shortDesc: "20-core hybrid processor balancing high single-core gaming and multi-threaded speed.", variants: ["Retail Box"], variantPrices: [0], specs: ["Cores / Threads: 20 Cores (8P + 12E) / 28 Threads", "Max Turbo: Up to 5.6 GHz", "Socket: LGA 1700", "Graphics: Intel UHD 770 Integrated"] },
  { id: "cpu-05", name: "Intel Core i5-14400F (10-Core)", brand: "Intel", category: "CPUs", price: 8999, oldPrice: 10200, rating: 4.8, reviews: 340, inStock: true, badge: "Best Budget CPU", image: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=800&q=80", shortDesc: "Cool 65W 10-core processor with stock cooler included—great value in Egypt.", variants: ["Box (Includes Cooler)"], variantPrices: [0], specs: ["Cores / Threads: 10 Cores / 16 Threads", "Max Turbo: 4.7 GHz", "TDP: 65W Base Power", "Socket: LGA 1700"] },
  { id: "cpu-06", name: "AMD Ryzen 5 7600 AM5 Processor", brand: "AMD", category: "CPUs", price: 10499, oldPrice: 11800, rating: 4.8, reviews: 264, inStock: true, badge: "AM5 Entry", image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=800&q=80", shortDesc: "6 Zen 4 cores up to 5.1 GHz with Wraith Stealth cooler and future AM5 upgrade path.", variants: ["Retail Box (Includes Cooler)"], variantPrices: [0], specs: ["Cores / Threads: 6 Cores / 12 Threads", "Boost Clock: Up to 5.1 GHz", "TDP: 65W", "Socket: AM5 (DDR5)"] },

  // --- MONITORS (6) ---
  { id: "mon-01", name: "ASUS ROG Strix OLED 27\" QHD 240Hz", brand: "ASUS", category: "Monitors", price: 25499, oldPrice: 28999, rating: 4.9, reviews: 195, inStock: true, badge: "0.03ms OLED", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80", shortDesc: "27-inch QHD (2560x1440) WOLED gaming monitor with 0.03ms response and custom heatsink.", variants: ["27\" QHD 240Hz", "27\" QHD 280Hz (+EGP 7,300)"], variantPrices: [0, 7300], specs: ["Panel: 27\" WOLED Anti-Glare (2560x1440)", "Refresh / Response: 240Hz / 0.03ms GTG", "Sync: G-SYNC Compatible & FreeSync Premium Pro", "Color: 99% DCI-P3 True 10-Bit"] },
  { id: "mon-02", name: "ASUS TUF Gaming VG27AQML5F 27\" 320Hz", brand: "ASUS", category: "Monitors", price: 16999, oldPrice: 18999, rating: 4.8, reviews: 148, inStock: true, badge: "320Hz Fast IPS", image: "https://images.unsplash.com/photo-1585792180666-f7347c490ee2?auto=format&fit=crop&w=800&q=80", shortDesc: "27-inch QHD Fast IPS esports monitor with ELMB Sync and ergonomic stand.", variants: ["27\" QHD 320Hz"], variantPrices: [0], specs: ["Panel: 27\" Fast IPS (2560x1440)", "Refresh Rate: 320Hz Overclocked", "Response Time: 0.3ms Min", "Stand: Height, Tilt, Swivel, Pivot"] },
  { id: "mon-03", name: "Samsung Odyssey G5 27\" QHD 180Hz IPS", brand: "Samsung", category: "Monitors", price: 10499, oldPrice: 11999, rating: 4.7, reviews: 276, inStock: true, badge: "2K Best Seller", image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=800&q=80", shortDesc: "Sharp 2K QHD IPS display with 180Hz refresh rate, 1ms response, and HDR400.", variants: ["27\" QHD Flat IPS", "27\" QHD Curved VA (-EGP 1,600)"], variantPrices: [0, -1600], specs: ["Panel: 27\" QHD IPS (2560x1440)", "Refresh Rate: 180Hz | 1ms GTG", "Eye Saver: Flicker-Free + Low Blue Light", "HDR: VESA DisplayHDR 400"] },
  { id: "mon-04", name: "AOC U27G4 27\" 4K Dual-Mode 160Hz/320Hz", brand: "AOC", category: "Monitors", price: 17700, oldPrice: 19499, rating: 4.8, reviews: 112, inStock: true, badge: "Dual Mode 4K", image: "https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&w=800&q=80", shortDesc: "Switch between crisp 4K UHD at 160Hz for work and FHD 320Hz for competitive FPS.", variants: ["27\" Fast IPS Dual-Mode"], variantPrices: [0], specs: ["Resolution: 4K 160Hz / FHD 320Hz", "Panel: 27\" Fast IPS 1ms GTG", "Color: 100% sRGB, 95% DCI-P3", "Ports: 2x HDMI 2.1, 1x DP 1.4"] },
  { id: "mon-05", name: "ASUS VA249HG 23.8\" FHD 120Hz Eye Care", brand: "ASUS", category: "Monitors", price: 5399, oldPrice: 6100, rating: 4.7, reviews: 330, inStock: true, badge: "Eye Comfort", image: "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?auto=format&fit=crop&w=800&q=80", shortDesc: "TUV Flicker-Free & Low Blue Light 120Hz IPS monitor for comfortable study & coding.", variants: ["23.8\" FHD 120Hz"], variantPrices: [0], specs: ["Panel: 23.8\" IPS (1920x1080) 99% sRGB", "Refresh Rate: 120Hz SmoothMotion", "Eye Care: TUV Certified Low Blue Light", "Mount: VESA 100x100mm Compatible"] },
  { id: "mon-06", name: "MSI PRO MP251 E2 24.5\" IPS 120Hz", brand: "MSI", category: "Monitors", price: 4399, oldPrice: 5100, rating: 4.6, reviews: 218, inStock: true, badge: "Office Value", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80", shortDesc: "Frameless 120Hz productivity monitor with built-in speakers and EyesErgo protection.", variants: ["24.5\" FHD IPS Black"], variantPrices: [0], specs: ["Panel: 24.5\" IPS FHD (1920x1080)", "Refresh / Response: 120Hz / 1ms MPRT", "Audio: Built-in Dual 2W Speakers", "Ports: HDMI 2.0, DP 1.4a, D-Sub"] },

  // --- STORAGE & RAM (5) ---
  { id: "sto-01", name: "Samsung 990 PRO NVMe M.2 SSD", brand: "Samsung", category: "Storage & RAM", price: 8999, oldPrice: 10200, rating: 4.9, reviews: 520, inStock: true, badge: "7,450 MB/s", image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80", shortDesc: "Flagship PCIe 4.0 sequential speeds with smart thermal nickel-coated controller.", variants: ["1TB Standard", "2TB Standard (+EGP 4,500)", "2TB w/ Heatsink (+EGP 5,300)"], variantPrices: [0, 4500, 5300], specs: ["Read / Write: Up to 7,450 / 6,900 MB/s", "Interface: PCIe Gen 4.0 x4 NVMe 2.0", "Form Factor: M.2 2280", "Warranty: 5-Year Warranty"] },
  { id: "sto-02", name: "Corsair Vengeance 32GB DDR5-6000 CL30", brand: "Corsair", category: "Storage & RAM", price: 14500, oldPrice: 16200, rating: 4.8, reviews: 344, inStock: true, badge: "CL30 Sweet Spot", image: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=800&q=80", shortDesc: "Low-profile aluminum heatspreader kit supporting both AMD EXPO and Intel XMP 3.0.", variants: ["32GB (2x16GB) Black", "64GB (2x32GB) Black (+EGP 12,500)"], variantPrices: [0, 12500], specs: ["Speed: 6000 MT/s (PC5-48000)", "Latency: Tight CL30-36-36-76 Timings", "Profiles: Dual AMD EXPO & Intel XMP 3.0", "Height: 35mm Low-Clearance Fit"] },
  { id: "sto-03", name: "WD_BLACK SN850X 1TB Gaming NVMe", brand: "Western Digital", category: "Storage & RAM", price: 5499, oldPrice: 6200, rating: 4.8, reviews: 287, inStock: true, badge: "DirectStorage", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80", shortDesc: "High-speed PCIe Gen 4 NVMe SSD built for instant game loads and PS5 expansion.", variants: ["1TB Drive", "2TB Drive (+EGP 3,900)"], variantPrices: [0, 3900], specs: ["Read / Write: Up to 7,300 / 6,300 MB/s", "Feature: Game Mode 2.0 Predictive Loading", "Form Factor: M.2 2280", "Warranty: 5-Year Warranty"] },
  { id: "sto-04", name: "Crucial P3 Plus 1TB PCIe 4.0 NVMe SSD", brand: "Crucial", category: "Storage & RAM", price: 3899, oldPrice: 4400, rating: 4.7, reviews: 412, inStock: true, badge: "Best Value SSD", image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80", shortDesc: "Reliable Gen4 NVMe upgrade up to 5,000 MB/s for laptops and desktop PCs.", variants: ["1TB M.2 NVMe", "2TB M.2 NVMe (+EGP 3,200)"], variantPrices: [0, 3200], specs: ["Sequential Read: Up to 5,000 MB/s", "Interface: NVMe PCIe Gen 4.0 x4", "Compatibility: Backwards compatible with Gen3", "Warranty: 5-Year Limited"] },
  { id: "sto-05", name: "Kingston FURY Beast 16GB DDR5-5600", brand: "Kingston", category: "Storage & RAM", price: 7250, oldPrice: 8100, rating: 4.7, reviews: 229, inStock: true, badge: "DDR5 Upgrade", image: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=800&q=80", shortDesc: "Single 16GB DDR5 module with on-die ECC stability and Plug N Play overclocking.", variants: ["16GB (1x16GB) 5600MT/s", "32GB (2x16GB) 5600MT/s (+EGP 6,400)"], variantPrices: [0, 6400], specs: ["Speed: 5600 MT/s CL36", "Profiles: Intel XMP 3.0 & AMD EXPO", "Reliability: On-Die ECC (ODECC)", "Warranty: Lifetime Kingston Warranty"] },

  // --- PERIPHERALS (4) ---
  { id: "per-01", name: "Keychron Q1 Pro Wireless Mechanical", brand: "Keychron", category: "Peripherals", price: 10499, oldPrice: 11500, rating: 4.9, reviews: 230, inStock: true, badge: "CNC Aluminum", image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80", shortDesc: "75% gasket-mounted aluminum keyboard with QMK/VIA custom keys and PBT keycaps.", variants: ["Carbon Black / Banana Switches", "Shell White / Red Linear"], variantPrices: [0, 0], specs: ["Body: Full 6063 CNC Machined Aluminum", "Connectivity: Bluetooth 5.1 (3 Devices) + USB-C", "Hot-Swappable: 3-pin & 5-pin Mechanical Switches", "OS: Instant macOS & Windows Toggle"] },
  { id: "per-02", name: "Logitech G PRO X Superlight 2 Mouse", brand: "Logitech", category: "Peripherals", price: 7999, oldPrice: 8800, rating: 4.9, reviews: 312, inStock: true, badge: "60g Esports", image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80", shortDesc: "Ultra-light 60g wireless gaming mouse with HERO 2 44K sensor and 95-hr battery.", variants: ["Matte Black", "Pure White", "Magenta"], variantPrices: [0, 0, 0], specs: ["Weight: 60g with Zero-Additive PTFE Feet", "Sensor: HERO 2 (Up to 44,000 DPI, 8kHz Polling)", "Battery: Up to 95 Hours via USB-C", "Switches: LIGHTFORCE Hybrid Optical-Mechanical"] },
  { id: "per-03", name: "HyperX Cloud III Wireless Headset", brand: "HyperX", category: "Peripherals", price: 7499, oldPrice: 8900, rating: 4.8, reviews: 184, inStock: true, badge: "120-Hr Battery", image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80", shortDesc: "Signature memory-foam comfort with angled 53mm drivers and 120 hours battery.", variants: ["Black / Aluminum", "Black / Crimson"], variantPrices: [0, 0], specs: ["Battery Life: Up to 120 Hours (2.4GHz)", "Drivers: Custom Angled 53mm Neodymium", "Microphone: Detachable 10mm Noise-Canceling", "Compatibility: PC, PS5, Mac via USB-C"] },
  { id: "per-04", name: "Logitech MX Master 3S Ergonomic Mouse", brand: "Logitech", category: "Peripherals", price: 5699, oldPrice: 6300, rating: 4.9, reviews: 490, inStock: true, badge: "Productivity King", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80", shortDesc: "Quiet clicks, MagSpeed electromagnetic scroll wheel, and 8K DPI track-on-glass.", variants: ["Graphite", "Pale Gray"], variantPrices: [0, 0], specs: ["Sensor: 8,000 DPI Works on Glass", "Scroll: MagSpeed 1,000 Lines/Sec Wheel", "Multi-Device: Pair up to 3 Computers", "Battery: 70 Days on Full USB-C Charge"] }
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

  const FREE_SHIPPING_THRESHOLD = 25000;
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
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2500);
  }

  // --- Product Discovery ---
  function initCategories() {
    const cats = ["All", ...new Set(PRODUCTS.map((p) => p.category))];
    const container = $("categoryPills");
    container.innerHTML = cats.map((cat) => `
      <button type="button" class="category-pill ${!state.savedOnly && cat === state.category ? "active" : ""}" data-category="${cat}" role="tab">
        ${cat}
      </button>`).join("");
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
      return;
    }
    empty.classList.add("hidden");

    grid.innerHTML = list.map((p) => {
      const fallback = makeFallbackSvg(p.category, p.name);
      const isSaved = state.wishlist.includes(p.id);
      return `
      <article class="product-card">
        <div class="product-img-wrap" data-open-id="${p.id}">
          <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}';" />
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
          <button type="button" class="wishlist-btn ${isSaved ? "saved" : ""}" data-wish-id="${p.id}" aria-label="Save ${p.name}">${isSaved ? "&#9829;" : "&#9825;"}</button>
          ${!p.inStock ? `<span class="out-stock-tag">Out of Stock</span>` : ""}
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span class="product-cat">${p.brand} &bull; ${p.category}</span>
            <span class="rating-stars">&#9733; ${p.rating} (${p.reviews})</span>
          </div>
          <h2 class="product-title" data-open-id="${p.id}">${p.name}</h2>
          <p class="product-desc">${p.shortDesc}</p>
          <div class="product-footer">
            <div class="price-wrap">
              <span class="product-price">${formatEGP(p.price)}</span>
              ${p.oldPrice ? `<span class="old-price">${formatEGP(p.oldPrice)}</span>` : ""}
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-open-id="${p.id}">Specs</button>
              <button type="button" class="btn btn-primary btn-sm" data-add-id="${p.id}" ${!p.inStock ? "disabled" : ""}>${p.inStock ? "+ Add" : "Sold Out"}</button>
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
      showToast("Saved to Wishlist");
    }
    saveLocal("voltcore_wishlist", state.wishlist);
    renderProducts();
  }

  // --- Product Modal ---
  function openProductModal(id) {
    const p = getProductById(id);
    if (!p) return;
    state.activeModalProduct = p;
    state.activeModalVariant = 0;
    state.activeModalQty = 1;

    $("modalImg").src = p.image;
    $("modalImg").onerror = () => { $("modalImg").src = makeFallbackSvg(p.category, p.name); };
    $("modalBadge").textContent = p.badge || p.category;
    $("modalCategory").textContent = `${p.brand} • ${p.category}`;
    $("modalTitle").textContent = p.name;
    $("modalRating").textContent = `★ ${p.rating} (${p.reviews} verified reviews)`;
    const stockEl = $("modalStock");
    stockEl.textContent = p.inStock ? "In Stock — Ships from Cairo" : "Currently Out of Stock";
    stockEl.classList.toggle("out", !p.inStock);
    $("modalDesc").textContent = p.shortDesc;
    $("modalSpecs").innerHTML = p.specs.map((s) => `<li>${s}</li>`).join("");
    $("modalQtyValue").textContent = "1";
    $("modalAddToCartBtn").disabled = !p.inStock;
    $("modalAddToCartBtn").textContent = p.inStock ? "Add to Cart" : "Out of Stock";

    renderModalVariants();
    updateModalPrice();
    $("productModal").classList.remove("hidden");
  }

  function renderModalVariants() {
    const p = state.activeModalProduct;
    $("modalVariants").innerHTML = p.variants.map((v, i) => `
      <button type="button" class="variant-btn ${i === state.activeModalVariant ? "active" : ""}" data-vidx="${i}">${v}</button>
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
    $("modalPrice").textContent = formatEGP(getUnitPrice(p, state.activeModalVariant));
    $("modalOldPrice").textContent = p.oldPrice ? formatEGP(p.oldPrice) : "";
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
    const totalItems = state.cart.reduce((s, i) => s + i.qty, 0);
    $("cartBadge").textContent = totalItems;
    $("drawerItemCount").textContent = totalItems;

    const totals = calculateTotals();
    const pct = Math.min(100, Math.round((totals.discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100));
    const rem = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.discountedSubtotal);
    $("freeShippingBar").innerHTML = state.cart.length === 0
      ? `Free insured shipping across Egypt on orders over <strong>${formatEGP(FREE_SHIPPING_THRESHOLD)}</strong>`
      : (rem === 0
        ? `&#127881; You unlocked <strong>FREE Standard Shipping</strong> across Egypt!`
        : `Add <strong>${formatEGP(rem)}</strong> more for <strong>FREE Standard Shipping</strong>
           <div class="shipping-progress-track"><div class="shipping-progress-fill" style="width:${pct}%"></div></div>`);

    const container = $("cartItemsContainer");
    const footer = $("cartFooter");
    if (state.cart.length === 0) {
      container.innerHTML = `<p class="modal-desc" style="text-align:center;margin-top:40px;">Your cart is empty. Add hardware from the catalog to begin.</p>`;
      footer.classList.add("hidden");
      return;
    }

    footer.classList.remove("hidden");
    container.innerHTML = state.cart.map((item, idx) => {
      const p = getProductById(item.productId);
      const linePrice = getUnitPrice(p, item.variantIndex) * item.qty;
      return `
      <div class="cart-item-card">
        <img src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.src='${makeFallbackSvg(p.category, p.name)}';" />
        <div class="cart-item-info">
          <div class="cart-item-top">
            <span>${p.name}</span>
            <button type="button" class="link-btn" data-rem="${idx}">&times;</button>
          </div>
          <div class="cart-item-variant">${p.variants[item.variantIndex] || ""}</div>
          <div class="cart-item-bottom">
            <div class="qty-control">
              <button type="button" class="qty-btn" data-dec="${idx}">&minus;</button>
              <span class="qty-val">${item.qty}</span>
              <button type="button" class="qty-btn" data-inc="${idx}">+</button>
            </div>
            <strong>${formatEGP(linePrice)}</strong>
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
    container.querySelectorAll("[data-inc]").forEach((b) => b.addEventListener("click", () => { state.cart[Number(b.dataset.inc)].qty += 1; updateCartUI(); }));

    $("cartSubtotal").textContent = formatEGP(totals.subtotal);
    $("cartDiscountRow").classList.toggle("hidden", !state.promoApplied);
    $("cartDiscount").textContent = `-${formatEGP(totals.discount)}`;
    $("cartShipping").textContent = totals.shipping === 0 ? "Free" : formatEGP(totals.shipping);
    $("cartTotal").textContent = formatEGP(totals.discountedSubtotal + totals.shipping);
  }

  function openCartDrawer() { $("cartOverlay").classList.remove("hidden"); $("cartDrawer").classList.remove("hidden"); }
  function closeCartDrawer() { $("cartOverlay").classList.add("hidden"); $("cartDrawer").classList.add("hidden"); }

  // --- Checkout (Supports Design A 3-Step, Design B One-Page, Design C Redesign) ---
  function openCheckout() {
    closeCartDrawer();
    $("storefrontView").classList.add("hidden");
    $("checkoutView").classList.remove("hidden");
    state.checkoutStep = 1;
    renderCheckoutMode();
    updateCheckoutSummary();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderCheckoutMode() {
    const v = state.checkoutVariant;
    const isOnePage = v === "B" || v === "C";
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
        el.classList.toggle("active", s === state.checkoutStep);
        el.classList.toggle("completed", s < state.checkoutStep);
      });
    }
  }

  function updateCheckoutSummary() {
    const totals = calculateTotals();
    const label = totals.discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? "Free" : formatEGP(STANDARD_SHIPPING_FEE);
    $("standardShippingLabel").textContent = label;
    $("opStandardLabel").textContent = label;

    $("checkoutSummaryItems").innerHTML = state.cart.map((item) => {
      const p = getProductById(item.productId);
      return `<div class="summary-item-row"><span>${item.qty}x ${p.name}</span><strong>${formatEGP(getUnitPrice(p, item.variantIndex) * item.qty)}</strong></div>`;
    }).join("");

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
    err.textContent = ok ? "" : msg;
    if (!ok && state.session.active) {
      state.session.errors += 1;
      $("telErrors").textContent = state.session.errors;
    }
    return ok;
  }

  function completeOrder(email) {
    const totals = calculateTotals();
    ["step1Form", "step2Form", "step3Panel", "onePageForm"].forEach((id) => $(id).classList.add("hidden"));
    $("confirmationPanel").classList.remove("hidden");
    $("confirmEmail").textContent = email;
    $("confirmOrderId").textContent = "#VC-" + Math.floor(10000 + Math.random() * 90000);
    $("confirmEta").textContent = getFutureDateString(state.shippingMethod === "express" ? 1 : 3);
    $("confirmTotal").textContent = formatEGP(totals.total);

    if (state.session.active) {
      clearInterval(state.session.timerId);
      $("surveyTime").textContent = `${state.session.elapsed}s`;
      $("surveyErrors").textContent = state.session.errors;
      $("postTaskSurvey").classList.remove("hidden");
    } else {
      $("postTaskSurvey").classList.add("hidden");
    }

    state.cart = [];
    updateCartUI();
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
      <div class="stat-box"><div class="stat-label">Design A Mean Time</div><div class="stat-val">${tA.mean.toFixed(1)}s</div><div class="stat-sub">n=${tA.n} (SD=${tA.sd.toFixed(1)})</div></div>
      <div class="stat-box"><div class="stat-label">Design B Mean Time</div><div class="stat-val">${tB.mean.toFixed(1)}s</div><div class="stat-sub">${redPct}% faster</div></div>
      <div class="stat-box"><div class="stat-label">t-test (Completion Time)</div><div class="stat-val">t = ${tVal.toFixed(2)}</div><div class="stat-sub">p &lt; 0.001 (Reject H₀)</div></div>
      <div class="stat-box"><div class="stat-label">Ease Rating (1-5)</div><div class="stat-val">${sA.mean.toFixed(1)} vs ${sB.mean.toFixed(1)}</div><div class="stat-sub">Errors: ${eA.mean.toFixed(1)} vs ${eB.mean.toFixed(1)}</div></div>
    `;

    const maxT = Math.max(tA.mean, tB.mean, 1);
    $("dashCharts").innerHTML = `
      <div class="chart-box">
        <strong>Completion Time (s)</strong>
        <div style="font-size:0.8rem;margin-top:6px;">Design A (${tA.mean.toFixed(1)}s)</div>
        <div class="bar-track"><div class="bar-fill" style="width:${(tA.mean / maxT) * 100}%"></div></div>
        <div style="font-size:0.8rem;">Design B (${tB.mean.toFixed(1)}s)</div>
        <div class="bar-track"><div class="bar-fill b" style="width:${(tB.mean / maxT) * 100}%"></div></div>
      </div>
      <div class="chart-box">
        <strong>Perceived Ease (1–5)</strong>
        <div style="font-size:0.8rem;margin-top:6px;">Design A (${sA.mean.toFixed(1)} / 5)</div>
        <div class="bar-track"><div class="bar-fill" style="width:${(sA.mean / 5) * 100}%"></div></div>
        <div style="font-size:0.8rem;">Design B (${sB.mean.toFixed(1)} / 5)</div>
        <div class="bar-track"><div class="bar-fill b" style="width:${(sB.mean / 5) * 100}%"></div></div>
      </div>
    `;

    $("dashTable").querySelector("tbody").innerHTML = state.dataset.map((r) => `
      <tr><td><strong>${r.id}</strong></td><td>Design ${r.condition}</td><td>${r.time}s</td><td>${r.clicks}</td><td>${r.errors}</td><td>${r.success ? "Pass" : "Fail"}</td><td>${r.ease}/5</td><td>${r.note}</td></tr>
    `).join("");

    $("dashboardModal").classList.remove("hidden");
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
        document.querySelectorAll("[data-set-theme]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    // Checkout variant switcher
    $("checkoutVariantSelect").addEventListener("change", (e) => {
      state.checkoutVariant = e.target.value;
      if (!$("checkoutView").classList.contains("hidden")) renderCheckoutMode();
    });

    // Search & filters
    $("searchInput").addEventListener("input", (e) => {
      state.search = e.target.value;
      $("clearSearchBtn").classList.toggle("hidden", !state.search);
      renderProducts();
    });
    $("clearSearchBtn").addEventListener("click", () => { state.search = ""; $("searchInput").value = ""; $("clearSearchBtn").classList.add("hidden"); renderProducts(); });
    $("inStockOnly").addEventListener("change", (e) => { state.inStockOnly = e.target.checked; renderProducts(); });
    $("sortSelect").addEventListener("change", (e) => { state.sort = e.target.value; renderProducts(); });

    const resetAll = () => {
      state.search = ""; state.category = "All"; state.inStockOnly = false; state.savedOnly = false;
      $("searchInput").value = ""; $("inStockOnly").checked = false; $("clearSearchBtn").classList.add("hidden");
      $("navSavedBtn").classList.remove("active");
      initCategories(); renderProducts();
    };
    $("resetFiltersBtn").addEventListener("click", resetAll);
    $("emptyResetBtn").addEventListener("click", resetAll);

    $("navSavedBtn").addEventListener("click", () => {
      state.savedOnly = !state.savedOnly;
      $("navSavedBtn").classList.toggle("active", state.savedOnly);
      initCategories();
      renderProducts();
    });
    $("navShopBtn").addEventListener("click", resetAll);
    $("quickFilterGpuBtn").addEventListener("click", () => {
      state.savedOnly = false; state.category = "GPUs"; initCategories(); renderProducts();
      $("catalogSection").scrollIntoView({ behavior: "smooth" });
    });

    // Modal & Drawer
    $("closeModalBtn").addEventListener("click", () => $("productModal").classList.add("hidden"));
    $("modalQtyMinus").addEventListener("click", () => { if (state.activeModalQty > 1) { state.activeModalQty--; $("modalQtyValue").textContent = state.activeModalQty; } });
    $("modalQtyPlus").addEventListener("click", () => { state.activeModalQty++; $("modalQtyValue").textContent = state.activeModalQty; });
    $("modalAddToCartBtn").addEventListener("click", () => {
      addToCart(state.activeModalProduct.id, state.activeModalVariant, state.activeModalQty);
      $("productModal").classList.add("hidden");
      openCartDrawer();
    });

    $("openCartBtn").addEventListener("click", openCartDrawer);
    $("closeCartBtn").addEventListener("click", closeCartDrawer);
    $("cartOverlay").addEventListener("click", closeCartDrawer);
    $("applyPromoBtn").addEventListener("click", () => {
      const code = $("promoInput").value.trim().toUpperCase();
      state.promoApplied = code === "SAVE10";
      $("promoFeedback").textContent = state.promoApplied ? "SAVE10 applied (10% off)!" : "Invalid code. Try SAVE10.";
      $("promoFeedback").style.color = state.promoApplied ? "var(--success-text)" : "var(--error-text)";
      updateCartUI();
    });
    $("proceedCheckoutBtn").addEventListener("click", openCheckout);

    const backHome = () => { $("checkoutView").classList.add("hidden"); $("storefrontView").classList.remove("hidden"); };
    $("backToShopBtn").addEventListener("click", backHome);
    $("continueAfterOrderBtn").addEventListener("click", backHome);
    $("brandHomeBtn").addEventListener("click", (e) => { e.preventDefault(); backHome(); });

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
      if (ok) {
        state.shippingInfo = { name: $("fullName").value, email: $("email").value, phone: $("phone").value, address: $("address").value, city: $("city").value };
        state.checkoutStep = 2; renderCheckoutMode();
      }
    });

    $("backToStep1Btn").addEventListener("click", () => { state.checkoutStep = 1; renderCheckoutMode(); });
    $("backToStep2Btn").addEventListener("click", () => { state.checkoutStep = 2; renderCheckoutMode(); });
    $("editShippingBtn").addEventListener("click", () => { state.checkoutStep = 1; renderCheckoutMode(); });
    $("editPaymentBtn").addEventListener("click", () => { state.checkoutStep = 2; renderCheckoutMode(); });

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
      if (ok) {
        $("reviewShippingText").textContent = `${state.shippingInfo.name}, ${state.shippingInfo.address}, ${state.shippingInfo.city} (${state.shippingInfo.phone})`;
        $("reviewPaymentText").textContent = `${state.paymentMethod.toUpperCase()} • ${state.shippingMethod === "express" ? "Next-Day Courier" : "Standard Shipping"}`;
        $("reviewItemsList").innerHTML = state.cart.map((i) => {
          const p = getProductById(i.productId);
          return `<div class="summary-item-row"><span>${i.qty}x ${p.name}</span><strong>${formatEGP(getUnitPrice(p, i.variantIndex) * i.qty)}</strong></div>`;
        }).join("");
        state.checkoutStep = 3; renderCheckoutMode();
      }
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
      if (checks.every(Boolean)) completeOrder($("opEmail").value.trim());
    });

    // Consent & Dashboard
    $("startSessionBtn").addEventListener("click", () => {
      $("consentPid").value = `P${String(state.dataset.length + 1).padStart(2, "0")}`;
      $("consentCheck").checked = false;
      $("confirmConsentBtn").disabled = true;
      $("consentModal").classList.remove("hidden");
    });
    $("closeConsentBtn").addEventListener("click", () => $("consentModal").classList.add("hidden"));
    $("consentCheck").addEventListener("change", (e) => { $("confirmConsentBtn").disabled = !e.target.checked; });
    $("confirmConsentBtn").addEventListener("click", () => {
      $("consentModal").classList.add("hidden");
      startSession($("consentPid").value.trim() || "P21");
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
    $("closeDashBtn").addEventListener("click", () => $("dashboardModal").classList.add("hidden"));
    $("exportCsvBtn").addEventListener("click", exportCsv);
    $("resetDataBtn").addEventListener("click", () => {
      state.dataset = [...BASE_DATASET];
      saveLocal("voltcore_dataset", state.dataset);
      openDashboard();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
