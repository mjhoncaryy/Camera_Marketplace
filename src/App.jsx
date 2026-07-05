import { categories } from "./data/categories";
import { products } from "./data/products";
import { testimonials } from "./data/testimonials";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Metrics from "./components/Metrics";
import PinnedStory from "./components/PinnedStory";
import CategoryGrid from "./components/CategoryGrid";
import ProductGrid from "./components/ProductGrid";
import VelocityMarquee from "./components/VelocityMarquee";
import EditorialFeature from "./components/EditorialFeature";
import Testimonials from "./components/Testimonials";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Metrics />
        <PinnedStory />
        <CategoryGrid categories={categories} />
        <ProductGrid products={products} />
        <VelocityMarquee
          items={[
            "Leica M Mount",
            "Medium Format",
            "Super 35",
            "Full Frame",
            "Rangefinder",
            "Cine Prime",
            "Mirrorless",
            "Vintage Glass",
            "Verified Seller",
            "Clean Optics",
          ]}
        />
        <EditorialFeature />
        <Testimonials testimonials={testimonials} />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

export default App;
