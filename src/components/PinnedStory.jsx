import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import ScrollReveal from "./ScrollReveal";

const productImage = (filename) => `${import.meta.env.BASE_URL}images/products/${filename}`;

const storyPanels = [
  {
    title: "Digital bodies for modern precision",
    description: "Fast autofocus, trusted sensors, and working bodies listed with firmware and usage notes.",
    meta: "Mirrorless / DSLR / Compact",
    imageUrl: productImage("canon-r5-mark-ii.png"),
    imageAlt: "Canon EOS R5 Mark II camera body",
    imagePosition: "center 50%",
  },
  {
    title: "Film cameras for tactile image-making",
    description: "Mechanical bodies and medium-format systems reviewed for meters, seals, curtains, and service history.",
    meta: "35mm / 120 / Rangefinder",
    imageUrl: productImage("leica-m6.png"),
    imageAlt: "Leica M6 film rangefinder camera",
    imagePosition: "center 48%",
  },
  {
    title: "Cinema rigs for controlled production",
    description: "Camera packages, cages, monitors, and production bodies grouped around mount and set readiness.",
    meta: "Super 35 / Full Frame / RAW",
    imageUrl: productImage("sony-fx3.png"),
    imageAlt: "Sony FX3 Cinema Line camera body",
    imagePosition: "center 50%",
  },
  {
    title: "Lenses selected by mount, character, and condition",
    description: "Glass is organized by rendering, optical notes, mount compatibility, and sample-ready condition.",
    meta: "Prime / Zoom / Vintage",
    imageUrl: productImage("zeiss-planar-50.png"),
    imageAlt: "Zeiss Planar 50mm f/1.4 lens",
    imagePosition: "center 50%",
  },
];

function PinnedStory() {
  const ref = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const visualScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 0.97]);
  const visualY = useTransform(scrollYProgress, [0, 1], [shouldReduceMotion ? 0 : 0, shouldReduceMotion ? 0 : -56]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIndex = Math.min(storyPanels.length - 1, Math.floor(latest * storyPanels.length));
    setActiveIndex(nextIndex);
  });

  return (
    <section className="pinned-story" id="market" ref={ref}>
      <div className="pinned-story__inner section-shell">
        <motion.div className="pinned-story__visual" style={{ scale: visualScale, y: visualY }}>
          <div className={`story-visual story-visual--${activeIndex}`}>
            <div className="story-visual__plate">
              <span>{storyPanels[activeIndex].meta}</span>
              <strong>{storyPanels[activeIndex].title}</strong>
            </div>
            <div className="story-visual__camera">
              <img
                src={storyPanels[activeIndex].imageUrl}
                alt={storyPanels[activeIndex].imageAlt}
                style={{ objectPosition: storyPanels[activeIndex].imagePosition }}
              />
            </div>
          </div>
        </motion.div>

        <div className="pinned-story__panels">
          {storyPanels.map((panel, index) => (
            <ScrollReveal className="story-panel" key={panel.title}>
              <span className="story-panel__index">{String(index + 1).padStart(2, "0")}</span>
              <h2>{panel.title}</h2>
              <p>{panel.description}</p>
              <small>{panel.meta}</small>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PinnedStory;
