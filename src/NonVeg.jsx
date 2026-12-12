
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./cartSlice.js";
import "./NonVeg.css";
import { toast } from "react-toastify";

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
  // Redux cart functions
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart);

  // Calculate total cart quantity
  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Add dish to cart
  const handleAddToCart = (dish) => {
    dispatch(addToCart(dish));

    toast.success(`${dish.name} added to cart!`);
  };

  return (
    <div className="nonveg-page">

      {/* HERO SECTION */}
      <section className="nonveg-hero">
        <div className="nonveg-hero-content">
          <p className="nonveg-eyebrow">
            QUALITY YOU CAN TASTE
          </p>

          <h1>
            GOOD FOOD.
            <br />
            <span>GREAT FLAVOUR.</span>
          </h1>

          <p className="nonveg-hero-description">
            Discover delicious non-vegetarian favourites,
            carefully selected to make every meal special.
          </p>

          <a href="#nonveg-products" className="nonveg-primary-btn">
            EXPLORE MENU ↗
          </a>

          <div className="nonveg-hero-note">
            FRESH PICKS. EVERY DAY.
          </div>
        </div>

        <div className="nonveg-hero-image">
          <img
            src="https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=1100"
            alt="Delicious non vegetarian food"
          />

          <div className="nonveg-image-caption">
            <span>01 / NON-VEG COLLECTION</span>
            <strong>Flavour in every bite.</strong>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="nonveg-categories">
        <div className="nonveg-heading">
          <div>
            <p>EXPLORE OUR MENU</p>
            <h2>FIND YOUR FAVOURITE.</h2>
          </div>

          <span>Something delicious for every craving.</span>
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
        <div className="nonveg-feature-text">
          <p>MADE FOR FOOD LOVERS</p>

          <h2>
            BIG FLAVOUR.
            <br />
            <span>BETTER MOMENTS.</span>
          </h2>

          <p className="nonveg-feature-description">
            From delicious biryanis to tasty grilled specials,
            bring something special to your table.
          </p>

          <a href="#nonveg-products">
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

      {/* PRODUCT SECTION */}
      <section className="nonveg-products" id="nonveg-products">

        <div className="nonveg-heading">
          <div>
            <p>HANDPICKED FOR YOU</p>
            <h2>POPULAR DISHES.</h2>
          </div>

          <span>GOOD FOOD. GOOD CHOICES.</span>
        </div>

        {/* CART COUNT */}
        <div className="nonveg-cart-count">
          YOUR CART: {totalCartItems} ITEMS
          {" "}
          <Link to="/cart">VIEW CART ↗</Link>
        </div>

        <div className="nonveg-product-grid">
          {dishes.map((dish) => (
            <div className="nonveg-product-card" key={dish.name}>

              <div className="nonveg-product-image">
                <img src={dish.image} alt={dish.name} />

                <span>
                  {Math.round(
                    (1 - dish.price / dish.oldPrice) * 100
                  )}% OFF
                </span>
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
                  ADD TO CART +
                </button>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROMISE SECTION */}
      <section className="nonveg-promise">
        <p>THE RATTAIAH PROMISE</p>
        <h2>
          GOOD FOOD.
          <br />
          GOOD CHOICES.
        </h2>

        <div className="nonveg-promise-grid">
          <div>
            <span>01</span>
            <h3>Fresh Selection</h3>
            <p>Carefully selected food choices.</p>
          </div>

          <div>
            <span>02</span>
            <h3>Quality Products</h3>
            <p>Quality in every selection.</p>
          </div>

          <div>
            <span>03</span>
            <h3>Everyday Value</h3>
            <p>Great food at fair prices.</p>
          </div>

          <div>
            <span>04</span>
            <h3>Customer Care</h3>
            <p>Here to make your experience better.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="nonveg-footer">
        <div className="nonveg-footer-brand">
          <h2>RATTAIAH</h2>
          <span>M A R T</span>
          <p>Fresh choices. Better living.</p>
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
          <Link to="/aboutus">Contact</Link>
        </div>

        <div>
          <h3>CONTACT</h3>
          <p>Hyderabad, Telangana</p>
          <p>+91 98765 43210</p>
          <p>info@rattaiahmart.com</p>
        </div>
      </footer>

      <div className="nonveg-copyright">
        © 2026 RATTAIAH MART. ALL RIGHTS RESERVED.
      </div>

    </div>
  );
}

export default NonVeg;