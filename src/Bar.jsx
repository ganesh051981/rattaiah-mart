import { useMemo, useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./cartSlice.js";
import { toast } from "react-toastify";
import SiteFooter from "./components/SiteFooter.jsx";
import "./Bar.css";

const drinks = [
  {
    name: "Classic Pilsner",
    category: "Pilsner",
    description: "Crisp and refreshing",
    price: 180,
    image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=600"
  },
  {
    name: "Wheat Lager",
    category: "Lager",
    description: "Smooth and balanced",
    price: 200,
    image:
      "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Dark Lager",
    category: "Dark",
    description: "Rich malt character",
    price: 220,
    image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=600"
  },
  {
    name: "Premium Craft",
    category: "Craft",
    description: "Distinctive craft flavour",
    price: 250,
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600"
  },
  {
    name: "Golden Brew",
    category: "Lager",
    description: "Light golden style",
    price: 190,
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600"
  },
  {
    name: "Classic Malt",
    category: "Dark",
    description: "Deep malt-inspired taste",
    price: 210,
    image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=600"
  }
];

const categories = [
  { name: "All", icon: "✦" },
  { name: "Pilsner", icon: "◈" },
  { name: "Lager", icon: "◇" },
  { name: "Dark", icon: "◆" },
  { name: "Craft", icon: "✧" }
];

function Bar() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [addedName, setAddedName] = useState(null);
  const timerRef = useRef(null);

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const getQty = (name) => {
    const found = cartItems.find((i) => i.name === name);
    return found ? found.quantity : 0;
  };

  const filteredDrinks = useMemo(() => {
    const list = drinks.filter((drink) => {
      const matchesCategory =
        category === "All" || drink.category === category;
      const matchesSearch = drink.name
        .toLowerCase()
        .includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (sortBy === "low") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "high") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, search, sortBy]);

  const handleAddToCart = (drink) => {
    dispatch(addToCart(drink));
    toast.success(`${drink.name} added to cart!`);
    setAddedName(drink.name);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setAddedName(null), 1000);
  };

  return (
    <div className="rm-page bar-page">
      {/* HERO */}
      <section className="rm-hero">
        <img
          className="rm-hero-bg"
          src="https://images.unsplash.com/photo-1608270586620-248524c67de9?w=1600"
          alt="Rattaiah Bar beverage collection"
        />
        <div className="rm-hero-overlay" />

        <div className="rm-hero-inner">
          <p className="rm-eyebrow">THE RATTAIAH CELLAR · COLLECTION</p>
          <h1>
            QUALITY YOU CAN TASTE.
            <span>EXPERIENCES TO REMEMBER.</span>
          </h1>
          <div className="rm-hero-rule" />
          <p className="rm-hero-desc">
            Discover our carefully curated beverage collection — crisp
            pilsners, smooth lagers, rich dark malts, and signature craft pours.
          </p>
          <div className="rm-hero-actions">
            <a href="#bar-products" className="rm-btn-gold">
              EXPLORE COLLECTION <span>→</span>
            </a>
            <Link to="/cart" className="rm-btn-outline">
              VIEW CART ({totalCartItems})
            </Link>
          </div>
        </div>
      </section>

      {/* COLLECTION BROWSER */}
      <section className="bar-collection-sec" id="bar-products">
        <div className="rm-container">
          <div className="bar-head">
            <div>
              <p className="rm-eyebrow">HANDPICKED FOR YOU</p>
              <h2 className="rm-serif">Our Cellar Collection.</h2>
            </div>
            <Link to="/cart" className="rm-btn-forest">
              VIEW CART ({totalCartItems}) ↗
            </Link>
          </div>

          <div className="rm-toolbar">
            <div className="rm-filter-group" role="tablist" aria-label="Beverage style">
              {categories.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  className={`rm-filter-pill ${
                    category === item.name ? "is-active" : ""
                  }`}
                  onClick={() => setCategory(item.name)}
                >
                  {item.icon} {item.name}
                </button>
              ))}
            </div>

            <div className="rm-controls-right">
              <div className="rm-search-box">
                <span aria-hidden="true">⌕</span>
                <input
                  type="text"
                  placeholder="Search collection..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                className="rm-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort beverages by price"
              >
                <option value="featured">Sort: Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {filteredDrinks.length > 0 ? (
            <div className="rm-product-grid">
              {filteredDrinks.map((drink) => {
                const qty = getQty(drink.name);

                return (
                  <article className="rm-card" key={drink.name}>
                    <div className="rm-card-media">
                      <img src={drink.image} alt={drink.name} loading="lazy" />
                      <span className="rm-card-badge is-gold">
                        {drink.category}
                      </span>
                      {qty > 0 && (
                        <span className="rm-card-qty">In Cart: {qty}</span>
                      )}
                    </div>

                    <div className="rm-card-body">
                      <p className="rm-card-cat">{drink.category} COLLECTION</p>
                      <h3>{drink.name}</h3>
                      <p className="rm-card-sub">{drink.description}</p>

                      <div className="rm-card-footer">
                        <div className="rm-price">
                          <strong>₹{drink.price}</strong>
                        </div>

                        <button
                          type="button"
                          className={`rm-add-btn ${
                            addedName === drink.name ? "is-added" : ""
                          }`}
                          onClick={() => handleAddToCart(drink)}
                        >
                          {addedName === drink.name ? "ADDED ✓" : "+ ADD"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="bar-empty">
              No beverages found. Try another style or search term.
            </p>
          )}
        </div>
      </section>

      {/* CELLAR STORY */}
      <section className="bar-story-sec">
        <div className="rm-container bar-story-grid">
          <div className="bar-story-img">
            <img
              src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1000"
              alt="Rattaiah Bar ambiance"
              loading="lazy"
            />
          </div>
          <div className="bar-story-copy">
            <p className="rm-eyebrow">THE RATTAIAH EXPERIENCE</p>
            <h2 className="rm-serif">
              Good Taste. <span>Great Moments.</span>
            </h2>
            <p>
              Every pour in the Rattaiah collection is selected for character,
              clarity, and balance. Enjoy chilled delivery alongside your
              kitchen and produce favourites.
            </p>
            <Link to="/aboutus" className="rm-btn-forest">
              DISCOVER OUR STORY ↗
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter legalNote="ALCOHOL SALES & SERVICE ARE SUBJECT TO APPLICABLE LOCAL LAWS AND AGE RESTRICTIONS." />
    </div>
  );
}

export default Bar;
