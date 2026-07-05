function Footer() {
  return (
    <footer className="footer section-shell" id="lenses">
      <div>
        <a className="footer__brand" href="#top">
          NoirFrame
        </a>
        <p>Curated cameras for deliberate image-makers.</p>
      </div>

      <div className="footer__links" aria-label="Footer links">
        <a href="#market">Marketplace</a>
        <a href="#digital">Categories</a>
        <a href="#journal">Journal</a>
        <a href="#top">Contact</a>
      </div>

      <form className="footer__newsletter" aria-label="Newsletter signup">
        <label htmlFor="newsletter-email">Market notes</label>
        <div>
          <input id="newsletter-email" type="email" placeholder="Email address" />
          <button type="submit">Subscribe</button>
        </div>
      </form>

      <div className="footer__legal">
        <span>© 2026 NoirFrame</span>
        <a href="#top">Privacy</a>
        <a href="#top">Terms</a>
      </div>
    </footer>
  );
}

export default Footer;
