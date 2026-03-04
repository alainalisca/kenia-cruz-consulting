"use client";

import { motion } from "framer-motion";
import { Reveal } from "./animations";

const SKILLS = [
  "P&L Management",
  "Revenue Planning",
  "Trade Spend",
  "Retail Strategy",
  "Neilson Analytics",
  "Forecasting",
  "Key Account Management",
  "Brand Launch",
  "Cross-functional Leadership",
  "Promotional ROI",
];

export function Education() {
  return (
    <section
      style={{ padding: "100px clamp(20px, 4vw, 50px)", background: "var(--warm-white)" }}
    >
      <div className="max-w-[1000px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <Reveal direction="right">
            <div>
              <p
                className="mb-4"
                style={{
                  fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
                  fontSize: "14px", letterSpacing: "3px",
                  textTransform: "uppercase" as const,
                  color: "var(--caramel)", fontWeight: 600,
                }}
              >
                Education
              </p>
              <h3
                className="mb-2"
                style={{
                  fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
                  fontSize: "28px", fontWeight: 600,
                }}
              >
                Stony Brook University
              </h3>
              <p style={{ fontSize: "15px", color: "var(--muted)", marginBottom: "4px" }}>
                Bachelor of Arts (B.A.)
              </p>
              <p style={{ fontSize: "15px", color: "var(--muted)", marginBottom: "4px" }}>
                Political Science & Government
              </p>
              <p style={{ fontSize: "13px", color: "var(--warm-tan)", letterSpacing: "1px" }}>
                2010 — 2014
              </p>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.15}>
            <div>
              <p
                className="mb-4"
                style={{
                  fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
                  fontSize: "14px", letterSpacing: "3px",
                  textTransform: "uppercase" as const,
                  color: "var(--caramel)", fontWeight: 600,
                }}
              >
                Core Competencies
              </p>
              <div className="flex flex-wrap gap-2.5">
                {SKILLS.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.05 }}
                    whileHover={{
                      background: "var(--espresso)",
                      color: "var(--cream)",
                      borderColor: "var(--espresso)",
                    }}
                    className="rounded-full cursor-default"
                    style={{
                      padding: "8px 18px",
                      border: "1px solid var(--warm-tan)",
                      fontSize: "13px", fontWeight: 400,
                      color: "var(--espresso)",
                      transition: "all 0.3s ease",
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
