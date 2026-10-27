"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type Props = {
  as?: "section" | "div" | "footer";
  id?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  "aria-labelledby"?: string;
};

/**
 * Rides a section in once as it enters the viewport. Content is visible by default:
 * only sections that start below the fold are held back, so nothing flashes and
 * nothing stays hidden if scripts fail or the visitor prefers reduced motion.
 */
export default function Reveal({ as = "section", children, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.dataset.reveal = "pending";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.reveal = "in";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = as;
  return (
    <Tag ref={ref as React.RefObject<HTMLElement & HTMLDivElement>} {...rest}>
      {children}
    </Tag>
  );
}
