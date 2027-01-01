import { Link } from "react-router-dom";
import SiteFooter from "./components/SiteFooter.jsx";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="rm-page about-page">
      {/* HERO */}
      <section className="rm-hero">
        <img
          className="rm-hero-bg"
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600"
          alt="Fresh food and ingredients at Rattaiah Mart"
        />
        <div className="rm-hero-overlay" />

        <div className="rm-hero-inner">
          <p className="rm-eyebrow">WELCOME TO RATTAIAH MART</p>
          <h1>
            GOOD FOOD.
            <span>GOOD LIFE.</span>
          </h1>
          <div className="rm-hero-rule" />
          <p className="rm-hero-desc">
            Bringing quality, freshness, and great taste together to make every
            meal memorable.
          </p>
          <div className="rm-hero-actions">
            <a href="#about-story" className="rm-btn-gold">
              DISCOVER OUR STORY →
            </a>
            <Link to="/home" className="rm-btn-outline">
              BACK TO HOME
            </Link>
          </div>
        </div>
      </section>

      {/* STORY SPLIT */}
      <section className="about-story-sec" id="about-story">
        <div className="rm-container about-story-grid">
          <div className="about-story-img">
            <img
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000"
              alt="Fresh vegetables and groceries"
              loading="lazy"
            />
          </div>

          <div className="about-story-copy">
            <p className="rm-eyebrow">WHO WE ARE</p>
            <h2 className="rm-serif">
              More Than Just <span>A Food Store.</span>
            </h2>
            <p>
              Welcome to Rattaiah Mart, where quality and taste come together.
              We believe good food brings people closer and makes everyday
              moments more meaningful.
            </p>
            <p>
              From fresh vegetarian favourites to delicious non-vegetarian
              selections and our curated bar collection, our goal is to offer a
              welcoming food experience for everyone in Hyderabad.
            </p>
            <Link to="/veg" className="rm-btn-forest">
              EXPLORE OUR STORE ↗
            </Link>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="about-values-sec">
        <div className="rm-container">
          <div className="about-center-head">
            <p className="rm-eyebrow">WHAT MAKES US DIFFERENT</p>
            <h2 className="rm-serif">Our Core Values</h2>
          </div>

          <div className="about-values-grid">
            <div className="about-val-card">
              <span>✧</span>
              <h3>Quality First</h3>
              <p>
                We believe quality should be at the heart of every food
                experience.
              </p>
            </div>
            <div className="about-val-card">
              <span>♧</span>
              <h3>Freshness Matters</h3>
              <p>
                We value fresh ingredients and thoughtful food selections every
                single day.
              </p>
            </div>
            <div className="about-val-card">
              <span>♡</span>
              <h3>Customer Care</h3>
              <p>
                Creating a welcoming experience and putting customer
                satisfaction first.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="about-cols-sec">
        <div className="rm-container">
          <div className="about-center-head">
            <p className="rm-eyebrow">EXPLORE RATTAIAH MART</p>
            <h2 className="rm-serif">Something for Every Taste.</h2>
          </div>

          <div className="about-cols-grid">
            <Link to="/veg" className="about-col-card">
              <img
                src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700"
                alt="Vegetarian food"
                loading="lazy"
              />
              <div className="about-col-body">
                <p className="rm-eyebrow">FRESH &amp; DELICIOUS</p>
                <h3>Vegetarian</h3>
                <span>EXPLORE COLLECTION →</span>
              </div>
            </Link>

            <Link to="/nonveg" className="about-col-card">
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?w=700"
                alt="Non vegetarian food"
                loading="lazy"
              />
              <div className="about-col-body">
                <p className="rm-eyebrow">RICH &amp; FLAVOURFUL</p>
                <h3>Non-Vegetarian</h3>
                <span>EXPLORE COLLECTION →</span>
              </div>
            </Link>

            <Link to="/bar" className="about-col-card">
              <img
                src="https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=700"
                alt="Beverage collection"
                loading="lazy"
              />
              <div className="about-col-body">
                <p className="rm-eyebrow">DISCOVER OUR RANGE</p>
                <h3>Bar Collection</h3>
                <span>EXPLORE COLLECTION →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

export default AboutUs;
