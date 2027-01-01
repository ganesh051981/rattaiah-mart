import { useMemo, useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./cartSlice.js";
import { toast } from "react-toastify";
import SiteFooter from "./components/SiteFooter.jsx";
import "./NonVeg.css";

const dishes = [
  {
    name: "Chicken Biryani",
    category: "CHEF'S SPECIAL",
    group: "Chicken",
    price: 180,
    oldPrice: 220,
    weight: "1 Plate",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700"
  },
  {
    name: "Mutton Biryani",
    category: "SIGNATURE DISH",
    group: "Mutton",
    price: 260,
    oldPrice: 300,
    weight: "1 Plate",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=700"
  },
  {
    name: "Chicken 65",
    category: "POPULAR PICK",
    group: "Chicken",
    price: 150,
    oldPrice: 180,
    weight: "250 g",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700"
  },
  {
    name: "Fish Fry",
    category: "FRESH SPECIAL",
    group: "Fish",
    price: 190,
    oldPrice: 230,
    weight: "2 Pieces",
    image:
      "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=700"
  },
  {
    name: "Grilled Chicken",
    category: "CHEF'S SPECIAL",
    group: "Chicken",
    price: 240,
    oldPrice: 290,
    weight: "Half Portion",
    image:
      "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=700"
  },
  {
    name: "Chicken Tikka",
    category: "POPULAR PICK",
    group: "Chicken",
    price: 170,
    oldPrice: 200,
    weight: "250 g",
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=700"
  }
];

const categories = [
  {
    number: "01",
    name: "Chicken",
    subtitle: "Biryanis, tikkas & crispy starters",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600"
  },
  {
    number: "02",
    name: "Mutton",
    subtitle: "Slow-cooked royal cuts & spices",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=600"
  },
  {
    number: "03",
    name: "Fish",
    subtitle: "Coastal pan-seared specials",
    image:
      "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=600"
  }
];

function NonVeg() {
  const [selectedGroup, setSelectedGroup] = useState("All");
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

  const filteredDishes = useMemo(() => {
    const list = dishes.filter((dish) => {
      const matchesGroup =
        selectedGroup === "All" || dish.group === selectedGroup;
      const matchesSearch = dish.name
        .toLowerCase()
        .includes(search.toLowerCase());
      return matchesGroup && matchesSearch;
    });

    if (sortBy === "low") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "high") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [selectedGroup, search, sortBy]);

  const handleAddToCart = (dish) => {
    dispatch(addToCart(dish));
    toast.success(`${dish.name} added to cart!`);
    setAddedName(dish.name);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setAddedName(null), 1000);
  };

  return (
    <div className="rm-page nonveg-page">
      {/* HERO */}
      <section className="rm-hero">
        <img
          className="rm-hero-bg"
          src="https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=1600"
          alt="Non-vegetarian culinary specials"
        />
        <div className="rm-hero-overlay" />

        <div className="rm-hero-inner">
          <p className="rm-eyebrow">QUALITY YOU CAN TASTE · RATTAIAH MART</p>
          <h1>
            BOLD SPICES.
            <span>GREAT FLAVOUR.</span>
          </h1>
          <div className="rm-hero-rule" />
          <p className="rm-hero-desc">
            From aromatic Hyderabadi Chicken &amp; Mutton Biryani to coastal
            fish fry and charred grills — crafted fresh for every table.
          </p>
          <div className="rm-hero-actions">
            <a href="#nonveg-products" className="rm-btn-gold">
              EXPLORE MENU <span>→</span>
            </a>
            <Link to="/cart" className="rm-btn-outline">
              VIEW CART ({totalCartItems})
            </Link>
          </div>
        </div>
      </section>

      {/* CATEGORY PANELS */}
      <section className="nv-cats">
        <div className="rm-container">
          <div className="nv-head">
            <div>
              <p className="rm-eyebrow">EXPLORE OUR KITCHEN</p>
              <h2 className="rm-serif">Chicken, Mutton &amp; Fish.</h2>
            </div>
            <p className="nv-head-note">
              Select a specialty to filter our freshly prepared dishes.
            </p>
          </div>

          <div className="nv-cat-grid">
            {categories.map((cat) => (
              <a
                href="#nonveg-products"
                key={cat.number}
                className={`nv-cat-card ${
                  selectedGroup === cat.name ? "is-selected" : ""
                }`}
                onClick={() => setSelectedGroup(cat.name)}
              >
                <div className="nv-cat-img">
                  <img src={cat.image} alt={cat.name} loading="lazy" />
                  <span>{cat.number}</span>
                </div>
                <div className="nv-cat-body">
                  <div>
                    <h3>{cat.name}</h3>
                    <p>{cat.subtitle}</p>
                  </div>
                  <span className="nv-cat-arrow">↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* DISHES */}
      <section className="nv-products-sec" id="nonveg-products">
        <div className="rm-container">
          <div className="nv-head">
            <div>
              <p className="rm-eyebrow">CHEF'S SELECTION</p>
              <h2 className="rm-serif">Signature Dishes.</h2>
            </div>
            <Link to="/cart" className="rm-btn-forest">
              VIEW CART ({totalCartItems}) ↗
            </Link>
          </div>

          <div className="rm-toolbar">
            <div className="rm-filter-group" role="tablist" aria-label="Non-Veg category">
              {["All", "Chicken", "Mutton", "Fish"].map((grp) => (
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
                  placeholder="Search dishes..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                className="rm-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort dishes by price"
              >
                <option value="featured">Sort: Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {filteredDishes.length > 0 ? (
            <div className="rm-product-grid">
              {filteredDishes.map((dish) => {
                const discount = Math.round(
                  ((dish.oldPrice - dish.price) / dish.oldPrice) * 100
                );
                const qty = getQty(dish.name);

                return (
                  <article className="rm-card" key={dish.name}>
                    <div className="rm-card-media">
                      <img src={dish.image} alt={dish.name} loading="lazy" />
                      <span className="rm-card-badge">{discount}% OFF</span>
                      {qty > 0 && (
                        <span className="rm-card-qty">In Cart: {qty}</span>
                      )}
                    </div>

                    <div className="rm-card-body">
                      <p className="rm-card-cat">{dish.category}</p>
                      <h3>{dish.name}</h3>
                      <p className="rm-card-sub">
                        {dish.group} · {dish.weight}
                      </p>

                      <div className="rm-card-footer">
                        <div className="rm-price">
                          <strong>₹{dish.price}</strong>
                          <del>₹{dish.oldPrice}</del>
                        </div>

                        <button
                          type="button"
                          className={`rm-add-btn ${
                            addedName === dish.name ? "is-added" : ""
                          }`}
                          onClick={() => handleAddToCart(dish)}
                        >
                          {addedName === dish.name ? "ADDED ✓" : "+ ADD"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="nv-empty">
              No dishes found. Try another filter or search term.
            </p>
          )}
        </div>
      </section>

      <SiteFooter legalNote="GOOD FOOD. GREAT FLAVOUR." />
    </div>
  );
}

export default NonVeg;
