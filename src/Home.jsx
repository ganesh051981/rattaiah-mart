
import { Link } from "react-router-dom";
import "./Home.css";

const collections = [
  {
    number: "01",
    name: "Fresh Vegetables",
    description: "Straight from the farm",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700",
    link: "/veg"
  },
  {
    number: "02",
    name: "Fresh Fruits",
    description: "Naturally delicious",
    image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=700",
    link: "/veg"
  },
  {
    number: "03",
    name: "Non-Veg Specials",
    description: "Quality for every meal",
    image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=700",
    link: "/nonveg"
  },
  {
    number: "04",
    name: "Bar Collection",
    description: "Explore the collection",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=700",
    link: "/bar"
  }
];

const products = [
  {
    name: "Fresh Red Apples",
    category: "FRESH FRUITS",
    price: 160,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600"
  },
  {
    name: "Organic Bananas",
    category: "FRESH FRUITS",
    price: 60,
    unit: "dozen",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600"
  },
  {
    name: "Fresh Tomatoes",
    category: "VEGETABLES",
    price: 40,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600"
  },
  {
    name: "Fresh Broccoli",
    category: "VEGETABLES",
    price: 90,
    unit: "piece",
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=600"
  }
];

function Home() {
  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero">

        <img
          className="home-hero-bg"
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1800"
          alt="Fresh vegetables in a grocery store"
        />

        <div className="home-hero-overlay"></div>

        <div className="home-hero-content">

          <p className="home-eyebrow">
            FRESHNESS YOU CAN TASTE
          </p>

          <h1>
            GOOD FOOD. 
            <span>GREAT FLAVOUR.</span>
            FRESH EVERY DAY.
          </h1>

          <div className="home-line"></div>

          <p className="home-hero-description">
            From farm-fresh vegetables to everyday essentials,
            discover quality products for your home.
          </p>

          <Link to="/veg" className="home-button">
            SHOP COLLECTION <span>↗</span>
          </Link>

        </div>

        <span className="home-hero-number">
          FRESH PICKS / 01
        </span>

      </section>

      {/* BENEFITS */}
      <section className="home-benefits">
        <div><span>✧</span> FRESH SELECTION</div>
        <div><span>♧</span> QUALITY PRODUCTS</div>
        <div><span>♡</span> EVERYDAY ESSENTIALS</div>
        <div><span>✓</span> CARE YOU CAN TRUST</div>
      </section>

      {/* COLLECTIONS */}
      <section className="home-collections">

        <div className="home-section-heading">
          <div>
            <p className="home-eyebrow">EXPLORE OUR STORE</p>
            <h2>WHAT'S FRESH TODAY?</h2>
          </div>

          <p className="home-heading-description">
            Everything you love, all in one place.
            Find your favourites.
          </p>
        </div>

        <div className="home-collection-grid">
          {collections.map((item) => (
            <Link
              to={item.link}
              className="home-collection-card"
              key={item.number}
            >
              <div className="home-collection-image">
                <img src={item.image} alt={item.name} />
                <span>{item.number}</span>
              </div>

              <div className="home-collection-info">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <span className="home-arrow">↗</span>
              </div>
            </Link>
          ))}
        </div>

      </section>

      {/* FEATURE STORY */}
      <section className="home-feature">

        <div className="home-feature-image">
          <img
            src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1100"
            alt="Fresh healthy vegetable salad"
          />
        </div>

        <div className="home-feature-content">
          <p className="home-eyebrow">GOOD FOOD STARTS HERE</p>

          <h2>
            FRESH PICKS.
            <span>BETTER CHOICES.</span>
          </h2>

          <p>
            Bring home the goodness of fresh ingredients.
            Make every meal colourful, delicious and special.
          </p>

          <div className="home-feature-points">
            <p><b>01</b> Fresh everyday selections</p>
            <p><b>02</b> Quality you can count on</p>
            <p><b>03</b> All your essentials in one place</p>
          </div>

          <Link to="/aboutus" className="home-dark-button">
            OUR STORY ↗
          </Link>
        </div>

      </section>

      {/* INSPIRATION */}
      <section className="home-inspiration">

        <div className="home-inspiration-content">
          <p className="home-eyebrow">MAKE EVERY MEAL SPECIAL</p>

          <h2>
            GOOD FOOD.
            <span>GREAT MOMENTS.</span>
          </h2>

          <p>
            Discover fresh ingredients and bring more
            flavour to your everyday table.
          </p>

          <Link to="/veg" className="home-button">
            EXPLORE NOW ↗
          </Link>
        </div>

        <div className="home-inspiration-image">
          <img
            src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1100"
            alt="Fresh food ingredients"
          />
        </div>

      </section>

      {/* POPULAR PRODUCTS */}
      <section className="home-products">

        <div className="home-section-heading">
          <div>
            <p className="home-eyebrow">HANDPICKED FOR YOU</p>
            <h2>POPULAR PICKS.</h2>
          </div>

          <Link to="/veg" className="home-view-all">
            VIEW ALL ↗
          </Link>
        </div>

        <div className="home-product-grid">
          {products.map((product) => (
            <div className="home-product-card" key={product.name}>

              <div className="home-product-image">
                <img src={product.image} alt={product.name} />
                <span>FRESH PICK</span>
              </div>

              <div className="home-product-info">
                <p className="home-product-category">
                  {product.category}
                </p>

                <h3>{product.name}</h3>

                <div className="home-product-bottom">
                  <p>
                    <strong>₹{product.price}</strong>
                    <small> / {product.unit}</small>
                  </p>

                  <Link to="/veg">VIEW ↗</Link>
                </div>
              </div>

            </div>
          ))}
        </div>

      </section>

      {/* FINAL BANNER */}
      <section className="home-final-banner">

        <p>YOUR EVERYDAY STORE</p>

        <h2>
          BRING HOME
          <span>THE GOODNESS.</span>
        </h2>

        <p className="home-final-description">
          Fresh choices for happier homes.
          Welcome to RATTAIAH MART.
        </p>

        <Link to="/veg" className="home-button">
          START SHOPPING ↗
        </Link>

      </section>

      {/* FOOTER */}
      <footer className="home-footer">

        <div className="home-footer-brand">
          <h2>RATTAIAH</h2>
          <span>M A R T</span>
          <p>Fresh choices. Better living.</p>
          <p>Your everyday shopping destination.</p>
        </div>

        <div>
          <h3>SHOP</h3>
          <Link to="/home">Home</Link>
          <Link to="/veg">Vegetables & Fruits</Link>
          <Link to="/nonveg">Non-Veg</Link>
          <Link to="/bar">Bar Collection</Link>
        </div>

        <div>
          <h3>INFORMATION</h3>
          <Link to="/aboutus">About Us</Link>
          <Link to="/aboutus">Our Products</Link>
          <Link to="/aboutus">Contact</Link>
        </div>

        <div>
          <h3>CONTACT</h3>
          <p>Hyderabad, Telangana</p>
          <p>+91 98765 43210</p>
          <p>info@rattaiahmart.com</p>
        </div>

      </footer>

      <div className="home-copyright">
        <span>© 2026 RATTAIAH MART. ALL RIGHTS RESERVED.</span>
        <span>MADE WITH CARE.</span>
      </div>

    </div>
  );
}

export default Home;