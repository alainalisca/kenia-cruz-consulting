"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = ["About", "Services", "Experience", "Results", "Contact"];

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center transition-all duration-500"
        style={{
          padding: "20px clamp(20px, 4vw, 50px)",
          background: solid ? "rgba(253,250,246,0.92)" : "transparent",
          backdropFilter: solid ? "blur(20px)" : "none",
          WebkitBackdropFilter: solid ? "blur(20px)" : "none",
          borderBottom: solid
            ? "1px solid var(--sand)"
            : "1px solid transparent",
        }}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 no-underline">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, var(--caramel), var(--terracotta))",
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
              fontSize: "20px",
              fontWeight: 700,
              color: "var(--warm-white)",
            }}
          >
            K
          </div>
          <span
            style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
              fontSize: "22px",
              fontWeight: 600,
              letterSpacing: "1px",
              color: "var(--espresso)",
            }}
          >
            KENIA CRUZ
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-9">
          {NAV_ITEMS.map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.06 }}
              className="no-underline relative group"
              style={{
                fontSize: "13px",
                fontWeight: 500,
                letterSpacing: "1.5px",
                textTransform: "uppercase" as const,
                color: "var(--espresso)",
              }}
            >
              {item}
              <span
                className="absolute bottom-[-4px] left-0 w-0 h-[1.5px] group-hover:w-full transition-all duration-300"
                style={{ background: "var(--caramel)" }}
              />
            </motion.a>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 cursor-pointer bg-transparent border-none p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <motion.span
            animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 8 : 0 }}
            className="block w-6 h-0.5"
            style={{ background: "var(--espresso)" }}
          />
          <motion.span
            animate={{ opacity: mobileOpen ? 0 : 1 }}
            className="block w-6 h-0.5"
            style={{ background: "var(--espresso)" }}
          />
          <motion.span
            animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -8 : 0 }}
            className="block w-6 h-0.5"
            style={{ background: "var(--espresso)" }}
          />
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 md:hidden"
            style={{
              background: "rgba(253,250,246,0.97)",
              backdropFilter: "blur(20px)",
            }}
          >
            {NAV_ITEMS.map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setMobileOpen(false)}
                className="no-underline"
                style={{
                  fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
                  fontSize: "28px",
                  fontWeight: 500,
                  letterSpacing: "2px",
                  textTransform: "uppercase" as const,
                  color: "var(--espresso)",
                }}
              >
                {item}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
