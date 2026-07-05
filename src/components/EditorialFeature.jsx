import { ShieldCheck, SlidersHorizontal, TimerReset } from "lucide-react";
import RevealText from "./RevealText";
import ScrollReveal from "./ScrollReveal";

const productImage = (filename) => `${import.meta.env.BASE_URL}images/products/${filename}`;

const notes = [
  {
    icon: TimerReset,
    title: "Shutter count and service history",
    text: "Listings distinguish cosmetic patina from mechanical risk with clear usage and repair notes.",
  },
  {
    icon: SlidersHorizontal,
    title: "Optical condition and fungus checks",
    text: "Lens listings call out haze, separation, fungus, coating marks, and aperture behavior.",
  },
  {
    icon: ShieldCheck,
    title: "Seller provenance and verified listings",
    text: "Marketplace signals help separate collector-grade equipment from vague private listings.",
  },
];

function EditorialFeature() {
  return (
    <section className="editorial section-shell" id="journal">
      <div className="editorial__copy">
        <p className="section-kicker">Condition notes</p>
        <RevealText
          as="h2"
          text={"The difference is in the condition notes."}
          className="editorial__headline"
        />
        <ScrollReveal>
          <p>
            A good listing should tell you how the tool behaves, not just how it photographs. NoirFrame
            treats inspection notes as the center of the marketplace.
          </p>
        </ScrollReveal>
      </div>

      <div className="editorial__composition">
        <div className="editorial__plate">
          <img
            src={productImage("hasselblad-500cm.png")}
            alt="Hasselblad 500CM medium-format camera with lens"
            loading="lazy"
          />
          <span>Inspection sheet</span>
          <strong>500CM / V System</strong>
          <small>Film back tested / mirror foam clean / Planar glass clear</small>
        </div>
        <div className="editorial__notes">
          {notes.map((note, index) => {
            const Icon = note.icon;
            return (
              <ScrollReveal className="editorial-note" delay={index * 0.08} key={note.title}>
                <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                <h3>{note.title}</h3>
                <p>{note.text}</p>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default EditorialFeature;
