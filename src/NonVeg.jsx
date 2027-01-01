import CatalogPage from "./components/CatalogPage.jsx";

const NONVEG_CATEGORIES = ["All", "Chicken", "Mutton", "Fish"];

const NONVEG_PRODUCTS = [
  {
    name: "Chicken Biryani",
    category: "CHEF'S SPECIAL",
    group: "Chicken",
    price: 180,
    oldPrice: 220,
    weight: "1 Plate",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700"
  },
  {
    name: "Mutton Biryani",
    category: "SIGNATURE DISH",
    group: "Mutton",
    price: 260,
    oldPrice: 300,
    weight: "1 Plate",
    image: "https://www.themealdb.com/images/media/meals/xrttsx1487339558.jpg"
  },
  {
    name: "Chicken 65",
    category: "POPULAR PICK",
    group: "Chicken",
    price: 150,
    oldPrice: 180,
    weight: "250 g",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700"
  },
  {
    name: "Fish Fry",
    category: "CRISPY SEAFOOD",
    group: "Fish",
    price: 190,
    oldPrice: 230,
    weight: "2 Pieces",
    image: "https://www.themealdb.com/images/media/meals/a15wsa1614349126.jpg"
  },
  {
    name: "Grilled Chicken",
    category: "CHEF'S SPECIAL",
    group: "Chicken",
    price: 240,
    oldPrice: 290,
    weight: "Half Portion",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=700"
  },
  {
    name: "Chicken Tikka",
    category: "TANDOOR SPECIAL",
    group: "Chicken",
    price: 170,
    oldPrice: 200,
    weight: "250 g",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=700"
  },
  {
    name: "Butter Chicken",
    category: "CREAMY CURRY",
    group: "Chicken",
    price: 220,
    oldPrice: 265,
    weight: "1 Bowl",
    image:
      "https://images.unsplash.com/photo-1742599361451-3f6608b212f0?w=700&auto=format&fit=crop"
  },
  {
    name: "Chicken Curry",
    category: "HOMESTYLE",
    group: "Chicken",
    price: 195,
    oldPrice: 235,
    weight: "1 Bowl",
    image: "https://www.themealdb.com/images/media/meals/9ya6o71780262651.jpg"
  },
  {
    name: "Tandoori Chicken",
    category: "CHARCOAL ROAST",
    group: "Chicken",
    price: 250,
    oldPrice: 299,
    weight: "Half Bird",
    image: "https://www.themealdb.com/images/media/meals/qptpvt1487339892.jpg"
  },
  {
    name: "Mutton Curry",
    category: "ROYAL ROGAN",
    group: "Mutton",
    price: 280,
    oldPrice: 330,
    weight: "1 Bowl",
    image: "https://www.themealdb.com/images/media/meals/vvstvq1487342592.jpg"
  },
  {
    name: "Mutton Fry",
    category: "SPICED CHOPS",
    group: "Mutton",
    price: 295,
    oldPrice: 345,
    weight: "250 g",
    image: "https://www.themealdb.com/images/media/meals/8xuvhj1763794991.jpg"
  },
  {
    name: "Fish Curry",
    category: "COASTAL SPECIAL",
    group: "Fish",
    price: 210,
    oldPrice: 250,
    weight: "1 Bowl",
    image: "https://www.themealdb.com/images/media/meals/r7mcjm1780261264.jpg"
  }
];

function NonVeg() {
  return (
    <CatalogPage
      eyebrow="CHEF'S KITCHEN · RATTAIAH MART"
      titleLine1="BOLD SPICES."
      titleLine2="SIGNATURE DISHES."
      subtitle="Prepared chicken, mutton, and coastal fish specials cooked fresh with authentic spices and rich flavours."
      videoUrl="https://assets.mixkit.co/videos/49231/49231-720.mp4"
      posterUrl="https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=1600"
      categories={NONVEG_CATEGORIES}
      products={NONVEG_PRODUCTS}
      searchPlaceholder="Search biryani, curry, tikka, fish..."
      itemsPerPage={9}
      legalNote="GOOD FOOD. GREAT FLAVOUR."
    />
  );
}

export default NonVeg;
