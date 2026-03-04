"use client";

import { Reveal, TextRotator, Counter, FloatingOrb, MagneticButton } from "./animations";

export function Hero() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center relative overflow-hidden"
      style={{
        background: "linear-gradient(165deg, var(--warm-white) 0%, var(--cream) 40%, var(--sand) 100%)",
      }}
    >
      {/* Grain */}
      <div className="grain-overlay" />

      {/* Floating orbs */}
      <FloatingOrb size="400px" color="var(--caramel)" top="-10%" left="60%" delay={0} />
      <FloatingOrb size="300px" color="var(--sage)" top="60%" left="-5%" delay={2} />
      <FloatingOrb size="200px" color="var(--terracotta)" top="70%" left="70%" delay={4} />

      {/* Decorative lines */}
      <div
        className="absolute hidden lg:block"
        style={{
          top: "20%", right: "8%",
          width: "1px", height: "200px",
          background: "linear-gradient(to bottom, transparent, var(--warm-tan), transparent)",
          opacity: 0.4,
        }}
      />
      <div
        className="absolute hidden lg:block"
        style={{
          bottom: "15%", left: "12%",
          width: "120px", height: "1px",
          background: "linear-gradient(to right, transparent, var(--warm-tan), transparent)",
          opacity: 0.4,
        }}
      />

      {/* Main content */}
      <div className="max-w-[1200px] mx-auto relative z-10 w-full" style={{ padding: "140px clamp(20px, 4vw, 50px) 100px" }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Text */}
          <div>
            <Reveal delay={0.1}>
              <div
                className="inline-flex items-center gap-2.5 rounded-full mb-7"
                style={{
                  padding: "8px 20px",
                  border: "1px solid var(--warm-tan)",
                  fontSize: "12px",
                  letterSpacing: "2.5px",
                  textTransform: "uppercase" as const,
                  fontWeight: 500,
                  color: "var(--terracotta)",
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: "var(--caramel)" }}
                />
                Beauty & CPG Consultant
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <h1
                style={{
                  fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
                  fontSize: "clamp(42px, 5vw, 68px)",
                  fontWeight: 300,
                  lineHeight: 1.1,
                  marginBottom: "12px",
                  color: "var(--charcoal)",
                }}
              >
                Strategic
              </h1>
            </Reveal>

            <Reveal delay={0.35}>
              <h1
                style={{
                  fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
                  fontSize: "clamp(42px, 5vw, 68px)",
                  fontWeight: 300,
                  lineHeight: 1.1,
                  marginBottom: "12px",
                }}
              >
                <TextRotator words={["Growth.", "Partnerships.", "Revenue.", "Impact."]} />
              </h1>
            </Reveal>

            <Reveal delay={0.45}>
              <h1
                style={{
                  fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
                  fontSize: "clamp(42px, 5vw, 68px)",
                  fontWeight: 600,
                  lineHeight: 1.1,
                  marginBottom: "32px",
                  fontStyle: "italic",
                  color: "var(--espresso)",
                }}
              >
                Delivered.
              </h1>
            </Reveal>

            <Reveal delay={0.55}>
              <div
                style={{
                  width: "80px", height: "2px",
                  background: "linear-gradient(to right, var(--caramel), var(--terracotta))",
                  marginBottom: "28px",
                  animation: "heroLine 1s ease-out 0.8s both",
                }}
              />
            </Reveal>

            <Reveal delay={0.65}>
              <p
                className="max-w-[480px]"
                style={{
                  fontSize: "17px", lineHeight: 1.8,
                  color: "var(--muted-light)", fontWeight: 300,
                }}
              >
                With nearly a decade of experience managing multimillion-dollar retail portfolios
                for luxury and mass-market beauty brands, I help companies optimize revenue,
                build retail partnerships, and drive measurable growth.
              </p>
            </Reveal>

            <Reveal delay={0.8}>
              <div className="mt-10 flex flex-wrap gap-4">
                <MagneticButton href="#contact" dark>
                  Let&apos;s Talk
                </MagneticButton>
                <MagneticButton href="#services">View Services</MagneticButton>
              </div>
            </Reveal>
          </div>

          {/* Right Image Placeholder */}
          <Reveal delay={0.4} direction="left">
            <div className="relative">
              {/* Decorative offset frame */}
              <div
                className="absolute hidden lg:block rounded-xl"
                style={{
                  top: "-20px", right: "-20px",
                  width: "100%", height: "100%",
                  border: "2px solid var(--warm-tan)",
                  opacity: 0.5,
                }}
              />
              {/* Main image area */}
              <div
                className="w-full rounded-xl flex flex-col items-center justify-center relative overflow-hidden"
                style={{
                  aspectRatio: "3/4",
                  background: "linear-gradient(145deg, var(--sand), var(--warm-tan))",
                }}
              >
                {/* Abstract botanical svg */}
                <svg width="200" height="200" viewBox="0 0 200 200" style={{ opacity: 0.15 }}>
                  <circle cx="100" cy="100" r="80" fill="none" stroke="var(--terracotta)" strokeWidth="0.5" />
                  <circle cx="100" cy="100" r="60" fill="none" stroke="var(--terracotta)" strokeWidth="0.5" />
                  <circle cx="100" cy="100" r="40" fill="none" stroke="var(--terracotta)" strokeWidth="0.5" />
                  <line x1="100" y1="20" x2="100" y2="180" stroke="var(--terracotta)" strokeWidth="0.5" />
                  <line x1="20" y1="100" x2="180" y2="100" stroke="var(--terracotta)" strokeWidth="0.5" />
                  <path d="M 60 40 Q 100 80 140 40" fill="none" stroke="var(--caramel)" strokeWidth="1" />
                  <path d="M 60 160 Q 100 120 140 160" fill="none" stroke="var(--caramel)" strokeWidth="1" />
                </svg>
                <p
                  className="mt-5"
                  style={{
                    fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
                    fontSize: "16px",
                    color: "var(--terracotta)",
                    fontStyle: "italic",
                    letterSpacing: "1px",
                  }}
                >
                  Professional Headshot
                </p>
              </div>
              {/* Floating accent card */}
              <div
                className="absolute rounded-xl"
                style={{
                  bottom: "-24px", left: "-24px",
                  background: "var(--warm-white)",
                  padding: "20px 28px",
                  boxShadow: "0 20px 60px rgba(61,48,36,0.08)",
                  border: "1px solid var(--sand)",
                }}
              >
                <p
                  style={{
                    fontSize: "36px",
                    fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
                    fontWeight: 700,
                    color: "var(--terracotta)",
                  }}
                >
                  <Counter end={10} suffix="+" />
                </p>
                <p
                  style={{
                    fontSize: "12px", letterSpacing: "1.5px",
                    textTransform: "uppercase" as const,
                    color: "var(--muted)", fontWeight: 500,
                  }}
                >
                  Years in Beauty & CPG
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 float-anim">
        <span
          style={{
            fontSize: "11px", letterSpacing: "2px",
            textTransform: "uppercase" as const,
            color: "var(--warm-tan)",
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: "1px", height: "30px",
            background: "linear-gradient(to bottom, var(--warm-tan), transparent)",
          }}
        />
      </div>
    </section>
  );
}
