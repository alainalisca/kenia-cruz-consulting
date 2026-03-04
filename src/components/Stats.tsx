"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Reveal, Counter, FloatingOrb } from "./animations";

const STATS = [
  { value: 5.2, prefix: "$", suffix: "M+", label: "Retail Portfolio Managed", decimals: 1 },
  { value: 10, suffix: "+", label: "Years in Beauty & CPG", decimals: 0 },
  { value: 4, suffix: "", label: "Iconic Brands Served", decimals: 0 },
  { value: 100, suffix: "%", label: "Revenue Accountability", decimals: 0 },
];

export function Stats() {
  return (
    <section
      id="results"
      className="relative overflow-hidden"
      style={{
        padding: "100px clamp(20px, 4vw, 50px)",
        background: "var(--espresso)",
        color: "var(--cream)",
      }}
    >
      <FloatingOrb size="350px" color="var(--terracotta)" top="10%" left="80%" delay={1} />
      <FloatingOrb size="250px" color="var(--olive)" top="60%" left="-5%" delay={3} />

      <div className="max-w-[1200px] mx-auto relative z-10">
        <Reveal>
          <p
            className="text-center mb-4"
            style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
              fontSize: "14px", letterSpacing: "3px",
              textTransform: "uppercase" as const,
              color: "var(--caramel)", fontWeight: 600,
            }}
          >
            The Numbers Speak
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2
            className="text-center mb-16"
            style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
              fontSize: "clamp(36px, 4vw, 52px)", fontWeight: 300,
              color: "var(--cream)",
            }}
          >
            Proven results that{" "}
            <span style={{ fontStyle: "italic", color: "var(--caramel)" }}>drive growth.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, i) => {
            const ref = useRef(null);
            const isInView = useInView(ref, { once: true });
            return (
              <motion.div
                ref={ref}
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{
                  y: -4,
                  background: "rgba(255,255,255,0.08)",
                  borderColor: "rgba(196, 149, 106, 0.4)",
                }}
                className="text-center rounded-2xl"
                style={{
                  padding: "40px 24px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <p
                  className="mb-3"
                  style={{
                    fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
                    fontSize: "52px", fontWeight: 300,
                    color: "var(--caramel)",
                  }}
                >
                  <Counter
                    end={stat.value}
                    prefix={stat.prefix || ""}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </p>
                <p
                  style={{
                    fontSize: "13px", letterSpacing: "1.5px",
                    textTransform: "uppercase" as const,
                    color: "#B0A89E", fontWeight: 400,
                  }}
                >
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
