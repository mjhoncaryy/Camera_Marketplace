import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

function CategoryGrid({ categories }) {
  return (
    <section className="categories section-shell" id="rare-collectibles">
      <ScrollReveal className="section-heading">
        <p className="section-kicker">Browse by discipline</p>
        <h2>Equipment categories shaped around how image-makers work.</h2>
      </ScrollReveal>

      <div className="category-grid">
        {categories.map((category, index) => (
          <motion.article
            className={`category-card category-card--${category.layout} tone-${category.tone}`}
            key={category.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6 }}
          >
            <span className="category-card__count">{category.itemCount} items</span>
            <div>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
            </div>
            <button type="button" aria-label={`Browse ${category.title}`}>
              <ArrowUpRight size={18} strokeWidth={1.7} aria-hidden="true" />
            </button>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default CategoryGrid;
