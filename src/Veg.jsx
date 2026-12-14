
import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./cartSlice.js";
import { toast } from "react-toastify";
import "./Veg.css";

const products = [
  {
    name: "Fresh Red Tomatoes",
    price: 39,
    oldPrice: 55,
    weight: "1 kg",
    category: "Veg",
    image:
      "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=700"
  },
  {
    name: "Organic Bananas",
    price: 49,
    oldPrice: 65,
    weight: "1 dozen",
    category: "Veg",
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=700"
  },
  {
    name: "Farm Fresh Carrots",
    price: 45,
    oldPrice: 60,
    weight: "1 kg",
    category: "Veg",
    image:
      "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=700"
  },
  {
    name: "Fresh Broccoli",
    price: 65,
    oldPrice: 85,
    weight: "500 g",
    category: "Veg",
    image:
      "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=700"
  },
  {
    name: "Green Capsicum",
    price: 35,
    oldPrice: 50,
    weight: "500 g",
    category: "Veg",
    image:
      "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=700"
  },
  {
    name: "Fresh Onions",
    price: 40,
    oldPrice: 55,
    weight: "1 kg",
    category: "Veg",
    image:
      "https://images.unsplash.com/photo-1508747703725-719777637510?w=700"
  }
];

const categories = [
  {
    name: "Fresh Vegetables",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400"
  },
  {
    name: "Fresh Fruits",
    image:
      "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400"
  },
  {
    name: "Leafy Greens",
    image:
      "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400"
  },
  {
    name: "Organic Foods",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400"
  }
];

function Veg() {
  const [search, setSearch] = useState("");

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="veg-page">

      {/* HERO */}

      <section className="veg-hero">
        <img
          className="veg-hero-bg"
          src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1600"
          alt="Fresh vegetables"
        />

        <div className="veg-hero-overlay"></div>

        <div className="veg-hero-content">
          <p className="veg-eyebrow">FRESH FROM THE FARM · RATTAIAH MART</p>

          <h1>
            GOOD FOOD.
            <span>GREENER LIFE.</span>
          </h1>

          <div className="veg-line"></div>

          <p className="veg-hero-description">
            Bring home the goodness of nature with fresh vegetables,
            delicious fruits and carefully selected everyday essentials.
            Freshness you can see, quality you can trust.
          </p>

          <div className="veg-hero-buttons">
            <a href="#veg-products" className="veg-primary-btn">
              EXPLORE PRODUCTS <span>→</span>
            </a>

            <Link to="/aboutus" className="veg-secondary-btn">
              OUR STORY ↗
            </Link>
          </div>
        </div>

        <div className="veg-hero-note">
          FRESHNESS YOU CAN TRUST — EVERY SINGLE DAY
        </div>
      </section>

      {/* BENEFITS */}

      <section className="veg-benefits">
        <div><span>✦</span> FARM FRESH QUALITY</div>
        <div><span>✦</span> CAREFULLY SELECTED</div>
        <div><span>✦</span> GREAT EVERYDAY VALUE</div>
        <div><span>✦</span> FRESHNESS YOU TRUST</div>
      </section>

      {/* CATEGORIES */}

      <section className="veg-categories">
        <div className="veg-section-heading">
          <div>
            <p className="veg-eyebrow">EXPLORE OUR SELECTION</p>
            <h2>Freshness in Every Category.</h2>
          </div>

          <p className="veg-heading-description">
            Discover everyday essentials selected to bring freshness
            and goodness to your table.
          </p>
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
        <div className="veg-offer-content">
          <p className="veg-eyebrow">A LITTLE MORE FRESHNESS</p>

          <h2>
            GOODNESS THAT
            <span> GROWS WITH YOU.</span>
          </h2>

          <p>
            Make every meal special with fresh picks and everyday
            favourites from Rattaiah Mart.
          </p>

          <a href="#veg-products" className="veg-offer-btn">
            SHOP FRESH PICKS ↗
          </a>
        </div>

        <div className="veg-offer-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000"
            alt="Fresh market vegetables"
          />
        </div>
      </section>

      {/* PRODUCTS */}

      <section className="veg-products" id="veg-products">
        <div className="veg-section-heading veg-product-heading">
          <div>
            <p className="veg-eyebrow">HANDPICKED FOR YOU</p>
            <h2>Fresh Vegetable Picks.</h2>
          </div>

          <div className="veg-product-actions">
            <div className="veg-search">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search vegetables..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <Link to="/cart" className="veg-cart-link">
              VIEW CART <span>({totalCartItems})</span> ↗
            </Link>
          </div>
        </div>

        <div className="veg-product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => {
              const discount = Math.round(
                ((product.oldPrice - product.price) / product.oldPrice) * 100
              );

              return (
                <div className="veg-product-card" key={product.name}>
                  <div className="veg-product-image">
                    <img src={product.image} alt={product.name} />
                    <span>{discount}% OFF</span>
                  </div>

                  <div className="veg-product-info">
                    <p className="veg-product-label">FRESH COLLECTION</p>

                    <h3>{product.name}</h3>

                    <p className="veg-product-weight">{product.weight}</p>

                    <div className="veg-product-price">
                      <strong>₹{product.price}</strong>
                      <del>₹{product.oldPrice}</del>
                    </div>

                    <button onClick={() => handleAddToCart(product)}>
                      ADD TO CART <span>+</span>
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="veg-no-results">
              No vegetables found. Try another search.
            </p>
          )}
        </div>
      </section>

      {/* BRAND PROMISE */}

      <section className="veg-promise">
        <p className="veg-eyebrow">THE RATTAIAH MART PROMISE</p>

        <h2>
          MORE THAN GROCERIES.
          <span> IT'S A WAY OF LIFE.</span>
        </h2>

        <div className="veg-promise-grid">
          <div>
            <strong>01</strong>
            <h3>Freshness First</h3>
            <p>Fresh selections for your everyday needs.</p>
          </div>

          <div>
            <strong>02</strong>
            <h3>Quality Matters</h3>
            <p>Carefully selected products you can trust.</p>
          </div>

          <div>
            <strong>03</strong>
            <h3>Honest Value</h3>
            <p>Everyday essentials at great value.</p>
          </div>

          <div>
            <strong>04</strong>
            <h3>Customer First</h3>
            <p>Your satisfaction is always important to us.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="veg-footer">
        <div className="veg-footer-brand">
          <h2>RATTAIAH MART</h2>
          <span>FRESHNESS</span>
          <p>
            Bringing freshness, quality and goodness to your
            everyday shopping experience.
          </p>
        </div>

        <div>
          <h3>EXPLORE</h3>
          <Link to="/home">Home</Link>
          <Link to="/veg">Vegetables</Link>
          <Link to="/nonveg">Non-Veg</Link>
          <Link to="/bar">Bar</Link>
        </div>

        <div>
          <h3>QUICK LINKS</h3>
          <Link to="/aboutus">About Us</Link>
          <Link to="/cart">My Cart</Link>
          <a href="#veg-products">Shop Products</a>
        </div>

        <div>
          <h3>OUR PROMISE</h3>
          <p>Freshness every day.</p>
          <p>Quality you can trust.</p>
          <p>Goodness in every choice.</p>
        </div>
      </footer>

      <div className="veg-copyright">
        <span>© 2026 RATTAIAH MART. ALL RIGHTS RESERVED.</span>
        <span>FRESHNESS YOU CAN TRUST.</span>
      </div>

    </div>
  );
}

export default Veg;