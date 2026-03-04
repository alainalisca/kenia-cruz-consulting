"use client";

import { Reveal, FloatingOrb, MagneticButton } from "./animations";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative text-center overflow-hidden"
      style={{
        padding: "120px clamp(20px, 4vw, 50px)",
        background: "linear-gradient(170deg, var(--cream), var(--sand) 40%, rgba(212,196,175,0.3) 100%)",
      }}
    >
      <FloatingOrb size="300px" color="var(--caramel)" top="20%" left="70%" delay={0.5} />
      <FloatingOrb size="200px" color="var(--sage)" top="60%" left="10%" delay={2.5} />

      <div className="max-w-[700px] mx-auto relative z-10">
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
            Get In Touch
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <h2
            className="mb-6"
            style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
              fontSize: "clamp(36px, 4.5vw, 56px)", fontWeight: 300,
              lineHeight: 1.15,
            }}
          >
            Ready to{" "}
            <span style={{ fontStyle: "italic", fontWeight: 600 }}>accelerate</span> your
            brand&apos;s{" "}
            <span style={{ color: "var(--terracotta)" }}>retail growth?</span>
          </h2>
        </Reveal>

        <Reveal delay={0.3}>
          <p
            className="max-w-[560px] mx-auto mb-11"
            style={{
              fontSize: "17px", lineHeight: 1.8,
              color: "var(--muted-light)", fontWeight: 300,
            }}
          >
            Let&apos;s discuss how my experience managing multimillion-dollar portfolios
            for brands like Eva NYC and Oscar de la Renta can help your business grow.
          </p>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="flex justify-center flex-wrap gap-4 mb-14">
            <MagneticButton dark>Schedule a Call</MagneticButton>
            <MagneticButton>Send an Email</MagneticButton>
          </div>
        </Reveal>

        <Reveal delay={0.5}>
          <div
            className="flex justify-center gap-10 flex-wrap pt-10"
            style={{ borderTop: "1px solid rgba(212,196,175,0.25)" }}
          >
            {[
              { label: "Email", value: "kenia@email.com" },
              { label: "LinkedIn", value: "/in/keniacruz" },
              { label: "Location", value: "New York City" },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <p
                  className="mb-1"
                  style={{
                    fontSize: "11px", letterSpacing: "2px",
                    textTransform: "uppercase" as const,
                    color: "var(--warm-tan)",
                  }}
                >
                  {item.label}
                </p>
                <p style={{ fontSize: "15px", color: "var(--espresso)", fontWeight: 500 }}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
