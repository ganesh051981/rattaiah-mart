
import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./cartSlice.js";
import "./Veg.css";
import { toast } from "react-toastify";

const products = [
  {
    name: "Fresh Red Tomatoes",
    price: 39,
    oldPrice: 55,
    weight: "1 kg",
    category: "Veg",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600"
  },
  {
    name: "Organic Bananas",
    price: 49,
    oldPrice: 65,
    weight: "1 dozen",
    category: "Veg",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600"
  },
  {
    name: "Farm Fresh Carrots",
    price: 45,
    oldPrice: 60,
    weight: "1 kg",
    category: "Veg",
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=600"
  },
  {
    name: "Fresh Broccoli",
    price: 65,
    oldPrice: 85,
    weight: "500 g",
    category: "Veg",
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=600"
  },
  {
    name: "Green Capsicum",
    price: 35,
    oldPrice: 50,
    weight: "500 g",
    category: "Veg",
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=600"
  },
  {
    name: "Fresh Onions",
    price: 40,
    oldPrice: 55,
    weight: "1 kg",
    category: "Veg",
    image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=600"
  }
];

const categories = [
  {
    name: "Fresh Vegetables",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400"
  },
  {
    name: "Fresh Fruits",
    image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400"
  },
  {
    name: "Leafy Greens",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400"
  },
  {
    name: "Organic Foods",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400"
  }
];

function Veg() {
  const [search, setSearch] = useState("");

  // Redux
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart);

  // Filter products
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  // Add product to cart
  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart!`);
  };

  // Calculate total cart quantity
  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="veg-page">

      {/* HERO SECTION */}
      <section className="veg-hero">
        <div className="veg-hero-content">
          <p className="veg-eyebrow">FRESHNESS YOU CAN TASTE</p>

          <h1>
            GOOD FOOD.
            <span> GREENER LIFE.</span>
          </h1>

          <p className="veg-hero-description">
            From farm-fresh vegetables to everyday essentials,
            discover fresh picks selected to make every meal special.
          </p>

          <div className="veg-hero-buttons">
            <a href="#veg-products" className="veg-primary-btn">
              SHOP FRESH PICKS ↗
            </a>

            <a href="#veg-categories" className="veg-secondary-btn">
              EXPLORE CATEGORIES
            </a>
          </div>

          <div className="veg-hero-note">
            FRESH PICKS. EVERY SINGLE DAY.
          </div>
        </div>

        <div className="veg-hero-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200"
            alt="Fresh vegetables in a grocery store"
          />

          <div className="veg-image-caption">
            <span>01 / FARM FRESH COLLECTION</span>
            <strong>Nature's goodness, delivered to you.</strong>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="veg-benefits">
        <div>✳ &nbsp; FARM FRESH</div>
        <div>✦ &nbsp; QUALITY PRODUCTS</div>
        <div>♡ &nbsp; EVERYDAY VALUE</div>
        <div>✓ &nbsp; CARE YOU CAN TRUST</div>
      </section>

      {/* CATEGORIES */}
      <section className="veg-categories" id="veg-categories">
        <div className="veg-heading">
          <p>EXPLORE OUR COLLECTION</p>
          <h2>FRESH FROM NATURE.</h2>
          <span>Discover everyday goodness in every selection.</span>
        </div>

        <div className="veg-category-grid">
          {categories.map((category, index) => (
            <div className="veg-category-card" key={category.name}>
              <div className="veg-category-image">
                <img src={category.image} alt={category.name} />
                <span>0{index + 1}</span>
              </div>

              <div className="veg-category-info">
                <h3>{category.name}</h3>
                <a href="#veg-products">EXPLORE ↗</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* OFFER BANNER */}
      <section className="veg-offer">
        <div>
          <p>GOOD FOOD. BETTER DEALS.</p>
          <h2>FRESH PICKS, <span>BETTER PRICES.</span></h2>
          <p className="veg-offer-description">
            Save more on selected everyday favourites.
            Fresh quality doesn't have to cost more.
          </p>
          <a href="#veg-products">SHOP THE DEALS ↗</a>
        </div>

        <img
          src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000"
          alt="Fresh healthy vegetable salad"
        />
      </section>

      {/* PRODUCTS */}
      <section className="veg-products" id="veg-products">
        <div className="veg-product-heading">
          <div>
            <p>HANDPICKED FOR YOU</p>
            <h2>POPULAR PICKS.</h2>
          </div>

          <div className="veg-search">
            <input
              type="text"
              placeholder="Search fresh products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <span>⌕</span>
          </div>
        </div>

        {/* REDUX CART COUNT */}
        <div className="veg-cart-count">
          YOUR CART: {totalCartItems} ITEMS
          {" "}
          <Link to="/cart">VIEW CART ↗</Link>
        </div>

        <div className="veg-product-grid">
          {filteredProducts.map((product) => {
            const discount = Math.round(
              (1 - product.price / product.oldPrice) * 100
            );

            return (
              <div className="veg-product-card" key={product.name}>
                <div className="veg-product-image">
                  <img src={product.image} alt={product.name} />
                  <span>{discount}% OFF</span>
                </div>

                <div className="veg-product-info">
                  <p className="veg-product-label">FRESH SELECTION</p>

                  <h3>{product.name}</h3>

                  <p className="veg-product-weight">{product.weight}</p>

                  <div className="veg-product-price">
                    <strong>₹{product.price}</strong>
                    <del>₹{product.oldPrice}</del>
                  </div>

                  <button onClick={() => handleAddToCart(product)}>
                    ADD TO CART +
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <p className="veg-no-results">
            No products found. Try another search.
          </p>
        )}
      </section>

      {/* BRAND PROMISE */}
      <section className="veg-promise">
        <p>THE RATTAIAH PROMISE</p>
        <h2>GOOD FOOD. <span>GOOD CHOICES.</span></h2>

        <div className="veg-promise-grid">
          <div>
            <strong>01</strong>
            <h3>Fresh Selection</h3>
            <p>Carefully selected products for your everyday table.</p>
          </div>

          <div>
            <strong>02</strong>
            <h3>Quality Products</h3>
            <p>Everyday essentials chosen with care.</p>
          </div>

          <div>
            <strong>03</strong>
            <h3>Everyday Value</h3>
            <p>Quality shopping at prices that make sense.</p>
          </div>

          <div>
            <strong>04</strong>
            <h3>Customer Care</h3>
            <p>Here to make your shopping experience better.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="veg-footer">
        <div className="veg-footer-brand">
          <h2>RATTAIAH</h2>
          <span>M A R T</span>
          <p>Fresh choices. Better living.</p>
          <p>Your everyday shopping destination.</p>
        </div>

        <div>
          <h3>SHOP</h3>
          <Link to="/home">Home</Link>
          <Link to="/veg">Vegetables</Link>
          <Link to="/nonveg">Non-Veg</Link>
          <Link to="/bar">Bar Collection</Link>
        </div>

        <div>
          <h3>INFORMATION</h3>
          <Link to="/aboutus">About Us</Link>
          <a href="#veg-categories">Our Products</a>
          <a href="#veg-products">Categories</a>
        </div>

        <div>
          <h3>CONTACT</h3>
          <p>Hyderabad, Telangana</p>
          <p>+91 98765 43210</p>
          <p>info@rattaiahmart.com</p>
        </div>
      </footer>

      <div className="veg-copyright">
        © 2026 RATTAIAH MART. ALL RIGHTS RESERVED.
      </div>

    </div>
  );
}

export default Veg;