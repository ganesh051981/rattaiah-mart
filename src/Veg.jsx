import CatalogPage from "./components/CatalogPage.jsx";

const VEG_CATEGORIES = [
  "All",
  "Vegetables",
  "Fruits",
  "Leafy Vegetables",
  "Root Vegetables",
  "Organic Produce",
  "Daily Essentials"
];

const VEG_PRODUCTS = [
  {
    name: "Fresh Red Tomatoes",
    price: 39,
    oldPrice: 55,
    weight: "1 kg",
    category: "Veg",
    group: "Vegetables",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=700"
  },
  {
    name: "Organic Bananas",
    price: 49,
    oldPrice: 65,
    weight: "1 dozen",
    category: "Veg",
    group: "Fruits",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=700"
  },
  {
    name: "Farm Fresh Carrots",
    price: 45,
    oldPrice: 60,
    weight: "1 kg",
    category: "Veg",
    group: "Root Vegetables",
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=700"
  },
  {
    name: "Fresh Broccoli",
    price: 65,
    oldPrice: 85,
    weight: "500 g",
    category: "Veg",
    group: "Vegetables",
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=700"
  },
  {
    name: "Green Capsicum",
    price: 35,
    oldPrice: 50,
    weight: "500 g",
    category: "Veg",
    group: "Daily Essentials",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/green-bell-pepper/thumbnail.webp"
  },
  {
    name: "Fresh Red Onions",
    price: 40,
    oldPrice: 55,
    weight: "1 kg",
    category: "Veg",
    group: "Root Vegetables",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/red-onions/thumbnail.webp"
  },
  {
    name: "Baby Spinach",
    price: 32,
    oldPrice: 45,
    weight: "250 g",
    category: "Veg",
    group: "Leafy Vegetables",
    image: "https://images.unsplash.com/photo-1519995672084-d21490e86ba6?w=700"
  },
  {
    name: "Farm Potatoes",
    price: 38,
    oldPrice: 50,
    weight: "1 kg",
    category: "Veg",
    group: "Root Vegetables",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/potatoes/thumbnail.webp"
  },
  {
    name: "Crisp Cucumber",
    price: 28,
    oldPrice: 40,
    weight: "500 g",
    category: "Veg",
    group: "Vegetables",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/cucumber/thumbnail.webp"
  },
  {
    name: "Fresh Red Apples",
    price: 160,
    oldPrice: 195,
    weight: "1 kg",
    category: "Veg",
    group: "Fruits",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/apple/thumbnail.webp"
  },
  {
    name: "Organic Mangoes",
    price: 140,
    oldPrice: 180,
    weight: "1 kg",
    category: "Veg",
    group: "Organic Produce",
    image: "https://images.unsplash.com/photo-1524807621076-c7ba046f3f3a?w=700"
  },
  {
    name: "Fresh Lemons",
    price: 30,
    oldPrice: 42,
    weight: "6 pcs",
    category: "Veg",
    group: "Daily Essentials",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/lemon/thumbnail.webp"
  },
  {
    name: "Fresh Kiwi",
    price: 110,
    oldPrice: 140,
    weight: "4 pcs",
    category: "Veg",
    group: "Fruits",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/kiwi/thumbnail.webp"
  },
  {
    name: "Sweet Strawberries",
    price: 125,
    oldPrice: 160,
    weight: "250 g",
    category: "Veg",
    group: "Organic Produce",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/strawberry/thumbnail.webp"
  },
  {
    name: "Green Chili Peppers",
    price: 22,
    oldPrice: 30,
    weight: "200 g",
    category: "Veg",
    group: "Daily Essentials",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/green-chili-pepper/thumbnail.webp"
  },
  {
    name: "Fresh Mulberries",
    price: 95,
    oldPrice: 120,
    weight: "250 g",
    category: "Veg",
    group: "Fruits",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/mulberry/thumbnail.webp"
  },
  {
    name: "Organic Leafy Lettuce",
    price: 45,
    oldPrice: 60,
    weight: "1 head",
    category: "Veg",
    group: "Leafy Vegetables",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=700"
  },
  {
    name: "Mixed Salad Greens",
    price: 55,
    oldPrice: 75,
    weight: "300 g",
    category: "Veg",
    group: "Organic Produce",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700"
  }
];

function Veg() {
  return (
    <CatalogPage
      eyebrow="FRESH FROM THE FARM · RATTAIAH MART"
      titleLine1="FRESH PRODUCE."
      titleLine2="EVERYDAY HARVEST."
      subtitle="Browse farm-fresh vegetables, leafy greens, root crops, and orchard fruits — sorted daily for your kitchen."
      videoUrl="https://assets.mixkit.co/videos/10420/10420-1080.mp4"
      posterUrl="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1600"
      categories={VEG_CATEGORIES}
      products={VEG_PRODUCTS}
      searchPlaceholder="Search tomatoes, spinach, apples..."
      itemsPerPage={9}
      legalNote="FRESHNESS YOU CAN TRUST."
    />
  );
}

export default Veg;
