// src/app/page.js
import Link from "next/link";

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "3rem",
        backgroundColor: "#020617",
        color: "#e5e7eb",
        fontFamily: "system-ui, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
        Brand‑Ready Kit Generator
      </h1>
      <p
        style={{
          maxWidth: "640px",
          marginBottom: "2rem",
          textAlign: "center",
          color: "#9ca3af",
        }}
      >
        Submit your creator profile once, and we&apos;ll prepare a professional
        brand‑ready kit for you. You&apos;ll receive everything by email:
        offer sheet, media kit summary, and outreach templates.
      </p>

      <Link
        href="/terminal"
        style={{
          display: "inline-block",
          padding: "0.8rem 1.8rem",
          borderRadius: "999px",
          background: "#6366f1",
          color: "#fff",
          textDecoration: "none",
          fontWeight: 600,
        }}
      >
        Go to Creator Terminal
      </Link>
    </main>
  );
}