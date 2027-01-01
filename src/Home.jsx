import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { addToCart } from "./cartSlice.js";
import "./Home.css";

const STORY_SCENES = [
  {
    id: "01",
    eyebrow: "SCENE 01 — FARM TO TABLE",
    title: "SUN-RIPENED PRODUCE",
    subtitle: "Picked at dawn for peak crunch & colour.",
    description:
      "Vine-ripened tomatoes, crisp broccoli, and orchard fruits curated every morning for your kitchen.",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1400",
    link: "/veg",
    cta: "Explore Veg & Fruits",
    accent: "FRESH HARVEST",
    tagA: "MORNING PICK",
    tagB: "ZERO COMPROMISE"
  },
  {
    id: "02",
    eyebrow: "SCENE 02 — CHEF'S KITCHEN",
    title: "SIGNATURE NON-VEG",
    subtitle: "Slow-simmered spices & tender cuts.",
    description:
      "Aromatic Hyderabadi Chicken & Mutton Biryani, crispy Chicken 65, and coastal fish fry made to order.",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=1400",
    link: "/nonveg",
    cta: "Explore Non-Veg",
    accent: "CHEF'S CRAFT",
    tagA: "ROYAL BIRYANI",
    tagB: "SEARED FRESH"
  },
  {
    id: "03",
    eyebrow: "SCENE 03 — THE CELLAR",
    title: "CRAFT BAR COLLECTION",
    subtitle: "Crisp pours & bold malt character.",
    description:
      "Chilled classic pilsners, smooth wheat lagers, and distinctive craft brews for memorable evenings.",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1400",
    link: "/bar",
    cta: "Explore Bar",
    accent: "CELLAR EDITION",
    tagA: "SERVED CHILLED",
    tagB: "SMALL BATCH"
  }
];

const CATEGORIES = [
  {
    number: "01",
    name: "Veg & Fruits",
    tagline: "Farm-fresh greens, roots & orchard picks",
    image:
      "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=1100",
    link: "/veg",
    offsetClass: "is-offset-a"
  },
  {
    number: "02",
    name: "Non-Veg Specials",
    tagline: "Biryani, tandoor & coastal favourites",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=1100",
    link: "/nonveg",
    offsetClass: "is-offset-b"
  },
  {
    number: "03",
    name: "Bar Collection",
    tagline: "Pilsners, wheat lagers & craft pours",
    image:
      "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=1100",
    link: "/bar",
    offsetClass: "is-offset-c"
  }
];

/* Real products from existing Veg.jsx, NonVeg.jsx, Bar.jsx */
const PRODUCTS = [
  {
    name: "Fresh Red Tomatoes",
    category: "Veg",
    displayCategory: "FRESH VEGETABLES",
    price: 39,
    oldPrice: 55,
    weight: "1 kg",
    image:
      "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=800"
  },
  {
    name: "Organic Bananas",
    category: "Veg",
    displayCategory: "FRESH FRUITS",
    price: 49,
    oldPrice: 65,
    weight: "1 dozen",
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=800"
  },
  {
    name: "Fresh Broccoli",
    category: "Veg",
    displayCategory: "FRESH VEGETABLES",
    price: 65,
    oldPrice: 85,
    weight: "500 g",
    image:
      "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=800"
  },
  {
    name: "Grilled Chicken",
    category: "NonVeg",
    displayCategory: "CHEF'S SPECIAL",
    price: 240,
    oldPrice: 290,
    weight: "Half Portion",
    image:
      "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800"
  },
  {
    name: "Mutton Biryani",
    category: "NonVeg",
    displayCategory: "SIGNATURE DISH",
    price: 260,
    oldPrice: 300,
    weight: "1 Plate",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800"
  },
  {
    name: "Chicken 65",
    category: "NonVeg",
    displayCategory: "POPULAR PICK",
    price: 150,
    oldPrice: 180,
    weight: "250 g",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800"
  },
  {
    name: "Classic Pilsner",
    category: "Bar",
    displayCategory: "PILSNER",
    price: 180,
    weight: "Crisp & refreshing",
    image:
      "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=800"
  },
  {
    name: "Wheat Lager",
    category: "Bar",
    displayCategory: "LAGER",
    price: 200,
    weight: "Smooth & balanced",
    image:
      "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=800"
  }
];

const BRAND_PILLARS = [
  {
    num: "01",
    title: "Farm-Direct Freshness",
    detail:
      "Daily hand-sorted vegetables and fruits sourced at peak ripeness."
  },
  {
    num: "02",
    title: "Kitchen Craftsmanship",
    detail:
      "Authentic Hyderabadi biryanis and starters prepared with honest spices."
  },
  {
    num: "03",
    title: "Curated Cellar",
    detail:
      "Crisp pilsners, wheat lagers, and craft brews stored at ideal chill."
  },
  {
    num: "04",
    title: "One Unified Cart",
    detail:
      "Shop across all three departments seamlessly with instant coupon support."
  }
];

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

function Home() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart);

  const [heroReady, setHeroReady] = useState(false);
  const [activeScene, setActiveScene] = useState(0);
  const [activeFilter, setActiveFilter] = useState("All");
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [addedName, setAddedName] = useState(null);
  const [activePillar, setActivePillar] = useState(0);

  // Refs for direct 60fps scroll-driven DOM transforms (zero React re-render lag)
  const heroWrapRef = useRef(null);
  const heroBgRef = useRef(null);
  const heroCopyRef = useRef(null);
  const heroOutlineRef = useRef(null);
  const irisLayerRef = useRef(null);

  const storyWrapRef = useRef(null);
  const storyOrbRef = useRef(null);
  const storyRingRef = useRef(null);

  const marqueeRef = useRef(null);
  const brandImgRef = useRef(null);
  const addedTimerRef = useRef(null);

  const filteredProducts = useMemo(() => {
    if (activeFilter === "All") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const currentProduct =
    filteredProducts[spotlightIdx % filteredProducts.length] || PRODUCTS[0];

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const getQty = (name) => {
    const found = cartItems.find((i) => i.name === name);
    return found ? found.quantity : 0;
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart!`);
    setAddedName(product.name);
    if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    addedTimerRef.current = setTimeout(() => setAddedName(null), 1100);
  };

  /* Fix App.css overflow-x: hidden breaking position: sticky while on Home */
  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflowX;
    const prevBodyOverflow = document.body.style.overflowX;
    document.documentElement.style.overflowX = "clip";
    document.body.style.overflowX = "clip";

    const frameId = requestAnimationFrame(() => setHeroReady(true));

    return () => {
      cancelAnimationFrame(frameId);
      if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
      document.documentElement.style.overflowX = prevHtmlOverflow;
      document.body.style.overflowX = prevBodyOverflow;
    };
  }, []);

  /* Continuous Scroll-Driven Film & Parallax Engine */
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    let rafId = null;

    const tick = () => {
      rafId = null;
      const vh = window.innerHeight || 800;

      // SCENE 1: Hero push-in, outline sweep & iris transition into Scene 2
      if (heroWrapRef.current) {
        const rect = heroWrapRef.current.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - vh);
        const p = clamp(-rect.top / scrollable);

        if (heroBgRef.current) {
          const scale = 1.03 + p * 0.22;
          const bright = 1 - p * 0.28;
          heroBgRef.current.style.transform = `scale(${scale})`;
          heroBgRef.current.style.filter = `brightness(${bright})`;
        }

        if (heroCopyRef.current) {
          const fadeOut = 1 - clamp(p / 0.42);
          heroCopyRef.current.style.opacity = `${fadeOut}`;
          heroCopyRef.current.style.transform = `translate3d(0, ${
            -p * 90
          }px, 0)`;
        }

        if (heroOutlineRef.current) {
          // Outline word fades in as headline fades, scales up, then exits before iris
          const inA = clamp((p - 0.12) / 0.2);
          const outA = 1 - clamp((p - 0.55) / 0.22);
          heroOutlineRef.current.style.opacity = `${Math.max(
            0.08,
            inA * outA * 0.72
          )}`;
          heroOutlineRef.current.style.transform = `translate3d(${
            -p * 110
          }px, 0, 0) scale(${0.95 + p * 0.24})`;
        }

        if (irisLayerRef.current) {
          // Iris circle opens from 0% -> 85% at the end of Scene 1 (p: 0.52 -> 1.0)
          const iq = clamp((p - 0.52) / 0.48);
          const eased = iq * iq * (3 - 2 * iq);
          const radius = eased * 85;
          irisLayerRef.current.style.clipPath = `circle(${radius}% at 50% 50%)`;
          irisLayerRef.current.style.pointerEvents =
            iq > 0.35 ? "auto" : "none";
        }
      }

      // SCENE 2: Pinned 3-Chapter Orbital Storytelling
      if (storyWrapRef.current) {
        const rect = storyWrapRef.current.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - vh);
        const p = clamp(-rect.top / scrollable);

        const nextIdx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
        setActiveScene((prev) => (prev !== nextIdx ? nextIdx : prev));

        if (storyRingRef.current) {
          storyRingRef.current.style.transform = `rotate(${p * 240}deg)`;
        }

        if (storyOrbRef.current) {
          const beat = (p * 3) % 1;
          const orbScale = 0.94 + Math.sin(beat * Math.PI) * 0.08;
          storyOrbRef.current.style.transform = `scale(${orbScale})`;
        }
      }

      // SCENE 3: Horizontal Category Ribbon Drift
      if (marqueeRef.current) {
        const rect = marqueeRef.current.getBoundingClientRect();
        const progress = clamp((vh - rect.top) / (vh + rect.height));
        marqueeRef.current.style.transform = `translate3d(${
          (0.5 - progress) * 160
        }px, 0, 0)`;
      }

      // SCENE 5: Brand Storytelling Image Parallax
      if (brandImgRef.current) {
        const rect = brandImgRef.current.getBoundingClientRect();
        const progress = clamp((vh - rect.top) / (vh + rect.height));
        brandImgRef.current.style.transform = `translate3d(0, ${
          (0.5 - progress) * 56
        }px, 0) scale(1.08)`;
      }
    };

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const jumpToScene = (idx) => {
    setActiveScene(idx);
    if (!storyWrapRef.current) return;
    const top =
      window.scrollY + storyWrapRef.current.getBoundingClientRect().top;
    const scrollable = Math.max(
      1,
      storyWrapRef.current.offsetHeight - window.innerHeight
    );
    const targetP = idx === 0 ? 0.1 : idx === 1 ? 0.5 : 0.88;
    window.scrollTo({ top: top + scrollable * targetP, behavior: "smooth" });
  };

  const sceneData = STORY_SCENES[activeScene];
  const discountPct = currentProduct.oldPrice
    ? Math.round(
        ((currentProduct.oldPrice - currentProduct.price) /
          currentProduct.oldPrice) *
          100
      )
    : null;

  return (
    <div className="home-page">
      {/* =====================================================
          SCENE 1 + IRIS TRANSITION INTO SCENE 2 PREVIEW
      ===================================================== */}
      <section
        className={`hm-film ${heroReady ? "is-ready" : ""}`}
        ref={heroWrapRef}
        aria-label="Rattaiah Mart Opening"
      >
        <div className="hm-film-stage">
          <img
            ref={heroBgRef}
            className="hm-film-bg"
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1800"
            alt="Fresh market produce at Rattaiah Mart"
          />
          <div className="hm-film-vignette" />

          <div
            className="hm-film-outline"
            ref={heroOutlineRef}
            aria-hidden="true"
          >
            FRESHNESS
          </div>

          <div className="hm-film-copy" ref={heroCopyRef}>
            <p className="hm-eyebrow hm-reveal-line">
              <span>RATTAIAH MART · HYDERABAD</span>
            </p>
            <h1 className="hm-film-title">
              <span className="hm-reveal-line">
                <span>GOOD FOOD.</span>
              </span>
              <span className="hm-reveal-line hm-gold">
                <span>GREAT FLAVOUR.</span>
              </span>
              <span className="hm-reveal-line">
                <span>FRESH EVERY DAY.</span>
              </span>
            </h1>
            <div className="hm-film-rule" />
            <p className="hm-film-desc">
              Farm-fresh produce, signature Hyderabadi kitchens, and a curated
              bar cellar — crafted into one seamless marketplace.
            </p>
            <div className="hm-film-cta-row">
              <Link to="/veg" className="hm-pill-gold">
                <span>SHOP COLLECTION</span>
                <span>↗</span>
              </Link>
              <Link to="/aboutus" className="hm-pill-outline">
                OUR STORY
              </Link>
            </div>
          </div>

          <div className="hm-scroll-cue" aria-hidden="true">
            <span className="hm-scroll-pulse" />
            <span>SCROLL TO EXPERIENCE</span>
          </div>

          {/* Iris Circle Overlay that opens at the end of Scene 1 */}
          <div
            className="hm-iris-layer"
            ref={irisLayerRef}
            aria-hidden="true"
          >
            <div className="hm-iris-content">
              <p className="hm-eyebrow">THREE WORLDS · ONE MARKETPLACE</p>
              <h2>FROM DAWN HARVEST TO EVENING POUR.</h2>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          SCENE 2: PINNED ORBITAL PRODUCT STORYTELLING
      ===================================================== */}
      <section
        className="hm-story"
        ref={storyWrapRef}
        aria-label="Immersive Product Storytelling"
      >
        <div className="hm-story-stage">
          <div className="hm-story-layout">
            {/* Left Vertical Pager (Coffee Spiral inspired) */}
            <div
              className="hm-pager"
              role="tablist"
              aria-label="Storytelling chapters"
            >
              {STORY_SCENES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  className={`hm-pager-btn ${
                    activeScene === idx ? "is-active" : ""
                  }`}
                  onClick={() => jumpToScene(idx)}
                  aria-label={`Jump to ${s.title}`}
                >
                  <i />
                  <span>{s.id}</span>
                </button>
              ))}
            </div>

            {/* Center Orbital Visual Stage */}
            <div className="hm-orb-stage">
              <svg
                ref={storyRingRef}
                className="hm-orb-ring"
                viewBox="0 0 400 400"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="188"
                  fill="none"
                  stroke="rgba(193,138,86,0.35)"
                  strokeWidth="1.5"
                  strokeDasharray="6 10"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="168"
                  fill="none"
                  stroke="rgba(21,58,45,0.18)"
                  strokeWidth="1"
                />
              </svg>

              <div className="hm-orb-mask" ref={storyOrbRef}>
                {STORY_SCENES.map((s, idx) => (
                  <img
                    key={s.id}
                    src={s.image}
                    alt={s.title}
                    className={`hm-orb-img ${
                      activeScene === idx ? "is-active" : ""
                    }`}
                  />
                ))}
              </div>

              <div className="hm-orb-tag hm-orb-tag-a">
                <span className="hm-tag-dot" />
                <span>{sceneData.tagA}</span>
              </div>
              <div className="hm-orb-tag hm-orb-tag-b">
                <span className="hm-tag-dot" />
                <span>{sceneData.tagB}</span>
              </div>
            </div>

            {/* Right Editorial Narrative */}
            <div className="hm-story-copy">
              <p className="hm-eyebrow">{sceneData.eyebrow}</p>
              <h2 className="hm-story-heading">{sceneData.title}</h2>
              <p className="hm-story-sub">{sceneData.subtitle}</p>
              <p className="hm-story-desc">{sceneData.description}</p>
              <Link to={sceneData.link} className="hm-pill-forest">
                <span>{sceneData.cta}</span>
                <span>↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          SCENE 3: CREATIVE CATEGORY DISCOVERY
      ===================================================== */}
      <section className="hm-discovery" aria-label="Category Discovery">
        <div className="hm-marquee-wrap" aria-hidden="true">
          <div className="hm-marquee-track" ref={marqueeRef}>
            <span>VEG &amp; FRUITS</span>
            <i>✦</i>
            <span>NON-VEG SPECIALS</span>
            <i>✦</i>
            <span>BAR COLLECTION</span>
            <i>✦</i>
            <span>RATTAIAH MART</span>
            <i>✦</i>
            <span>VEG &amp; FRUITS</span>
            <i>✦</i>
            <span>NON-VEG SPECIALS</span>
          </div>
        </div>

        <div className="hm-discovery-head">
          <div>
            <p className="hm-eyebrow">EXPLORE BY DEPARTMENT</p>
            <h2>THREE CURATED AISLES.</h2>
          </div>
          <p className="hm-discovery-note">
            Every aisle is designed around quality — from morning produce to
            slow-cooked biryanis and evening pours.
          </p>
        </div>

        <div className="hm-discovery-panels">
          {CATEGORIES.map((cat) => (
            <Link
              to={cat.link}
              key={cat.number}
              className={`hm-panel ${cat.offsetClass}`}
            >
              <div className="hm-panel-img">
                <img src={cat.image} alt={cat.name} loading="lazy" />
                <span className="hm-panel-num">{cat.number}</span>
              </div>
              <div className="hm-panel-meta">
                <div>
                  <h3>{cat.name}</h3>
                  <p>{cat.tagline}</p>
                </div>
                <span className="hm-panel-arrow">↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* =====================================================
          SCENE 4: INTERACTIVE PRODUCT SHOWCASE (Home Scents inspired)
      ===================================================== */}
      <section className="hm-showcase" aria-label="Product Showcase">
        <div className="hm-showcase-header">
          <div>
            <p className="hm-eyebrow">THE EDIT · HANDPICKED</p>
            <h2>SIGNATURE SELECTIONS.</h2>
          </div>

          <div className="hm-tabs" role="tablist" aria-label="Filter products">
            {["All", "Veg", "NonVeg", "Bar"].map((tab) => (
              <button
                key={tab}
                type="button"
                className={`hm-tab ${activeFilter === tab ? "is-active" : ""}`}
                onClick={() => {
                  setActiveFilter(tab);
                  setSpotlightIdx(0);
                }}
              >
                {tab === "NonVeg" ? "Non-Veg" : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Large Interactive Stage */}
        <div className="hm-stage-card">
          <div className="hm-stage-visual">
            <img
              key={currentProduct.name}
              src={currentProduct.image}
              alt={currentProduct.name}
            />
            {discountPct && (
              <span className="hm-stage-badge">{discountPct}% OFF</span>
            )}
          </div>

          <div className="hm-stage-details">
            <p className="hm-eyebrow">{currentProduct.displayCategory}</p>
            <h3>{currentProduct.name}</h3>
            <p className="hm-stage-unit">{currentProduct.weight}</p>

            <div className="hm-stage-price-row">
              <strong>₹{currentProduct.price}</strong>
              {currentProduct.oldPrice && (
                <del>₹{currentProduct.oldPrice}</del>
              )}
              {getQty(currentProduct.name) > 0 && (
                <span className="hm-in-basket">
                  In cart: {getQty(currentProduct.name)}
                </span>
              )}
            </div>

            <div className="hm-stage-actions">
              <button
                type="button"
                className={`hm-sweep-btn ${
                  addedName === currentProduct.name ? "is-added" : ""
                }`}
                onClick={() => handleAddToCart(currentProduct)}
              >
                <span className="hm-sweep-bg" />
                <span className="hm-sweep-txt">
                  {addedName === currentProduct.name
                    ? "ADDED TO CART ✓"
                    : "ADD TO CART"}
                </span>
              </button>

              <div className="hm-stage-arrows">
                <button
                  type="button"
                  onClick={() =>
                    setSpotlightIdx(
                      (i) =>
                        (i - 1 + filteredProducts.length) %
                        filteredProducts.length
                    )
                  }
                  aria-label="Previous product"
                >
                  ←
                </button>
                <span>
                  {String(
                    (spotlightIdx % filteredProducts.length) + 1
                  ).padStart(2, "0")}{" "}
                  / {String(filteredProducts.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSpotlightIdx((i) => (i + 1) % filteredProducts.length)
                  }
                  aria-label="Next product"
                >
                  →
                </button>
              </div>
            </div>

            {/* Progress bar */}
            <div className="hm-stage-progress" aria-hidden="true">
              <i
                style={{
                  width: `${
                    (((spotlightIdx % filteredProducts.length) + 1) /
                      filteredProducts.length) *
                    100
                  }%`
                }}
              />
            </div>
          </div>
        </div>

        {/* Quick-Browse Product Strip */}
        <div className="hm-quick-grid">
          {filteredProducts.map((product, idx) => {
            const qty = getQty(product.name);
            const disc = product.oldPrice
              ? Math.round(
                  ((product.oldPrice - product.price) / product.oldPrice) * 100
                )
              : null;

            return (
              <article
                key={product.name}
                className={`hm-qcard ${
                  currentProduct.name === product.name ? "is-focused" : ""
                }`}
                onClick={() => setSpotlightIdx(idx)}
              >
                <div className="hm-qcard-img">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  {disc && <span className="hm-qcard-disc">-{disc}%</span>}
                  {qty > 0 && <span className="hm-qcard-qty">{qty}</span>}
                </div>
                <div className="hm-qcard-body">
                  <span className="hm-qcard-cat">{product.displayCategory}</span>
                  <h4>{product.name}</h4>
                  <div className="hm-qcard-foot">
                    <div>
                      <strong>₹{product.price}</strong>
                      {product.oldPrice && <del>₹{product.oldPrice}</del>}
                    </div>
                    <button
                      type="button"
                      className={`hm-qadd ${
                        addedName === product.name ? "is-added" : ""
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(product);
                      }}
                    >
                      {addedName === product.name ? "ADDED ✓" : "+ ADD"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* =====================================================
          SCENE 5: BRAND STORYTELLING (Editorial Split + Parallax)
      ===================================================== */}
      <section className="hm-brand" aria-label="Our Brand Story">
        <div className="hm-brand-media">
          <img
            ref={brandImgRef}
            src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200"
            alt="Vibrant fresh salad and market ingredients"
            loading="lazy"
          />
          <div className="hm-brand-badge">
            <strong>EST. HYDERABAD</strong>
            <span>EVERYDAY QUALITY</span>
          </div>
        </div>

        <div className="hm-brand-copy">
          <p className="hm-eyebrow">THE RATTAIAH PHILOSOPHY</p>
          <h2>
            CRAFTED FOR YOUR
            <span>EVERYDAY TABLE.</span>
          </h2>

          <div className="hm-pillar-list">
            {BRAND_PILLARS.map((pillar, idx) => (
              <button
                key={pillar.num}
                type="button"
                className={`hm-pillar ${
                  activePillar === idx ? "is-open" : ""
                }`}
                onClick={() => setActivePillar(idx)}
              >
                <div className="hm-pillar-head">
                  <span>{pillar.num}</span>
                  <h3>{pillar.title}</h3>
                  <i>{activePillar === idx ? "−" : "+"}</i>
                </div>
                <p className="hm-pillar-detail">{pillar.detail}</p>
              </button>
            ))}
          </div>

          <Link to="/aboutus" className="hm-pill-forest">
            <span>READ OUR STORY</span>
            <span>↗</span>
          </Link>
        </div>
      </section>

      {/* =====================================================
          SCENE 6: FINAL SHOPPING EXPERIENCE & FOOTER
      ===================================================== */}
      <section className="hm-closing" aria-label="Start Shopping">
        <p className="hm-eyebrow">YOUR EVERYDAY MARKETPLACE</p>
        <h2>
          BRING HOME
          <span>THE GOODNESS.</span>
        </h2>
        <p className="hm-closing-desc">
          Fresh choices for happier homes. Explore Veg, Non-Veg, and Bar
          collections in one seamless cart.
        </p>
        <div className="hm-closing-actions">
          <Link to="/veg" className="hm-pill-gold">
            <span>START SHOPPING</span>
            <span>↗</span>
          </Link>
          <Link to="/cart" className="hm-pill-outline">
            VIEW CART ({totalCartCount})
          </Link>
        </div>
      </section>

      <footer className="hm-footer">
        <div className="hm-footer-grid">
          <div className="hm-footer-brand">
            <h2>RATTAIAH</h2>
            <span>M A R T</span>
            <p>
              Fresh choices. Better living. Your everyday destination for farm
              produce, kitchen specials, and curated beverages.
            </p>
          </div>

          <div className="hm-footer-col">
            <h3>SHOP</h3>
            <Link to="/home">Home</Link>
            <Link to="/veg">Vegetables &amp; Fruits</Link>
            <Link to="/nonveg">Non-Veg Specials</Link>
            <Link to="/bar">Bar Collection</Link>
          </div>

          <div className="hm-footer-col">
            <h3>INFORMATION</h3>
            <Link to="/aboutus">About Us</Link>
            <Link to="/cart">Shopping Cart</Link>
            <Link to="/orders">My Orders</Link>
            <Link to="/login">Account</Link>
          </div>

          <div className="hm-footer-col">
            <h3>CONTACT</h3>
            <p>Hyderabad, Telangana</p>
            <p>+91 98765 43210</p>
            <p>info@rattaiahmart.com</p>
          </div>
        </div>

        <div className="hm-copyright">
          <span>© 2026 RATTAIAH MART. ALL RIGHTS RESERVED.</span>
          <span>CRAFTED WITH CARE.</span>
        </div>
      </footer>
    </div>
  );
}

export default Home;
