import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { pageTransition } from "@/lib/animations";
import { skipEnterAnimation } from "@/lib/hydration";

export default function PageTransition({ children }: { children: ReactNode }) {
  const [skipEnter] = useState(skipEnterAnimation);

  // A div, not <main>: App.tsx already wraps every route in
  // <main id="main-content">, and two main landmarks per page confuse screen
  // readers and agents that navigate by landmark.
  return (
    <motion.div
      variants={pageTransition}
      initial={skipEnter ? false : "initial"}
      animate="animate"
      exit="exit"
      // `relative` makes this the containing block for the decorative
      // absolutely-positioned blobs inside the page's sections, so `clip`
      // actually trims their horizontal overflow. Without it those blobs anchor
      // to the root, widen the mobile layout viewport, and push the fixed
      // navbar (and its hamburger) off-centre. `clip` avoids a scroll container
      // so sticky/scroll-anchoring keep working.
      className="relative overflow-x-clip"
    >
      {children}
    </motion.div>
  );
}
