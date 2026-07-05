import { motion, useReducedMotion } from "framer-motion";

const easeOutExpo = [0.16, 1, 0.3, 1];

function BlurText({ text, mode = "word", className = "" }) {
  const shouldReduceMotion = useReducedMotion();
  const parts = mode === "character" ? Array.from(text) : text.split(" ");

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      className={`blur-text ${className}`}
      aria-label={text}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: mode === "character" ? 0.018 : 0.07,
            delayChildren: 0.12,
          },
        },
      }}
    >
      {parts.map((part, index) => (
        <motion.span
          aria-hidden="true"
          className="blur-text__unit"
          key={`${part}-${index}`}
          variants={{
            hidden: { opacity: 0, y: 18, filter: "blur(18px)" },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: { duration: 0.9, ease: easeOutExpo },
            },
          }}
        >
          {part === " " ? "\u00A0" : part}
          {mode === "word" && index < parts.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default BlurText;
