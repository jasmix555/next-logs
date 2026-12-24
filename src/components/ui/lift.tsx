"use client"; // needed: hovering only happens in the browser

import { motion, useReducedMotion } from "motion/react";

/**
 * Raises its content a little, with a spring, while the mouse is over it.
 * Only this wrapper runs in the browser: the children stay Server Components.
 * ponytail: hover only. `whileTap` would add a second Tab stop around the link.
 */
export function Lift({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      {children}
    </motion.div>
  );
}
