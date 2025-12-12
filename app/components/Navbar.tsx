"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 40px",
        background: "white",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <Link href="/" style={{ fontWeight: "800", fontSize: "22px" }}>
        SaaS Scraper
      </Link>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link href="/" style={{ fontSize: "16px" }}>
          Accueil
        </Link>

        <Link href="/scraper" style={{ fontSize: "16px" }}>
          Scraper
        </Link>

        <Link href="/results" style={{ fontSize: "16px" }}>
          Résultats
        </Link>
      </div>
    </nav>
  );
}
