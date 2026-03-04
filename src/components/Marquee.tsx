"use client";

const SKILLS = [
  "Revenue Planning",
  "Trade Spend Optimization",
  "Key Account Strategy",
  "P&L Management",
  "Retail Partnerships",
  "Brand Growth",
  "Forecasting & Analytics",
  "Promotional Strategy",
];

export function Marquee() {
  return (
    <div
      className="overflow-hidden"
      style={{
        background: "var(--espresso)",
        padding: "18px 0",
        borderTop: "1px solid var(--charcoal)",
        borderBottom: "1px solid var(--charcoal)",
      }}
    >
      <div className="marquee-track">
        {[0, 1, 2].map((r) => (
          <div key={r} className="flex items-center">
            {SKILLS.map((text, i) => (
              <span key={i} className="inline-flex items-center gap-8 mr-8">
                <span
                  style={{
                    fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
                    fontSize: "16px",
                    fontWeight: 400,
                    color: "var(--cream)",
                    letterSpacing: "2px",
                    textTransform: "uppercase" as const,
                  }}
                >
                  {text}
                </span>
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: "var(--caramel)" }}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
