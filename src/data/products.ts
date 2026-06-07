import type { Product } from "../types/product";

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Earbuds",
    price: 25000,
    rating: 4.8,
    category: "Audio",
    badge: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?q=80&w=1200&auto=format&fit=crop",
    description:
      "Crystal-clear sound with active noise cancellation. Up to 36hrs battery with charging case. IPX5 water resistant — built for your lifestyle.",
    specs: [
      "36hr battery life",
      "ANC + Transparency mode",
      "IPX5 water resistant",
      "Bluetooth 5.3",
      "10mm drivers",
    ],
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 75000,
    rating: 4.6,
    category: "Wearables",
    badge: "Premium",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop",
    description:
      "Track your fitness, receive notifications, and monitor your health — all from your wrist. Elegant design meets smart functionality.",
    specs: [
      "Heart rate & SpO2 monitor",
      "GPS built-in",
      "7-day battery",
      "AMOLED display",
      "50m water resistant",
    ],
  },
  {
    id: 3,
    name: "Gaming Keyboard",
    price: 35000,
    rating: 4.7,
    category: "PC Gear",
    image:
      "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1200&auto=format&fit=crop",
    description:
      "Mechanical switches with RGB per-key lighting. Tactile feedback designed for competitive gaming. Aluminium frame built to last.",
    specs: [
      "Cherry MX Red switches",
      "Per-key RGB",
      "Anti-ghosting 100%",
      "Aluminium body",
      "USB-C detachable cable",
    ],
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    price: 25000,
    rating: 4.5,
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1200&auto=format&fit=crop",
    description:
      "360° room-filling sound in a compact, portable design. Waterproof shell goes anywhere you go.",
    specs: [
      "360° surround sound",
      "IPX7 waterproof",
      "20hr playtime",
      "Bluetooth 5.0",
      "Built-in microphone",
    ],
  },
  {
    id: 5,
    name: "Gaming Mouse",
    price: 18000,
    rating: 4.7,
    category: "PC Gear",
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=1200&auto=format&fit=crop",
    description:
      "Ultra-precise optical sensor with customizable DPI. Ergonomic form factor reduces fatigue during marathon sessions.",
    specs: [
      "25,600 DPI sensor",
      "6 programmable buttons",
      "RGB lighting",
      "1000Hz polling rate",
      "Braided cable",
    ],
  },
  {
    id: 6,
    name: "Power Bank",
    price: 22000,
    rating: 4.4,
    category: "Power",
    image:
      "https://images.unsplash.com/photo-1587033411391-5d9e51cce126?q=80&w=1200&auto=format&fit=crop",
    description:
      "20,000mAh capacity charges your phone 5 times over. Dual USB-A + USB-C with fast charging support.",
    specs: [
      "20,000mAh capacity",
      "65W USB-C PD",
      "Dual USB-A output",
      "LED battery indicator",
      "Airline safe",
    ],
  },
  {
    id: 7,
    name: "Wireless Charger",
    price: 15000,
    rating: 4.5,
    category: "Power",
    image:
      "https://images.unsplash.com/photo-1585338107529-13afc5f02586?q=80&w=1200&auto=format&fit=crop",
    description:
      "15W fast wireless charging pad compatible with all Qi-enabled devices. Sleek, slim design sits perfectly on any desk.",
    specs: [
      "15W fast charging",
      "Qi universal compatible",
      "Foreign object detection",
      "Sleep-friendly LED",
      "Non-slip surface",
    ],
  },
  {
    id: 8,
    name: "Laptop Stand",
    price: 28000,
    rating: 4.6,
    category: "PC Gear",
    image:
      "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?q=80&w=1200&auto=format&fit=crop",
    description:
      "Ergonomic aluminium stand raises your screen to eye level. Foldable for travel, stable for work. Supports laptops up to 17 inches.",
    specs: [
      "Aluminium build",
      "6 height settings",
      'Supports up to 17"',
      "Foldable & portable",
      "Anti-slip silicone pads",
    ],
  },
  {
    id: 9,
    name: "Webcam HD",
    price: 32000,
    rating: 4.5,
    category: "PC Gear",
    image:
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?q=80&w=1200&auto=format&fit=crop",
    description:
      "1080p 60fps clarity with AI-powered autofocus. Look sharp on every call. Plug-and-play — no drivers needed.",
    specs: [
      "1080p @ 60fps",
      "AI autofocus",
      "Built-in stereo mic",
      "Plug & play",
      "Universal clip mount",
    ],
  },
  {
    id: 10,
    name: "RGB Headset",
    price: 40000,
    rating: 4.8,
    category: "Audio",
    badge: "Top Rated",
    image:
      "https://images.unsplash.com/photo-1599669454699-248893623440?q=80&w=1200&auto=format&fit=crop",
    description:
      "Immersive 7.1 surround sound with memory foam ear cushions. Hear every footstep. RGB lighting syncs with your setup.",
    specs: [
      "7.1 virtual surround",
      "Memory foam cushions",
      "Detachable mic",
      "RGB sync",
      "USB + 3.5mm",
    ],
  },
  {
    id: 11,
    name: "Portable SSD",
    price: 55000,
    rating: 4.9,
    category: "PC Gear",
    badge: "New",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?q=80&w=1200&auto=format&fit=crop",
    description:
      "1TB in your pocket. Blazing-fast 1050MB/s read speeds with military-grade shock resistance.",
    specs: [
      "1TB capacity",
      "1050MB/s read",
      "IP55 dust & water",
      "USB 3.2 Gen 2",
      "3-year warranty",
    ],
  },
  {
    id: 12,
    name: "VR Headset",
    price: 120000,
    rating: 4.8,
    category: "VR",
    badge: "New",
    image:
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=1200&auto=format&fit=crop",
    description:
      "Step into another world. Standalone VR with inside-out tracking — no PC required. 2K per-eye display with 120Hz refresh.",
    specs: [z
      "2K per-eye display",
      "120Hz refresh rate",
      "Inside-out tracking",
      "3hr battery",
      "64GB storage",
    ],
  },
];
