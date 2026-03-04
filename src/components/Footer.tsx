"use client";

export function Footer() {
  return (
    <footer
      className="flex flex-col sm:flex-row justify-between items-center gap-4"
      style={{
        padding: "40px clamp(20px, 4vw, 50px)",
        background: "var(--charcoal)",
      }}
    >
      <div className="flex items-center gap-2.5">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, var(--caramel), var(--terracotta))",
            fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
            fontSize: "16px", fontWeight: 700,
            color: "var(--warm-white)",
          }}
        >
          K
        </div>
        <span
          style={{
            fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
            fontSize: "16px", fontWeight: 500,
            color: "var(--cream)", letterSpacing: "1px",
          }}
        >
          KENIA CRUZ
        </span>
      </div>
      <p style={{ fontSize: "12px", color: "var(--muted-light)", letterSpacing: "0.5px" }}>
        © 2026 Kenia Cruz Consulting. All Rights Reserved.
      </p>
      <p style={{ fontSize: "11px", color: "var(--muted-light)", letterSpacing: "1px" }}>
        Designed by{" "}
        <span style={{ color: "var(--caramel)" }}>VENCER Digital</span>
      </p>
    </footer>
  );
}
