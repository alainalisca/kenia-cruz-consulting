"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./animations";

const SERVICES = [
  {
    num: "01",
    title: "Revenue & P&L Strategy",
    desc: "Full portfolio analysis and strategic planning for retail revenue optimization, trade spend allocation, and promotional ROI maximization.",
    icon: "📊",
  },
  {
    num: "02",
    title: "Key Account Management",
    desc: "End-to-end management of retail partnerships including Ulta, Sephora, Target, and mass-market channels with proven growth frameworks.",
    icon: "🤝",
  },
  {
    num: "03",
    title: "Brand Launch & Growth",
    desc: "Go-to-market strategy for beauty and CPG brands entering or expanding in retail, including channel strategy, pricing, and distribution planning.",
    icon: "🚀",
  },
  {
    num: "04",
    title: "Retail Operations",
    desc: "Wholesale and retail operational optimization spanning forecasting, inventory planning, and cross-functional execution across divisions.",
    icon: "⚙️",
  },
  {
    num: "05",
    title: "Trade & Promotional Planning",
    desc: "Data-driven promotional investment strategies that balance brand objectives with retailer requirements for maximum sell-through.",
    icon: "📈",
  },
  {
    num: "06",
    title: "Analytics & Insights",
    desc: "Leveraging Neilson and market data to uncover growth opportunities, competitive positioning, and consumer trend analysis for strategic decisions.",
    icon: "🔍",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof SERVICES)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: 0.15 + index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -8,
        boxShadow: "0 24px 64px rgba(61,48,36,0.1)",
        borderColor: "var(--caramel)",
      }}
      className="relative overflow-hidden rounded-2xl cursor-default"
      style={{
        padding: "40px 32px",
        background: "var(--cream)",
        border: "1px solid var(--sand)",
        transition: "border-color 0.4s ease",
      }}
    >
      <div
        className="absolute"
        style={{
          top: "16px", right: "20px",
          fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
          fontSize: "48px", fontWeight: 300,
          color: "var(--warm-tan)", opacity: 0.4,
        }}
      >
        {service.num}
      </div>
      <div className="text-3xl mb-4">{service.icon}</div>
      <h3
        className="mb-3.5"
        style={{
          fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
          fontSize: "22px", fontWeight: 600,
          color: "var(--charcoal)",
        }}
      >
        {service.title}
      </h3>
      <p
        style={{
          fontSize: "14px", lineHeight: 1.75,
          color: "var(--muted)", fontWeight: 300,
        }}
      >
        {service.desc}
      </p>
    </motion.div>
  );
}

export function Services() {
  return (
    <section
      id="services"
      className="relative"
      style={{ padding: "120px clamp(20px, 4vw, 50px)", background: "var(--warm-white)" }}
    >
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <p
            className="mb-4"
            style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
              fontSize: "14px", letterSpacing: "3px",
              textTransform: "uppercase" as const,
              color: "var(--caramel)", fontWeight: 600,
            }}
          >
            What I Offer
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2
            className="max-w-[700px] mb-14"
            style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
              fontSize: "clamp(36px, 4vw, 52px)", fontWeight: 300,
              lineHeight: 1.15,
            }}
          >
            Consulting services built on{" "}
            <span style={{ fontWeight: 600, fontStyle: "italic" }}>real results</span> and
            <span style={{ color: "var(--terracotta)" }}> deep expertise.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.num} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
