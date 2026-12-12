
import { Link } from "react-router-dom";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-page">

      {/* HERO SECTION */}
      <section className="about-hero">
        <img
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600"
          alt="Fresh food and ingredients"
        />

        <div className="about-hero-overlay"></div>

        <div className="about-hero-content">
          <p>WELCOME TO RATTAIAH MART</p>

          <h1>
            GOOD FOOD.
            <br />
            <span>GOOD LIFE.</span>
          </h1>

          <div className="about-line"></div>

          <p className="about-hero-description">
            Bringing quality, freshness and great taste
            together to make every meal special.
          </p>

          <a href="#about-story" className="about-button">
            DISCOVER OUR STORY →
          </a>
        </div>

        <span className="about-hero-number">OUR STORY / 01</span>
      </section>

      {/* OUR STORY */}
      <section className="about-story" id="about-story">

        <div className="about-story-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"
            alt="Fresh vegetables and groceries"
          />
        </div>

        <div className="about-story-content">
          <p className="about-label">WHO WE ARE</p>

          <h2>
            More Than Just
            <br />
            <span>A Food Store.</span>
          </h2>

          <div className="about-line"></div>

          <p>
            Welcome to Rattaiah Mart, where quality and taste
            come together. We believe good food brings people
            closer and makes everyday moments more meaningful.
          </p>

          <p>
            From fresh vegetarian favourites to delicious
            non-vegetarian selections, our goal is to offer
            a welcoming food experience for everyone.
          </p>

          <Link to="/home" className="about-text-link">
            EXPLORE OUR STORE →
          </Link>
        </div>

      </section>

      {/* OUR VALUES */}
      <section className="about-values">

        <div className="about-section-heading">
          <p>WHAT MAKES US DIFFERENT</p>
          <h2>Our Core Values</h2>
          <span>
            The principles behind everything we do.
          </span>
        </div>

        <div className="about-values-grid">

          <div className="about-value-card">
            <span>✧</span>
            <h3>Quality First</h3>
            <p>
              We believe quality should be at the heart
              of every food experience.
            </p>
          </div>

          <div className="about-value-card">
            <span>♧</span>
            <h3>Freshness Matters</h3>
            <p>
              We value fresh ingredients and thoughtful
              food selections.
            </p>
          </div>

          <div className="about-value-card">
            <span>♡</span>
            <h3>Customer Care</h3>
            <p>
              Creating a welcoming experience and putting
              customer satisfaction first.
            </p>
          </div>

        </div>

      </section>

      {/* COLLECTION SECTION */}
      <section className="about-collections">

        <div className="about-collection-heading">
          <p>EXPLORE RATTAIAH MART</p>
          <h2>Something for Every Taste.</h2>
        </div>

        <div className="about-collection-grid">

          <Link to="/veg" className="about-collection-card">
            <img
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700"
              alt="Vegetarian food"
            />
            <div>
              <p>FRESH & DELICIOUS</p>
              <h3>Vegetarian</h3>
              <span>EXPLORE COLLECTION →</span>
            </div>
          </Link>

          <Link to="/nonveg" className="about-collection-card">
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?w=700"
              alt="Non vegetarian food"
            />
            <div>
              <p>RICH & FLAVOURFUL</p>
              <h3>Non-Vegetarian</h3>
              <span>EXPLORE COLLECTION →</span>
            </div>
          </Link>

          <Link to="/bar" className="about-collection-card">
            <img
              src="https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=700"
              alt="Beverage collection"
            />
            <div>
              <p>DISCOVER OUR RANGE</p>
              <h3>Bar Collection</h3>
              <span>EXPLORE COLLECTION →</span>
            </div>
          </Link>

        </div>

      </section>

      {/* BRAND MESSAGE */}
      <section className="about-message">

        <p>THE RATTAIAH MART PROMISE</p>

        <h2>
          Good Food Is Not Just
          <br />
          About Taste.
          <span> It's About Experience.</span>
        </h2>

        <div className="about-line"></div>

        <p>
          Thank you for being a part of our journey.
          We look forward to making every visit memorable.
        </p>

        <Link to="/home" className="about-button">
          EXPLORE RATTAIAH MART →
        </Link>

      </section>

      {/* FOOTER */}
      <footer className="about-footer">

        <div>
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
          <p>Our Collections</p>
          <p>Our Values</p>
        </div>

        <div>
          <h3>CONTACT</h3>
          <p>Hyderabad, Telangana</p>
          <p>+91 98765 43210</p>
          <p>info@rattaiahmart.com</p>
        </div>

      </footer>

      <div className="about-copyright">
        © 2026 RATTAIAH MART. ALL RIGHTS RESERVED.
      </div>

    </div>
  );
}

export default AboutUs;