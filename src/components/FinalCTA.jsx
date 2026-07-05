import { ArrowUpRight, Camera } from "lucide-react";
import MagneticButton from "./MagneticButton";
import ScrollReveal from "./ScrollReveal";

function FinalCTA() {
  return (
    <section className="final-cta section-shell" id="cinema">
      <ScrollReveal className="final-cta__content">
        <Camera size={26} strokeWidth={1.6} aria-hidden="true" />
        <h2>Find the camera that changes how you look.</h2>
        <div className="final-cta__actions">
          <MagneticButton href="#market" icon={ArrowUpRight}>
            Start Browsing
          </MagneticButton>
          <MagneticButton href="#market" variant="ghost">
            List Your Gear
          </MagneticButton>
        </div>
      </ScrollReveal>
    </section>
  );
}

export default FinalCTA;
