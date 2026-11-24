"use client";

import { motion, MotionConfig } from "framer-motion";

interface Props {
  children: React.ReactNode;
}

export default function Template({ children }: Props) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-1 flex-col"
        initial={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
