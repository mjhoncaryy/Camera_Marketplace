import { motion, useReducedMotion } from "framer-motion";

const easeOutExpo = [0.16, 1, 0.3, 1];

function RevealText({ text, as: Tag = "p", className = "", delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  const lines = text.split("\n").filter(Boolean);

  if (shouldReduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <span className="reveal-line" key={line}>
          <motion.span
            initial={{ y: "115%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.85, delay: delay + index * 0.08, ease: easeOutExpo }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export default RevealText;
