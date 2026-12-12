
import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./cartSlice.js";
import "./Bar.css";
import { toast } from "react-toastify";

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
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=600"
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
    image: "https://images.unsplash.com/photo-1532634896-26909d0d4b6b?w=600"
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

  // Redux cart
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart);

  // Calculate total quantity in cart
  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Filter drinks
  const filteredDrinks = drinks.filter((drink) => {
    const matchesCategory =
      category === "All" || drink.category === category;

    const matchesSearch =
      drink.name.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Add drink to shared Redux cart
  const handleAddToCart = (drink) => {
    dispatch(addToCart(drink));

    toast.success(`${drink.name} added to cart!`);
  };

  return (
    <div className="bar-page">

      {/* HERO SECTION */}
      <section className="bar-hero">
        <div className="bar-hero-image">
          <img
            src="https://images.unsplash.com/photo-1608270586620-248524c67de9?w=1600"
            alt="Beverage collection"
          />
        </div>

        <div className="bar-hero-content">
          <p className="bar-label">THE RATTAIAH COLLECTION</p>

          <h1>
            QUALITY YOU CAN TASTE.
            <br />
            <span>EXPERIENCES TO REMEMBER.</span>
          </h1>

          <div className="bar-hero-line"></div>

          <p className="bar-hero-description">
            Discover our carefully presented beverage collection,
            selected for distinctive flavours, quality and memorable
            moments at Rattaiah Mart.
          </p>

          <div className="bar-hero-buttons">
            <a href="#bar-products" className="bar-primary-btn">
              EXPLORE COLLECTION →
            </a>

            <a href="#bar-story" className="bar-secondary-btn">
              OUR STORY
            </a>
          </div>

          <div className="bar-benefits">
            <span>✦ Curated Collection</span>
            <span>✦ Quality Selection</span>
            <span>✦ Great Experience</span>
          </div>
        </div>

        <div className="bar-hero-number">01 / COLLECTION</div>
      </section>

      {/* COLLECTION CATEGORIES */}
      <section className="bar-categories">
        <div className="bar-section-intro">
          <p>FIND YOUR FAVOURITE</p>
          <h2>Explore Our Collection</h2>
          <span>
            Browse through our different beverage selections.
          </span>
        </div>

        <div className="bar-category-grid">
          {categories.map((item) => (
            <button
              key={item.name}
              className={category === item.name ? "chosen" : ""}
              onClick={() => setCategory(item.name)}
            >
              <span>{item.icon}</span>
              <strong>{item.name}</strong>
              <small>
                {category === item.name ? "SELECTED" : "EXPLORE"}
              </small>
            </button>
          ))}
        </div>
      </section>

      {/* FEATURED COLLECTION */}
      <section className="bar-promo">
        <div className="bar-promo-content">
          <p>FEATURED COLLECTION</p>
          <h2>
            Discover Something
            <br />
            <span>Distinctive.</span>
          </h2>
          <p>
            Explore a collection presented with attention
            to quality, detail and experience.
          </p>
          <a href="#bar-products">EXPLORE NOW →</a>
        </div>

        <div className="bar-promo-image">
          <img
            src="https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=900"
            alt="Featured collection"
          />
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="bar-products" id="bar-products">
        <div className="bar-heading">
          <div>
            <p>HANDPICKED FOR YOU</p>
            <h2>Our Collection</h2>
          </div>

          <div className="bar-search">
            <input
              type="text"
              placeholder="Search collection..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <span>⌕</span>
          </div>
        </div>

        {/* REDUX CART COUNT */}
        <div className="bar-product-count">
          <span>{filteredDrinks.length} ITEMS</span>

          <span>
            YOUR SELECTED CATEGORY: {category.toUpperCase()}
          </span>

          <Link to="/cart">
            CART: {totalCartItems} | VIEW CART ↗
          </Link>
        </div>

        <div className="bar-product-grid">
          {filteredDrinks.map((drink) => (
            <div className="bar-product-card" key={drink.name}>
              <div className="bar-product-image">
                <span className="bar-product-tag">
                  {drink.category}
                </span>

                <img src={drink.image} alt={drink.name} />
              </div>

              <div className="bar-product-info">
                <p className="bar-product-category">
                  {drink.category.toUpperCase()} COLLECTION
                </p>

                <h3>{drink.name}</h3>
                <p>{drink.description}</p>

                <div className="bar-product-bottom">
                  <strong>₹{drink.price}</strong>

                  <button
                    type="button"
                    onClick={() => handleAddToCart(drink)}
                  >
                    ADD TO CART +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredDrinks.length === 0 && (
          <p className="bar-empty">
            No items found. Try another search.
          </p>
        )}
      </section>

      {/* OUR STORY */}
      <section className="bar-story" id="bar-story">
        <div className="bar-story-image">
          <img
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1000"
            alt="Collection experience"
          />
        </div>

        <div className="bar-story-content">
          <p>THE RATTAIAH EXPERIENCE</p>
          <h2>
            Good Taste.
            <br />
            <span>Great Moments.</span>
          </h2>

          <div className="bar-story-line"></div>

          <p>
            We believe every great experience begins with
            quality and attention to detail. Discover the
            Rattaiah Mart collection and enjoy a thoughtful
            shopping experience.
          </p>

          <Link to="/aboutus">DISCOVER OUR STORY →</Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bar-footer">
        <div className="bar-footer-brand">
          <h2>♧ RATTAIAH MART.</h2>
          <p>Quality, taste and memorable experiences.</p>
        </div>

        <div>
          <h3>QUICK LINKS</h3>
          <Link to="/home">Home</Link>
          <Link to="/veg">Vegetarian</Link>
          <Link to="/nonveg">Non-Vegetarian</Link>
          <Link to="/bar">Bar Collection</Link>
        </div>

        <div>
          <h3>COMPANY</h3>
          <Link to="/aboutus">About Us</Link>
          <p>Our Collection</p>
          <p>Contact</p>
        </div>

        <div>
          <h3>CONTACT</h3>
          <p>Hyderabad, Telangana</p>
          <p>+91 98765 43210</p>
          <p>info@rattaiahmart.com</p>
        </div>
      </footer>

      <div className="bar-copyright">
        © 2026 RATTAIAH MART. ALL RIGHTS RESERVED.
        <p>
          Alcohol sales and service are subject to applicable local
          laws and age restrictions.
        </p>
      </div>

    </div>
  );
}

export default Bar;