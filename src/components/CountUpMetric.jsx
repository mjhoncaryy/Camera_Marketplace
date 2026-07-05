import { animate, useInView, useMotionValue, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function CountUpMetric({ value, suffix = "", label, detail }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-12% 0px" });
  const motionValue = useMotionValue(0);
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(shouldReduceMotion ? value : 0);

  useEffect(() => {
    const unsubscribe = motionValue.on("change", (latest) => {
      setDisplayValue(Math.round(latest));
    });

    return unsubscribe;
  }, [motionValue]);

  useEffect(() => {
    if (!isInView || shouldReduceMotion) return undefined;

    const controls = animate(motionValue, value, {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
    });

    return controls.stop;
  }, [isInView, motionValue, shouldReduceMotion, value]);

  return (
    <div className="metric" ref={ref}>
      <span className="metric__value">
        {displayValue.toLocaleString()}
        {suffix}
      </span>
      <span className="metric__label">{label}</span>
      {detail ? <span className="metric__detail">{detail}</span> : null}
    </div>
  );
}

export default CountUpMetric;
