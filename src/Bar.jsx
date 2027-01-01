import CatalogPage from "./components/CatalogPage.jsx";

const BAR_CATEGORIES = ["All", "Pilsner", "Lager", "Dark", "Craft"];

const BAR_PRODUCTS = [
  {
    name: "Classic Pilsner",
    category: "Pilsner",
    description: "Crisp and refreshing",
    price: 180,
    oldPrice: 210,
    image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=600"
  },
  {
    name: "Wheat Lager",
    category: "Lager",
    description: "Smooth citrus-wheat balance",
    price: 200,
    oldPrice: 230,
    image: "https://www.thecocktaildb.com/images/media/drink/wwqrsw1441248662.jpg"
  },
  {
    name: "Dark Lager",
    category: "Dark",
    description: "Rich roasted malt character",
    price: 220,
    oldPrice: 255,
    image: "https://www.thecocktaildb.com/images/media/drink/rwpswp1454511017.jpg"
  },
  {
    name: "Premium Craft",
    category: "Craft",
    description: "Distinctive small-batch craft flavour",
    price: 250,
    oldPrice: 290,
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600"
  },
  {
    name: "Golden Brew",
    category: "Lager",
    description: "Light golden crisp style",
    price: 190,
    oldPrice: 220,
    image: "https://www.thecocktaildb.com/images/media/drink/xxyywq1454511117.jpg"
  },
  {
    name: "Classic Malt",
    category: "Dark",
    description: "Deep caramel malt-inspired taste",
    price: 210,
    oldPrice: 245,
    image: "https://www.thecocktaildb.com/images/media/drink/wwuvxv1472668899.jpg"
  },
  {
    name: "Bohemian Pilsner",
    category: "Pilsner",
    description: "Floral hop aroma & clean finish",
    price: 195,
    oldPrice: 225,
    image: "https://www.thecocktaildb.com/images/media/drink/qxprxr1454511520.jpg"
  },
  {
    name: "Amber Craft Ale",
    category: "Craft",
    description: "Toasted caramel & bright hop notes",
    price: 260,
    oldPrice: 295,
    image: "https://www.thecocktaildb.com/images/media/drink/xsqrup1441249130.jpg"
  },
  {
    name: "Velvet Stout",
    category: "Dark",
    description: "Creamy espresso & dark cocoa body",
    price: 240,
    oldPrice: 275,
    image: "https://www.thecocktaildb.com/images/media/drink/swqurw1454512730.jpg"
  },
  {
    name: "Citrus Hops IPA",
    category: "Craft",
    description: "Bold tropical citrus hop profile",
    price: 270,
    oldPrice: 310,
    image: "https://www.thecocktaildb.com/images/media/drink/svsxsv1454511666.jpg"
  },
  {
    name: "Reserve Pale Lager",
    category: "Lager",
    description: "Cold-filtered smooth pale pour",
    price: 205,
    oldPrice: 240,
    image: "https://www.thecocktaildb.com/images/media/drink/upvtyt1441249023.jpg"
  },
  {
    name: "Dry Crisp Pils",
    category: "Pilsner",
    description: "Ultra-crisp European pilsner style",
    price: 185,
    oldPrice: 215,
    image: "https://www.thecocktaildb.com/images/media/drink/qywpvt1454512546.jpg"
  }
];

function Bar() {
  return (
    <CatalogPage
      eyebrow="THE RATTAIAH CELLAR · COLLECTION"
      titleLine1="CHILLED POURS."
      titleLine2="CRAFTED CHARACTER."
      subtitle="Explore pilsners, wheat lagers, dark malts, and small-batch craft selections — served cold."
      videoUrl="https://assets.mixkit.co/videos/8692/8692-1080.mp4"
      posterUrl="https://images.unsplash.com/photo-1608270586620-248524c67de9?w=1600"
      categories={BAR_CATEGORIES}
      products={BAR_PRODUCTS}
      searchPlaceholder="Search pilsner, lager, stout, craft..."
      itemsPerPage={9}
      legalNote="ALCOHOL SALES & SERVICE ARE SUBJECT TO APPLICABLE LOCAL LAWS AND AGE RESTRICTIONS."
    />
  );
}

export default Bar;
