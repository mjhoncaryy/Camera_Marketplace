import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";

const navLinks = ["Market", "Film", "Digital", "Cinema", "Lenses", "Journal"];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Primary navigation">
        <a className="navbar__brand" href="#top" aria-label="NoirFrame home">
          NoirFrame
        </a>

        <div className="navbar__links" aria-label="Marketplace sections">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`}>
              {link}
            </a>
          ))}
        </div>

        <div className="navbar__actions">
          <button className="icon-button icon-button--text" type="button">
            <Search size={17} strokeWidth={1.7} aria-hidden="true" />
            <span>Search</span>
          </button>
          <button className="icon-button" type="button" aria-label="Open wishlist">
            <Heart size={17} strokeWidth={1.7} aria-hidden="true" />
          </button>
          <button className="icon-button" type="button" aria-label="Open cart">
            <ShoppingBag size={17} strokeWidth={1.7} aria-hidden="true" />
          </button>
          <button
            className="icon-button navbar__menu-button"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={19} strokeWidth={1.7} /> : <Menu size={19} strokeWidth={1.7} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
          >
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
                {link}
              </a>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
