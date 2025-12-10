export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  inStock: boolean;
  stockQuantity: number;
  code: string;
  packetSize: string;
  rating: number;
  reviewCount: number;
  origin: string;
  detailedDescription: string;
  features: string[];
  specifications: {
    label: string;
    value: string;
  }[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "Ceylon Black Tea OP Quality",
    description: "Single origin tea leaves, handpicked from lush estates",
    price: "$120.00",
    image: "/products/product-1.jpg",
    category: "Tea",
    inStock: true,
    stockQuantity: 96,
    code: "3234567890",
    packetSize: "500g",
    rating: 5,
    reviewCount: 1,
    origin: "Nuwara Eliya, Sri Lanka",
    detailedDescription: "Our premium Ceylon Black Tea OP (Orange Pekoe) Quality is sourced from the finest tea estates in the highlands of Sri Lanka. Hand-picked by experienced tea pluckers, each leaf is carefully selected to ensure the highest quality. The tea offers a rich, full-bodied flavor with subtle notes of citrus and a smooth finish.",
    features: [
      "100% Pure Ceylon Black Tea",
      "Handpicked from premium estates",
      "Rich and full-bodied flavor",
      "Perfect for morning or afternoon tea",
      "No artificial additives or preservatives",
      "Ethically sourced and sustainably grown"
    ],
    specifications: [
      { label: "Net Weight", value: "500g" },
      { label: "Tea Grade", value: "Orange Pekoe (OP)" },
      { label: "Origin", value: "Nuwara Eliya, Sri Lanka" },
      { label: "Harvest Season", value: "2024" },
      { label: "Brewing Time", value: "3-5 minutes" },
      { label: "Water Temperature", value: "95-100°C" }
    ]
  },
  {
    id: "2",
    name: "Sri Lankan Tea - 500g",
    description: "Single origin tea leaves, handpicked from lush estates",
    price: "$120.00",
    image: "/products/product-2.jpg",
    category: "Tea",
    inStock: true,
    stockQuantity: 96,
    code: "3234567890",
    packetSize: "500g",
    rating: 5,
    reviewCount: 1,
    origin: "Central Highlands, Sri Lanka",
    detailedDescription: "Experience the authentic taste of Sri Lankan tea with our premium 500g pack. Grown in the misty mountains of Sri Lanka's Central Highlands, this tea is renowned for its distinctive flavor profile and golden color. Each sip delivers a perfect balance of strength and smoothness.",
    features: [
      "Premium single origin Ceylon tea",
      "Handpicked tea leaves",
      "Rich golden color when brewed",
      "Aromatic and flavorful",
      "Sealed for freshness",
      "Traditional Sri Lankan tea experience"
    ],
    specifications: [
      { label: "Net Weight", value: "500g" },
      { label: "Tea Grade", value: "Premium" },
      { label: "Origin", value: "Central Highlands, Sri Lanka" },
      { label: "Packaging", value: "Resealable pouch" },
      { label: "Brewing Time", value: "3-4 minutes" },
      { label: "Caffeine Level", value: "Moderate" }
    ]
  },
  {
    id: "3",
    name: "Ceylon red Tea Premium",
    description: "Fresh red tea leaves with natural antioxidants",
    price: "$95.00",
    image: "/products/product-1.jpg",
    category: "Tea",
    inStock: true,
    stockQuantity: 85,
    code: "3234567891",
    packetSize: "500g",
    rating: 5,
    reviewCount: 3,
    origin: "Kandy District, Sri Lanka",
    detailedDescription: "Our Ceylon red Tea is carefully processed to preserve its natural antioxidants and delicate flavor. Sourced from organic tea gardens in the Kandy District, this red tea offers a light, refreshing taste with subtle vegetal notes and a clean finish.",
    features: [
      "Rich in natural antioxidants",
      "Lightly oxidized for freshness",
      "Smooth and refreshing taste",
      "Supports healthy lifestyle",
      "Organically grown",
      "Low caffeine content"
    ],
    specifications: [
      { label: "Net Weight", value: "500g" },
      { label: "Tea Type", value: "red Tea" },
      { label: "Origin", value: "Kandy, Sri Lanka" },
      { label: "Processing", value: "Steamed" },
      { label: "Brewing Time", value: "2-3 minutes" },
      { label: "Water Temperature", value: "75-80°C" }
    ]
  },
  {
    id: "4",
    name: "White Tea Silver Tips",
    description: "Rare premium white tea with delicate flavor",
    price: "$185.00",
    image: "/products/product-3.jfif",
    category: "Tea",
    inStock: true,
    stockQuantity: 45,
    code: "3234567892",
    packetSize: "250g",
    rating: 5,
    reviewCount: 2,
    origin: "Nuwara Eliya, Sri Lanka",
    detailedDescription: "The most delicate and rare tea from Sri Lanka, our White Tea Silver Tips is made from unopened buds covered in fine silvery hair. This tea undergoes minimal processing to preserve its natural sweetness and subtle complexity. A true luxury tea experience.",
    features: [
      "Rare silver tip buds only",
      "Minimal processing",
      "Naturally sweet and delicate",
      "Highest antioxidant content",
      "Limited production",
      "Premium luxury tea"
    ],
    specifications: [
      { label: "Net Weight", value: "250g" },
      { label: "Tea Grade", value: "Silver Tips" },
      { label: "Origin", value: "Nuwara Eliya, Sri Lanka" },
      { label: "Harvest", value: "First flush" },
      { label: "Brewing Time", value: "4-5 minutes" },
      { label: "Water Temperature", value: "70-75°C" }
    ]
  },
  {
    id: "5",
    name: "Cinnamon Powder Ceylon",
    description: "Pure Ceylon cinnamon powder from authentic sources",
    price: "$45.00",
    image: "/products/product-2.jpg",
    category: "Spices",
    inStock: true,
    stockQuantity: 120,
    code: "3234567893",
    packetSize: "200g",
    rating: 5,
    reviewCount: 5,
    origin: "Southern Province, Sri Lanka",
    detailedDescription: "Authentic Ceylon Cinnamon (Cinnamomum verum), known as 'true cinnamon,' is prized worldwide for its delicate, sweet flavor and numerous health benefits. Our cinnamon is sourced from traditional growers in Sri Lanka's Southern Province and ground to perfection.",
    features: [
      "100% Pure Ceylon Cinnamon",
      "No additives or fillers",
      "Sweet and delicate flavor",
      "Rich in antioxidants",
      "Versatile culinary use",
      "Premium quality guaranteed"
    ],
    specifications: [
      { label: "Net Weight", value: "200g" },
      { label: "Type", value: "Ceylon Cinnamon (True Cinnamon)" },
      { label: "Origin", value: "Southern Province, Sri Lanka" },
      { label: "Form", value: "Fine powder" },
      { label: "Shelf Life", value: "24 months" },
      { label: "Storage", value: "Cool, dry place" }
    ]
  },
  {
    id: "6",
    name: "Handwoven Batik Fabric",
    description: "Traditional Sri Lankan batik with intricate patterns",
    price: "$75.00",
    image: "/products/product-1.jpg",
    category: "Handicrafts",
    inStock: true,
    stockQuantity: 35,
    code: "3234567894",
    packetSize: "2 meters",
    rating: 5,
    reviewCount: 2,
    origin: "Kandy, Sri Lanka",
    detailedDescription: "Experience the artistry of traditional Sri Lankan batik with our handwoven fabric. Each piece is meticulously crafted by skilled artisans using age-old techniques passed down through generations. The vibrant colors and intricate patterns reflect the rich cultural heritage of Sri Lanka.",
    features: [
      "100% Handwoven cotton",
      "Traditional batik patterns",
      "Natural dyes used",
      "Unique piece of art",
      "Versatile for various uses",
      "Supports local artisans"
    ],
    specifications: [
      { label: "Length", value: "2 meters" },
      { label: "Width", value: "1.15 meters" },
      { label: "Material", value: "100% Cotton" },
      { label: "Origin", value: "Kandy, Sri Lanka" },
      { label: "Care", value: "Hand wash only" },
      { label: "Type", value: "Traditional Batik" }
    ]
  }
];
