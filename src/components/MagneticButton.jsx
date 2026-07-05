import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

function MagneticButton({
  children,
  className = "",
  variant = "primary",
  href,
  icon: Icon,
  type = "button",
  ...rest
}) {
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 240, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 240, damping: 22, mass: 0.4 });
  const classNames = `magnetic-button magnetic-button--${variant} ${className}`;

  function handleMouseMove(event) {
    if (shouldReduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.16);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.16);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const sharedProps = {
    className: classNames,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    style: shouldReduceMotion ? undefined : { x: springX, y: springY },
    whileTap: shouldReduceMotion ? undefined : { scale: 0.98, y: 1 },
    ...rest,
  };

  const content = (
    <>
      <span>{children}</span>
      {Icon ? <Icon aria-hidden="true" size={17} strokeWidth={1.7} /> : null}
    </>
  );

  if (href) {
    return (
      <motion.a href={href} {...sharedProps}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} {...sharedProps}>
      {content}
    </motion.button>
  );
}

export default MagneticButton;
