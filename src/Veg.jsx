import { useMemo, useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./cartSlice.js";
import { toast } from "react-toastify";
import SiteFooter from "./components/SiteFooter.jsx";
import "./Veg.css";

const products = [
  {
    name: "Fresh Red Tomatoes",
    price: 39,
    oldPrice: 55,
    weight: "1 kg",
    category: "Veg",
    group: "Vegetables",
    image:
      "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=700"
  },
  {
    name: "Organic Bananas",
    price: 49,
    oldPrice: 65,
    weight: "1 dozen",
    category: "Veg",
    group: "Fruits",
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=700"
  },
  {
    name: "Farm Fresh Carrots",
    price: 45,
    oldPrice: 60,
    weight: "1 kg",
    category: "Veg",
    group: "Vegetables",
    image:
      "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=700"
  },
  {
    name: "Fresh Broccoli",
    price: 65,
    oldPrice: 85,
    weight: "500 g",
    category: "Veg",
    group: "Vegetables",
    image:
      "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=700"
  },
  {
    name: "Green Capsicum",
    price: 35,
    oldPrice: 50,
    weight: "500 g",
    category: "Veg",
    group: "Vegetables",
    image:
      "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=700"
  },
  {
    name: "Fresh Onions",
    price: 40,
    oldPrice: 55,
    weight: "1 kg",
    category: "Veg",
    group: "Vegetables",
    image:
      "https://images.unsplash.com/photo-1508747703725-719777637510?w=700"
  }
];

const categories = [
  {
    name: "Fresh Vegetables",
    filterKey: "Vegetables",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500"
  },
  {
    name: "Fresh Fruits",
    filterKey: "Fruits",
    image:
      "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=500"
  },
  {
    name: "Leafy & Greens",
    filterKey: "Vegetables",
    image:
      "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500"
  },
  {
    name: "Organic Picks",
    filterKey: "All",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500"
  }
];

function Veg() {
  const [search, setSearch] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("All");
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

  const filteredProducts = useMemo(() => {
    const list = products.filter((product) => {
      const matchesGroup =
        selectedGroup === "All" || product.group === selectedGroup;
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());
      return matchesGroup && matchesSearch;
    });

    if (sortBy === "low") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "high") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [search, selectedGroup, sortBy]);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart!`);
    setAddedName(product.name);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setAddedName(null), 1000);
  };

  return (
    <div className="rm-page veg-page">
      {/* HERO */}
      <section className="rm-hero">
        <img
          className="rm-hero-bg"
          src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1600"
          alt="Fresh vegetables"
        />
        <div className="rm-hero-overlay" />

        <div className="rm-hero-inner">
          <p className="rm-eyebrow">FRESH FROM THE FARM · RATTAIAH MART</p>
          <h1>
            GOOD FOOD.
            <span>GREENER LIFE.</span>
          </h1>
          <div className="rm-hero-rule" />
          <p className="rm-hero-desc">
            Bring home the goodness of nature with fresh vegetables, orchard
            fruits, and carefully selected everyday essentials.
          </p>
          <div className="rm-hero-actions">
            <a href="#veg-products" className="rm-btn-gold">
              EXPLORE PRODUCE <span>→</span>
            </a>
            <Link to="/cart" className="rm-btn-outline">
              VIEW CART ({totalCartItems})
            </Link>
          </div>
        </div>
      </section>

      {/* CATEGORY THUMBNAILS */}
      <section className="veg-section">
        <div className="rm-container">
          <div className="veg-head">
            <div>
              <p className="rm-eyebrow">EXPLORE OUR SELECTION</p>
              <h2 className="rm-serif">Freshness in Every Aisle.</h2>
            </div>
            <p className="veg-head-note">
              Click a produce category to filter our daily harvest below.
            </p>
          </div>

          <div className="veg-cat-grid">
            {categories.map((cat, idx) => (
              <a
                href="#veg-products"
                key={cat.name}
                className={`veg-cat-card ${
                  selectedGroup === cat.filterKey ? "is-selected" : ""
                }`}
                onClick={() => setSelectedGroup(cat.filterKey)}
              >
                <div className="veg-cat-img">
                  <img src={cat.image} alt={cat.name} loading="lazy" />
                  <span>0{idx + 1}</span>
                </div>
                <div className="veg-cat-body">
                  <h3>{cat.name}</h3>
                  <span>EXPLORE ↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="veg-products-sec" id="veg-products">
        <div className="rm-container">
          <div className="veg-head">
            <div>
              <p className="rm-eyebrow">HANDPICKED FOR YOU</p>
              <h2 className="rm-serif">Fresh Produce Picks.</h2>
            </div>
            <Link to="/cart" className="rm-btn-forest">
              VIEW CART ({totalCartItems}) ↗
            </Link>
          </div>

          <div className="rm-toolbar">
            <div className="rm-filter-group" role="tablist" aria-label="Produce category">
              {["All", "Vegetables", "Fruits"].map((grp) => (
                <button
                  key={grp}
                  type="button"
                  className={`rm-filter-pill ${
                    selectedGroup === grp ? "is-active" : ""
                  }`}
                  onClick={() => setSelectedGroup(grp)}
                >
                  {grp}
                </button>
              ))}
            </div>

            <div className="rm-controls-right">
              <div className="rm-search-box">
                <span aria-hidden="true">⌕</span>
                <input
                  type="text"
                  placeholder="Search vegetables or fruits..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                className="rm-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort produce by price"
              >
                <option value="featured">Sort: Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="rm-product-grid">
              {filteredProducts.map((product) => {
                const discount = Math.round(
                  ((product.oldPrice - product.price) / product.oldPrice) * 100
                );
                const qty = getQty(product.name);

                return (
                  <article className="rm-card" key={product.name}>
                    <div className="rm-card-media">
                      <img src={product.image} alt={product.name} loading="lazy" />
                      <span className="rm-card-badge">{discount}% OFF</span>
                      {qty > 0 && (
                        <span className="rm-card-qty">In Cart: {qty}</span>
                      )}
                    </div>

                    <div className="rm-card-body">
                      <p className="rm-card-cat">{product.group}</p>
                      <h3>{product.name}</h3>
                      <p className="rm-card-sub">{product.weight}</p>

                      <div className="rm-card-footer">
                        <div className="rm-price">
                          <strong>₹{product.price}</strong>
                          <del>₹{product.oldPrice}</del>
                        </div>

                        <button
                          type="button"
                          className={`rm-add-btn ${
                            addedName === product.name ? "is-added" : ""
                          }`}
                          onClick={() => handleAddToCart(product)}
                        >
                          {addedName === product.name ? "ADDED ✓" : "+ ADD"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="veg-empty">
              No produce matched your search. Try clearing the filter.
            </p>
          )}
        </div>
      </section>

      <SiteFooter legalNote="FRESHNESS YOU CAN TRUST." />
    </div>
  );
}

export default Veg;
