
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./cartSlice.js";
import { toast } from "react-toastify";
import "./NonVeg.css";

const dishes = [
  {
    name: "Chicken Biryani",
    category: "CHEF'S SPECIAL",
    price: 180,
    oldPrice: 220,
    weight: "1 Plate",
    image:
      "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=700",
  },
  {
    name: "Mutton Biryani",
    category: "SIGNATURE DISH",
    price: 260,
    oldPrice: 300,
    weight: "1 Plate",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700",
  },
  {
    name: "Chicken 65",
    category: "POPULAR PICK",
    price: 150,
    oldPrice: 180,
    weight: "250 g",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700",
  },
  {
    name: "Fish Fry",
    category: "FRESH SPECIAL",
    price: 190,
    oldPrice: 230,
    weight: "2 Pieces",
    image:
      "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=700",
  },
  {
    name: "Grilled Chicken",
    category: "CHEF'S SPECIAL",
    price: 240,
    oldPrice: 290,
    weight: "Half Portion",
    image:
      "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=700",
  },
  {
    name: "Chicken Tikka",
    category: "POPULAR PICK",
    price: 170,
    oldPrice: 200,
    weight: "250 g",
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=700",
  },
];

const categories = [
  {
    number: "01",
    name: "Chicken Specials",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500",
  },
  {
    number: "02",
    name: "Mutton Specials",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=500",
  },
  {
    number: "03",
    name: "Fish & Seafood",
    image:
      "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500",
  },
];

function NonVeg() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart);

  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleAddToCart = (dish) => {
    dispatch(addToCart(dish));
    toast.success(`${dish.name} added to cart!`);
  };

  return (
    <div className="nonveg-page">

      {/* HERO */}

      <section className="nonveg-hero">
        <img
          className="nonveg-hero-bg"
          src="https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=1600"
          alt="Delicious non vegetarian food"
        />

        <div className="nonveg-hero-overlay"></div>

        <div className="nonveg-hero-content">
          <p className="nonveg-eyebrow">
            QUALITY YOU CAN TASTE · RATTAIAH MART
          </p>

          <h1>
            GOOD FOOD.
            <span>GREAT FLAVOUR.</span>
          </h1>

          <div className="nonveg-line"></div>

          <p className="nonveg-hero-description">
            Discover delicious non-vegetarian favourites,
            carefully selected to make every meal special.
            Enjoy great flavours and memorable moments.
          </p>

          <div className="nonveg-hero-buttons">
            <a href="#nonveg-products" className="nonveg-primary-btn">
              EXPLORE MENU <span>→</span>
            </a>

            <Link to="/aboutus" className="nonveg-secondary-btn">
              OUR STORY ↗
            </Link>
          </div>
        </div>

        <div className="nonveg-hero-note">
          FRESH PICKS. GREAT FLAVOURS. EVERY DAY.
        </div>
      </section>

      {/* BENEFITS */}

      <section className="nonveg-benefits">
        <div><span>✦</span> DELICIOUS SELECTION</div>
        <div><span>✦</span> FLAVOURFUL FAVOURITES</div>
        <div><span>✦</span> GREAT EVERYDAY VALUE</div>
        <div><span>✦</span> FOOD LOVERS' CHOICE</div>
      </section>

      {/* CATEGORIES */}

      <section className="nonveg-categories">
        <div className="nonveg-section-heading">
          <div>
            <p className="nonveg-eyebrow">EXPLORE OUR MENU</p>
            <h2>Find Your Favourite.</h2>
          </div>

          <p className="nonveg-heading-description">
            From delicious chicken dishes to seafood favourites,
            discover something special for every craving.
          </p>
        </div>

        <div className="nonveg-category-grid">
          {categories.map((category) => (
            <a
              href="#nonveg-products"
              className="nonveg-category-card"
              key={category.number}
            >
              <div className="nonveg-category-image">
                <img src={category.image} alt={category.name} />
                <span>{category.number}</span>
              </div>

              <div className="nonveg-category-info">
                <h3>{category.name}</h3>
                <span>EXPLORE ↗</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* FEATURE BANNER */}

      <section className="nonveg-feature">
        <div className="nonveg-feature-content">
          <p className="nonveg-eyebrow">MADE FOR FOOD LOVERS</p>

          <h2>
            BIG FLAVOUR.
            <span>BETTER MOMENTS.</span>
          </h2>

          <p>
            From delicious biryanis to tasty grilled specials,
            bring something special to your table.
          </p>

          <a href="#nonveg-products" className="nonveg-feature-btn">
            DISCOVER MORE ↗
          </a>
        </div>

        <div className="nonveg-feature-image">
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?w=900"
            alt="Grilled food platter"
          />
        </div>
      </section>

      {/* PRODUCTS */}

      <section className="nonveg-products" id="nonveg-products">
        <div className="nonveg-section-heading">
          <div>
            <p className="nonveg-eyebrow">HANDPICKED FOR YOU</p>
            <h2>Popular Dishes.</h2>
          </div>

          <p className="nonveg-heading-description">
            Good food, great flavour and delicious choices.
          </p>
        </div>

        <div className="nonveg-product-actions">
          <p className="nonveg-cart-count">
            YOUR CART: <strong>{totalCartItems} ITEMS</strong>
          </p>

          <Link to="/cart" className="nonveg-cart-link">
            VIEW CART ↗
          </Link>
        </div>

        <div className="nonveg-product-grid">
          {dishes.map((dish) => {
            const discount = Math.round(
              ((dish.oldPrice - dish.price) / dish.oldPrice) * 100
            );

            return (
              <div className="nonveg-product-card" key={dish.name}>
                <div className="nonveg-product-image">
                  <img src={dish.image} alt={dish.name} />

                  <span>{discount}% OFF</span>
                </div>

                <div className="nonveg-product-info">
                  <p className="nonveg-product-category">
                    {dish.category}
                  </p>

                  <h3>{dish.name}</h3>

                  <p className="nonveg-weight">{dish.weight}</p>

                  <div className="nonveg-price">
                    <strong>₹{dish.price}</strong>
                    <del>₹{dish.oldPrice}</del>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddToCart(dish)}
                  >
                    ADD TO CART <span>+</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* PROMISE */}

      <section className="nonveg-promise">
        <p className="nonveg-eyebrow">THE RATTAIAH MART PROMISE</p>

        <h2>
          GOOD FOOD.
          <span>GOOD CHOICES.</span>
        </h2>

        <div className="nonveg-promise-grid">
          <div>
            <strong>01</strong>
            <h3>Fresh Selection</h3>
            <p>Carefully selected food choices.</p>
          </div>

          <div>
            <strong>02</strong>
            <h3>Quality Products</h3>
            <p>Quality in every selection.</p>
          </div>

          <div>
            <strong>03</strong>
            <h3>Everyday Value</h3>
            <p>Great food at fair prices.</p>
          </div>

          <div>
            <strong>04</strong>
            <h3>Customer Care</h3>
            <p>Here to make your experience better.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="nonveg-footer">
        <div className="nonveg-footer-brand">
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
          <a href="#nonveg-products">Shop Dishes</a>
        </div>

        <div>
          <h3>OUR PROMISE</h3>
          <p>Quality food choices.</p>
          <p>Great flavour every day.</p>
          <p>Customer satisfaction.</p>
        </div>
      </footer>

      <div className="nonveg-copyright">
        <span>© 2026 RATTAIAH MART. ALL RIGHTS RESERVED.</span>
        <span>GOOD FOOD. GREAT FLAVOUR.</span>
      </div>

    </div>
  );
}

export default NonVeg;
