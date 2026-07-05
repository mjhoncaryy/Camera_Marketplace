import { Eye, Heart } from "lucide-react";
import { motion } from "framer-motion";

function ProductCard({ product }) {
  return (
    <motion.article
      className={`product-card tone-${product.visualTone}`}
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
    >
      <button className="product-card__wish" type="button" aria-label={`Add ${product.name} to wishlist`}>
        <Heart size={17} strokeWidth={1.7} aria-hidden="true" />
      </button>

      <div className="product-card__visual">
        <img
          src={product.imageUrl}
          alt={product.imageAlt}
          loading="lazy"
          style={{ objectPosition: product.imagePosition }}
        />
      </div>

      <div className="product-card__content">
        <div>
          <h3>{product.name}</h3>
          <p>
            {product.brand} / {product.category} / {product.system}
          </p>
        </div>

        <dl className="product-card__meta">
          <div>
            <dt>Condition</dt>
            <dd>{product.condition}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{product.location}</dd>
          </div>
          <div>
            <dt>Seller</dt>
            <dd>{product.sellerRating.toFixed(1)}</dd>
          </div>
        </dl>

        <div className="product-card__tags">
          {product.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="product-card__footer">
          <strong>${product.price.toLocaleString()}</strong>
          <button type="button">
            <Eye size={16} strokeWidth={1.7} aria-hidden="true" />
            <span>Quick View</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default ProductCard;
