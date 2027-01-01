import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
} from "../cartSlice.js";
import SiteFooter from "./SiteFooter.jsx";
import "./CatalogPage.css";

function CatalogPage({
  eyebrow,
  titleLine1,
  titleLine2,
  subtitle,
  videoUrl,
  posterUrl,
  categories,
  products,
  searchPlaceholder = "Search products...",
  itemsPerPage = 9,
  legalNote
}) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [addedName, setAddedName] = useState(null);
  const [videoFailed, setVideoFailed] = useState(false);

  const timerRef = useRef(null);
  const catalogRef = useRef(null);

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const totalCartItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const getQty = (name) => {
    const found = cartItems.find((i) => i.name === name);
    return found ? found.quantity : 0;
  };

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = products.filter((item) => {
      const catValue = item.group || item.category;
      const matchesCat =
        selectedCategory === "All" || catValue === selectedCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q)) ||
        (catValue && catValue.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });

    if (sortBy === "low") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "high") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "discount") {
      return [...list].sort((a, b) => {
        const da = a.oldPrice ? (a.oldPrice - a.price) / a.oldPrice : 0;
        const db = b.oldPrice ? (b.oldPrice - b.price) / b.oldPrice : 0;
        return db - da;
      });
    }
    return list;
  }, [products, selectedCategory, search, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / itemsPerPage)
  );
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, safePage, itemsPerPage]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    const next = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(next);
    if (catalogRef.current) {
      catalogRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleAdd = (product) => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart!`);
    setAddedName(product.name);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setAddedName(null), 900);
  };

  const handleDecrement = (product, qty) => {
    if (qty <= 1) {
      dispatch(removeFromCart(product.name));
    } else {
      dispatch(decreaseQuantity(product.name));
    }
  };

  const startIdx =
    filteredProducts.length === 0 ? 0 : (safePage - 1) * itemsPerPage + 1;
  const endIdx = Math.min(
    safePage * itemsPerPage,
    filteredProducts.length
  );

  return (
    <div className="rm-page cat-page">
      {/* COMPACT CINEMATIC VIDEO HERO */}
      <section className="cat-hero">
        {!videoFailed && videoUrl ? (
          <video
            key={videoUrl}
            className="cat-hero-video"
            autoPlay
            muted
            loop
            playsInline
            poster={posterUrl}
            onError={() => setVideoFailed(true)}
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        ) : (
          <img
            className="cat-hero-video"
            src={posterUrl}
            alt={`${titleLine1} ${titleLine2}`}
          />
        )}

        <div className="cat-hero-overlay" />

        <div className="rm-container cat-hero-content">
          <div className="cat-hero-text">
            <p className="rm-eyebrow">{eyebrow}</p>
            <h1 className="rm-serif">
              {titleLine1} <span>{titleLine2}</span>
            </h1>
            <p className="cat-hero-sub">{subtitle}</p>
          </div>

          <Link to="/cart" className="cat-hero-cart">
            <span>View Basket</span>
            <strong>{totalCartItems} items ↗</strong>
          </Link>
        </div>
      </section>

      {/* CATALOGUE WORKSPACE */}
      <section className="cat-workspace" ref={catalogRef}>
        <div className="rm-container">
          {/* Compact Category Pill Strip */}
          <div className="cat-strip-wrap">
            <div
              className="cat-strip"
              role="tablist"
              aria-label="Product categories"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`cat-pill ${
                    selectedCategory === cat ? "is-active" : ""
                  }`}
                  onClick={() => handleCategoryChange(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Search, Sort & Count Bar */}
          <div className="cat-toolbar">
            <p className="cat-result-count">
              Showing <strong>{startIdx}–{endIdx}</strong> of{" "}
              <strong>{filteredProducts.length}</strong> products
            </p>

            <div className="cat-toolbar-right">
              <div className="cat-search">
                <span aria-hidden="true">⌕</span>
                <input
                  type="text"
                  placeholder={searchPlaceholder}
                  value={search}
                  onChange={(e) => handleSearchChange(e.target.value)}
                />
                {search && (
                  <button
                    type="button"
                    className="cat-search-clear"
                    aria-label="Clear search"
                    onClick={() => handleSearchChange("")}
                  >
                    ×
                  </button>
                )}
              </div>

              <select
                className="cat-sort"
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                aria-label="Sort products"
              >
                <option value="featured">Sort: Featured</option>
                <option value="discount">Highest Discount</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {paginatedProducts.length > 0 ? (
            <div className="cat-grid">
              {paginatedProducts.map((product) => {
                const qty = getQty(product.name);
                const discount = product.oldPrice
                  ? Math.round(
                      ((product.oldPrice - product.price) / product.oldPrice) *
                        100
                    )
                  : null;
                const badgeLabel = product.group || product.category;

                return (
                  <article className="cat-card" key={product.name}>
                    <div className="cat-card-media">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                      />
                      {discount ? (
                        <span className="cat-badge">{discount}% OFF</span>
                      ) : (
                        <span className="cat-badge is-gold">{badgeLabel}</span>
                      )}
                    </div>

                    <div className="cat-card-body">
                      <p className="cat-card-tag">{badgeLabel}</p>
                      <h3>{product.name}</h3>
                      <p className="cat-card-unit">
                        {product.weight || product.description}
                      </p>

                      <div className="cat-card-foot">
                        <div className="cat-price">
                          <strong>₹{product.price}</strong>
                          {product.oldPrice && <del>₹{product.oldPrice}</del>}
                        </div>

                        {qty > 0 ? (
                          <div className="cat-qty-stepper">
                            <button
                              type="button"
                              aria-label={`Decrease ${product.name}`}
                              onClick={() => handleDecrement(product, qty)}
                            >
                              −
                            </button>
                            <span>{qty}</span>
                            <button
                              type="button"
                              aria-label={`Increase ${product.name}`}
                              onClick={() =>
                                dispatch(increaseQuantity(product.name))
                              }
                            >
                              +
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            className={`cat-add-btn ${
                              addedName === product.name ? "is-added" : ""
                            }`}
                            onClick={() => handleAdd(product)}
                          >
                            {addedName === product.name ? "ADDED ✓" : "+ ADD"}
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="cat-empty">
              <p>No products matched your filter or search.</p>
              <button
                type="button"
                className="rm-btn-forest"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearch("");
                  setCurrentPage(1);
                }}
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Working Pagination */}
          {totalPages > 1 && (
            <nav className="cat-pagination" aria-label="Product pagination">
              <button
                type="button"
                className="cat-page-btn"
                disabled={safePage === 1}
                onClick={() => handlePageChange(safePage - 1)}
              >
                ← Previous
              </button>

              <div className="cat-page-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      type="button"
                      className={`cat-page-num ${
                        safePage === page ? "is-active" : ""
                      }`}
                      onClick={() => handlePageChange(page)}
                      aria-current={safePage === page ? "page" : undefined}
                    >
                      {page}
                    </button>
                  )
                )}
              </div>

              <button
                type="button"
                className="cat-page-btn"
                disabled={safePage === totalPages}
                onClick={() => handlePageChange(safePage + 1)}
              >
                Next →
              </button>
            </nav>
          )}
        </div>
      </section>

      <SiteFooter legalNote={legalNote} />
    </div>
  );
}

export default CatalogPage;
