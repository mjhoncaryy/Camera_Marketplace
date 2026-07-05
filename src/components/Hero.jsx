import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import BlurText from "./BlurText";
import MagneticButton from "./MagneticButton";
import RevealText from "./RevealText";

const productImage = (filename) => `${import.meta.env.BASE_URL}images/products/${filename}`;

const heroProducts = {
  leica: {
    imageUrl: productImage("leica-m6.png"),
    imageAlt: "Front view of a Leica M6 rangefinder camera",
    imagePosition: "center 48%",
  },
  nikon: {
    imageUrl: productImage("nikon-f3-hp.png"),
    imageAlt: "Nikon F3 HP film camera body with cap",
    imagePosition: "center 46%",
  },
  zeiss: {
    imageUrl: productImage("zeiss-planar-50.png"),
    imageAlt: "Zeiss Planar 50mm f/1.4 lens",
    imagePosition: "center 50%",
  },
};

function HeroProductComposition() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="hero-visual"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 34, scale: 0.98 }}
      animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Featured camera listings"
    >
      <motion.article
        className="camera-card camera-card--rear camera-card--lens"
        animate={shouldReduceMotion ? undefined : { y: [-6, 8, -6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="camera-card__label">Cine Prime</span>
        <div className="camera-card__media camera-card__media--lens">
          <img
            src={heroProducts.zeiss.imageUrl}
            alt={heroProducts.zeiss.imageAlt}
            style={{ objectPosition: heroProducts.zeiss.imagePosition }}
          />
        </div>
        <strong>Zeiss Planar</strong>
        <small>50mm f/1.4</small>
      </motion.article>

      <motion.article
        className="camera-card camera-card--main"
        animate={shouldReduceMotion ? undefined : { y: [8, -8, 8] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="camera-card__topline">
          <span>Featured</span>
          <span>Tokyo, JP</span>
        </div>
        <div className="camera-card__media camera-card__media--main">
          <img
            src={heroProducts.leica.imageUrl}
            alt={heroProducts.leica.imageAlt}
            style={{ objectPosition: heroProducts.leica.imagePosition }}
          />
        </div>
        <div className="camera-card__body">
          <strong className="camera-card__name">Leica M6 Classic</strong>
          <small className="camera-card__details">35mm / Rangefinder / Excellent</small>
          <div className="camera-card__price">$3,850</div>
        </div>
      </motion.article>

      <motion.article
        className="camera-card camera-card--rear camera-card--film"
        animate={shouldReduceMotion ? undefined : { y: [4, -10, 4] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="camera-card__label">Serviced</span>
        <div className="camera-card__media camera-card__media--compact">
          <img
            src={heroProducts.nikon.imageUrl}
            alt={heroProducts.nikon.imageAlt}
            style={{ objectPosition: heroProducts.nikon.imagePosition }}
          />
        </div>
        <strong>Nikon F3 HP</strong>
        <small>F Mount / 35mm</small>
      </motion.article>
    </motion.div>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const headlineY = useTransform(scrollY, [0, 600], [0, shouldReduceMotion ? 0 : -48]);
  const visualY = useTransform(scrollY, [0, 600], [0, shouldReduceMotion ? 0 : 64]);

  return (
    <section className="hero section-shell" id="top">
      <motion.div className="hero__copy" style={{ y: headlineY }}>
        <p className="section-kicker">Curated camera marketplace</p>
        <h1>
          <BlurText text="Cameras with character, curated for the frame." />
        </h1>
        <RevealText
          className="hero__lede"
          text={"Digital, analog, and cinema equipment selected for character, condition, and craft."}
          delay={0.28}
        />
        <div className="hero__actions">
          <MagneticButton href="#market" icon={ArrowUpRight}>
            Explore Market
          </MagneticButton>
          <MagneticButton href="#rare-collectibles" variant="ghost">
            View Rare Finds
          </MagneticButton>
        </div>
      </motion.div>

      <motion.div className="hero__visual-wrap" style={{ y: visualY }}>
        <HeroProductComposition />
      </motion.div>
    </section>
  );
}

export default Hero;
