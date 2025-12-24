import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "motion/react";

interface AnimatedCounterProps {
  value: number;
  duration: number;
  suffix?: string;
  formatter?: (value: number) => string;
  index: number;
  dynamicSuffix?: boolean;
}

export function AnimatedCounter({ value, duration, suffix = "", formatter, index, dynamicSuffix = false }: AnimatedCounterProps) {
  const count = useMotionValue(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: duration,
        ease: "easeOut"
      });
      return controls.stop;
    }
  }, [isInView, count, value, duration]);

  const displayValue = useTransform(count, (latest) => {
    if (formatter) {
      return formatter(latest);
    }
    return Math.floor(latest).toString();
  });

  return (
    <motion.div
      ref={ref}
      className="text-6xl md:text-7xl mb-4 text-[#1a1a1a] relative z-10"
      style={{ fontFamily: 'Bebas Neue, sans-serif' }}
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      transition={{ delay: index * 0.2, type: "spring", bounce: 0.5 }}
    >
      <motion.span>{displayValue}</motion.span>
      {!dynamicSuffix && suffix}
    </motion.div>
  );
}