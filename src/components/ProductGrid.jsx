import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import ScrollReveal from "./ScrollReveal";

const filters = ["All", "Digital", "Film", "Cinema", "Lenses", "Collectibles"];

function ProductGrid({ products }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const filteredProducts = useMemo(() => {
    if (activeFilter === "All") return products;
    return products.filter((product) => product.category === activeFilter);
  }, [activeFilter, products]);

  return (
    <section className="product-section section-shell" id="digital">
      <ScrollReveal className="section-heading product-section__heading">
        <div>
          <p className="section-kicker">Marketplace preview</p>
          <h2>Listings with the details collectors and working crews actually read.</h2>
          <p>
            Filter a local mock catalogue by discipline. No backend is connected, and every listing is
            static sample data.
          </p>
        </div>
      </ScrollReveal>

      <div className="filter-tabs" role="tablist" aria-label="Product category filters">
        {filters.map((filter) => (
          <button
            aria-selected={activeFilter === filter}
            className={activeFilter === filter ? "is-active" : ""}
            key={filter}
            onClick={() => setActiveFilter(filter)}
            role="tab"
            type="button"
          >
            {filter}
          </button>
        ))}
      </div>

      <motion.div className="product-grid" layout>
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

export default ProductGrid;
