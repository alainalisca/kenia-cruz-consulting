"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./animations";

const BRANDS = ["Eva NYC", "Oscar de la Renta", "Monse", "Stellae International"];

const TIMELINE = [
  {
    period: "2023 — 2026",
    role: "Account Manager",
    company: "Eva NYC",
    detail: "Owned $5.2M+ retail portfolio with full P&L responsibility",
  },
  {
    period: "2021 — 2022",
    role: "Associate Account Manager",
    company: "Eva NYC",
    detail: "Managed Ulta Beauty mass channel across forecasting & execution",
  },
  {
    period: "2017 — 2021",
    role: "Account Supervisor",
    company: "Oscar de la Renta",
    detail: "Oversaw retail & wholesale operations across RTW, jewelry, handbags & footwear",
  },
  {
    period: "2015 — 2017",
    role: "Account Executive",
    company: "Stellae International",
    detail: "Drove brand distribution and account growth",
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="relative"
      style={{
        padding: "100px clamp(20px, 4vw, 50px)",
        background: "linear-gradient(175deg, var(--cream) 0%, var(--sand) 100%)",
      }}
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Brands */}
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
            Brands I&apos;ve Worked With
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2
            className="text-center mb-14"
            style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
              fontSize: "clamp(32px, 3.5vw, 46px)", fontWeight: 300,
            }}
          >
            Trusted by <span style={{ fontWeight: 600, fontStyle: "italic" }}>iconic brands</span> in
            beauty & fashion.
          </h2>
        </Reveal>

        <div className="flex justify-center gap-6 flex-wrap mb-20">
          {BRANDS.map((brand, i) => {
            const ref = useRef(null);
            const isInView = useInView(ref, { once: true });
            return (
              <motion.div
                ref={ref}
                key={brand}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.04, borderColor: "var(--caramel)" }}
                className="rounded-xl cursor-default"
                style={{
                  padding: "28px 44px",
                  background: "var(--warm-white)",
                  border: "1px solid var(--sand)",
                  fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
                  fontSize: "20px", fontWeight: 600,
                  color: "var(--espresso)", letterSpacing: "1px",
                  boxShadow: "0 4px 24px rgba(61,48,36,0.04)",
                }}
              >
                {brand}
              </motion.div>
            );
          })}
        </div>

        {/* Timeline */}
        <div className="max-w-[800px] mx-auto">
          <Reveal>
            <p
              className="text-center mb-10"
              style={{
                fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
                fontSize: "14px", letterSpacing: "3px",
                textTransform: "uppercase" as const,
                color: "var(--caramel)", fontWeight: 600,
              }}
            >
              Career Timeline
            </p>
          </Reveal>

          {TIMELINE.map((item, i) => (
            <Reveal key={i} delay={0.1 + i * 0.12}>
              <div
                className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-4 sm:gap-8 items-start"
                style={{
                  padding: "28px 0",
                  borderBottom: "1px solid rgba(212, 196, 175, 0.25)",
                }}
              >
                <span
                  style={{
                    fontSize: "13px", letterSpacing: "1.5px",
                    color: "var(--terracotta)", fontWeight: 500,
                  }}
                >
                  {item.period}
                </span>
                <div>
                  <h4
                    className="mb-1"
                    style={{
                      fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
                      fontSize: "20px", fontWeight: 600,
                    }}
                  >
                    {item.role}
                  </h4>
                  <p
                    className="mb-1.5"
                    style={{ fontSize: "14px", color: "var(--caramel)", fontWeight: 500 }}
                  >
                    {item.company}
                  </p>
                  <p
                    style={{
                      fontSize: "14px", color: "var(--muted)",
                      fontWeight: 300, lineHeight: 1.6,
                    }}
                  >
                    {item.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
