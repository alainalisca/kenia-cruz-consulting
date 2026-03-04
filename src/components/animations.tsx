"use client";

import { useRef, useEffect, useState, ReactNode } from "react";
import { motion, useInView, useAnimation, Variants } from "framer-motion";

/* ─── Scroll-triggered Reveal ──────────────────────────────────────── */
interface RevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "scale";
  className?: string;
  once?: boolean;
}

const directionMap = {
  up: { y: 50, x: 0, scale: 1 },
  down: { y: -50, x: 0, scale: 1 },
  left: { y: 0, x: 50, scale: 1 },
  right: { y: 0, x: -50, scale: 1 },
  scale: { y: 0, x: 0, scale: 0.92 },
};

export function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
  once = true,
}: RevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, margin: "-60px" });
  const d = directionMap[direction];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: d.y, x: d.x, scale: d.scale }}
      animate={
        isInView
          ? { opacity: 1, y: 0, x: 0, scale: 1 }
          : { opacity: 0, y: d.y, x: d.x, scale: d.scale }
      }
      transition={{
        duration: 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Text Rotator ─────────────────────────────────────────────────── */
interface TextRotatorProps {
  words: string[];
  interval?: number;
}

export function TextRotator({ words, interval = 2600 }: TextRotatorProps) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIdx((i) => (i + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words.length, interval]);

  return (
    <span className="inline-block relative" style={{ minWidth: "200px" }}>
      {words.map((word, i) => (
        <motion.span
          key={word}
          initial={{ opacity: 0, y: 18 }}
          animate={{
            opacity: i === idx ? 1 : 0,
            y: i === idx ? 0 : 18,
          }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0"
          style={{
            color: "var(--caramel)",
            display: i === idx ? "inline" : "none",
          }}
        >
          {word}
        </motion.span>
      ))}
      {/* Invisible spacer for width */}
      <span className="invisible">{words.reduce((a, b) => (a.length > b.length ? a : b))}</span>
    </span>
  );
}

/* ─── Animated Counter ─────────────────────────────────────────────── */
interface CounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  decimals?: number;
}

export function Counter({
  end,
  suffix = "",
  prefix = "",
  duration = 2000,
  decimals = 0,
}: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Number(start.toFixed(decimals)));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, end, duration, decimals]);

  return (
    <span ref={ref}>
      {prefix}
      {decimals > 0 ? count.toFixed(decimals) : count}
      {suffix}
    </span>
  );
}

/* ─── Floating Orb ─────────────────────────────────────────────────── */
interface FloatingOrbProps {
  size: string;
  color: string;
  top: string;
  left: string;
  delay?: number;
}

export function FloatingOrb({ size, color, top, left, delay = 0 }: FloatingOrbProps) {
  return (
    <div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        background: color,
        top,
        left,
        filter: "blur(60px)",
        opacity: 0.3,
        animation: `float ${6 + delay}s ease-in-out infinite alternate`,
        animationDelay: `${delay}s`,
      }}
    />
  );
}

/* ─── Magnetic Hover Button ────────────────────────────────────────── */
interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  dark?: boolean;
  onClick?: () => void;
}

export function MagneticButton({
  children,
  href = "#",
  dark = false,
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
    setPos({ x, y });
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="inline-flex items-center gap-2.5 rounded-full cursor-pointer no-underline"
      style={{
        padding: "16px 36px",
        background: dark ? "var(--espresso)" : "transparent",
        color: dark ? "var(--cream)" : "var(--espresso)",
        border: dark ? "2px solid var(--espresso)" : "2px solid var(--espresso)",
        fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
        fontSize: "14px",
        fontWeight: 600,
        letterSpacing: "2px",
        textTransform: "uppercase" as const,
      }}
    >
      {children}
      <span className="text-lg">→</span>
    </motion.a>
  );
}
