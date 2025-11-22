// src/app/thanks/page.js
import Link from "next/link";

export default function ThanksPage() {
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
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "2.2rem", marginBottom: "1rem" }}>
        Your Brand‑Ready Kit is on the way
      </h1>
      <p style={{ maxWidth: "640px", marginBottom: "1.5rem", color: "#9ca3af" }}>
        We&apos;ve received your creator details and started preparing your kit.
        You&apos;ll receive an email with your documents and link as soon as
        it&apos;s ready.
      </p>

      <Link
        href="/terminal"
        style={{
          display: "inline-block",
          padding: "0.7rem 1.5rem",
          borderRadius: "999px",
          background: "#6366f1",
          color: "#fff",
          textDecoration: "none",
          fontWeight: 600,
        }}
      >
        Back to Creator Terminal
      </Link>
    </main>
  );
}