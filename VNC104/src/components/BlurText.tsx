import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

interface BlurTextProps {
  text: string;
  className?: string;
  delayOffset?: number;
}

export default function BlurText({ text, className, delayOffset = 0 }: BlurTextProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(el);
        }
      },
      {
        threshold: 0.1, // Trigger at 10% visibility
      }
    );

    observer.observe(el);

    return () => {
      if (el) {
        observer.unobserve(el);
      }
    };
  }, []);

  const words = text.split(" ");

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        rowGap: "0.1em",
      }}
    >
      {words.map((word, i) => {
        const delay = delayOffset + (i * 45) / 1000; // gentler stagger
        return (
          <motion.span
            id={`blur-word-${i}`}
            key={i}
            initial={{ filter: "blur(8px)", opacity: 0, y: 12 }}
            animate={
              isInView
                ? {
                    filter: "blur(0px)",
                    opacity: 1,
                    y: 0,
                  }
                : { filter: "blur(8px)", opacity: 0, y: 12 }
            }
            transition={{
              duration: 1.1,
              ease: [0.25, 0.1, 0.25, 1],
              delay: delay,
            }}
            style={{
              display: "inline-block",
              marginRight: "0.28em",
            }}
          >
            {word}
          </motion.span>
        );
      })}
    </div>
  );
}
