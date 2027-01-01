import CatalogPage from "./components/CatalogPage.jsx";

const GROCERY_CATEGORIES = [
  "All",
  "Dairy & Milk",
  "Rice & Grains",
  "Pulses & Dals",
  "Atta & Flour",
  "Cooking Essentials",
  "Spices & Masalas",
  "Snacks & Beverages",
  "Household Essentials",
  "Kitchen Utensils"
];

const GROCERY_PRODUCTS = [
  {
    name: "Farm Fresh Whole Milk",
    price: 62,
    oldPrice: 70,
    weight: "1 Litre",
    category: "Grocery",
    group: "Dairy & Milk",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/milk/thumbnail.webp"
  },
  {
    name: "Farm Fresh Brown Eggs",
    price: 85,
    oldPrice: 100,
    weight: "12 pcs",
    category: "Grocery",
    group: "Dairy & Milk",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/eggs/thumbnail.webp"
  },
  {
    name: "Aged Basmati Rice",
    price: 145,
    oldPrice: 175,
    weight: "1 kg",
    category: "Grocery",
    group: "Rice & Grains",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/rice/thumbnail.webp"
  },
  {
    name: "Golden Toor Dal",
    price: 138,
    oldPrice: 165,
    weight: "1 kg",
    category: "Grocery",
    group: "Pulses & Dals",
    image: "https://www.themealdb.com/images/media/meals/wuxrtu1483564410.jpg"
  },
  {
    name: "Chakki Fresh Whole Wheat Atta",
    price: 235,
    oldPrice: 275,
    weight: "5 kg",
    category: "Grocery",
    group: "Atta & Flour",
    image: "https://www.themealdb.com/images/media/meals/5mfmh01780158856.jpg"
  },
  {
    name: "Pure Cold-Pressed Cooking Oil",
    price: 185,
    oldPrice: 220,
    weight: "1 Litre",
    category: "Grocery",
    group: "Cooking Essentials",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/cooking-oil/thumbnail.webp"
  },
  {
    name: "Wild Forest Honey",
    price: 210,
    oldPrice: 255,
    weight: "500 g",
    category: "Grocery",
    group: "Cooking Essentials",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/honey-jar/thumbnail.webp"
  },
  {
    name: "Classic Instant Coffee",
    price: 295,
    oldPrice: 340,
    weight: "200 g",
    category: "Grocery",
    group: "Snacks & Beverages",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/nescafe-coffee/thumbnail.webp"
  },
  {
    name: "Fresh Citrus Juice",
    price: 95,
    oldPrice: 120,
    weight: "1 Litre",
    category: "Grocery",
    group: "Snacks & Beverages",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/juice/thumbnail.webp"
  },
  {
    name: "Sparkling Soft Drinks Pack",
    price: 120,
    oldPrice: 145,
    weight: "4 × 300 ml",
    category: "Grocery",
    group: "Snacks & Beverages",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/soft-drinks/thumbnail.webp"
  },
  {
    name: "Himalayan Spring Water",
    price: 40,
    oldPrice: 50,
    weight: "1 Litre",
    category: "Grocery",
    group: "Snacks & Beverages",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/water/thumbnail.webp"
  },
  {
    name: "Soft Facial Tissue Box",
    price: 75,
    oldPrice: 95,
    weight: "100 pulls",
    category: "Grocery",
    group: "Household Essentials",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/tissue-paper-box/thumbnail.webp"
  },
  {
    name: "Aromatic Garam Masala Blend",
    price: 88,
    oldPrice: 110,
    weight: "100 g",
    category: "Grocery",
    group: "Spices & Masalas",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=700"
  },
  {
    name: "Vanilla Bean Ice Cream Tub",
    price: 190,
    oldPrice: 230,
    weight: "500 ml",
    category: "Grocery",
    group: "Dairy & Milk",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/ice-cream/thumbnail.webp"
  },
  {
    name: "Stainless Steel Ladle & Spatula Set",
    price: 340,
    oldPrice: 420,
    weight: "4 pcs",
    category: "Grocery",
    group: "Kitchen Utensils",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=700"
  }
];

function Grocery() {
  return (
    <CatalogPage
      eyebrow="PANTRY & DAILY ESSENTIALS · RATTAIAH MART"
      titleLine1="PANTRY STAPLES."
      titleLine2="EVERYDAY ESSENTIALS."
      subtitle="Shop dairy, grains, dals, cooking oils, spices, snacks, and household essentials — all in one unified basket."
      videoUrl="https://assets.mixkit.co/videos/49137/49137-720.mp4"
      posterUrl="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600"
      categories={GROCERY_CATEGORIES}
      products={GROCERY_PRODUCTS}
      searchPlaceholder="Search milk, rice, oil, spices..."
      itemsPerPage={9}
      legalNote="EVERYDAY ESSENTIALS DELIVERED WITH CARE."
    />
  );
}

export default Grocery;
