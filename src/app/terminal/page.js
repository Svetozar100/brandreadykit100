// src/app/terminal/page.js
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TerminalPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [mainPlatform, setMainPlatform] = useState("");
  const [followers, setFollowers] = useState("");
  const [niche, setNiche] = useState("");
  const [audienceDescription, setAudienceDescription] = useState("");
  const [desiredBrands, setDesiredBrands] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/generate-kit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          mainPlatform,
          followers,
          niche,
          audienceDescription,
          desiredBrands,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Something went wrong. Please try again.");
        setIsSubmitting(false);
        return;
      }

      router.push("/thanks");
    } catch (err) {
      console.error("Terminal submit error:", err);
      setError("Network error. Please try again.");
      setIsSubmitting(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "3rem 1.5rem",
        backgroundColor: "#020617",
        color: "#e5e7eb",
        fontFamily: "system-ui, sans-serif",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "720px",
          backgroundColor: "#0f172a",
          borderRadius: "1rem",
          padding: "2rem",
          boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
        }}
      >
        <h1 style={{ fontSize: "1.8rem", marginBottom: "0.5rem" }}>
          Creator Terminal
        </h1>
        <p style={{ fontSize: "0.95rem", marginBottom: "1.5rem", color: "#9ca3af" }}>
          Fill in your creator details. After you click <strong>Generate</strong>,
          we&apos;ll prepare your kit and email you the link and documents.
        </p>

        <form onSubmit={handleSubmit}>
          <label
            htmlFor="email"
            style={{ display: "block", fontSize: "0.85rem", marginBottom: "0.25rem" }}
          >
            Email (we will send your kit here)
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "0.6rem 0.75rem",
              borderRadius: "0.5rem",
              border: "1px solid #1f2937",
              backgroundColor: "#020617",
              color: "#e5e7eb",
              marginBottom: "0.9rem",
            }}
            placeholder="you@example.com"
          />

          <label
            htmlFor="platform"
            style={{ display: "block", fontSize: "0.85rem", marginBottom: "0.25rem" }}
          >
            Main Platform (TikTok, YouTube, Instagram, etc.)
          </label>
          <input
            id="platform"
            type="text"
            value={mainPlatform}
            onChange={(e) => setMainPlatform(e.target.value)}
            style={{
              width: "100%",
              padding: "0.6rem 0.75rem",
              borderRadius: "0.5rem",
              border: "1px solid #1f2937",
              backgroundColor: "#020617",
              color: "#e5e7eb",
              marginBottom: "0.9rem",
            }}
            placeholder="TikTok"
          />

          <label
            htmlFor="followers"
            style={{ display: "block", fontSize: "0.85rem", marginBottom: "0.25rem" }}
          >
            Followers (approximate)
          </label>
          <input
            id="followers"
            type="number"
            value={followers}
            onChange={(e) => setFollowers(e.target.value)}
            style={{
              width: "100%",
              padding: "0.6rem 0.75rem",
              borderRadius: "0.5rem",
              border: "1px solid #1f2937",
              backgroundColor: "#020617",
              color: "#e5e7eb",
              marginBottom: "0.9rem",
            }}
            placeholder="e.g. 5000"
          />

          <label
            htmlFor="niche"
            style={{ display: "block", fontSize: "0.85rem", marginBottom: "0.25rem" }}
          >
            Niche / Topics
          </label>
          <input
            id="niche"
            type="text"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            style={{
              width: "100%",
              padding: "0.6rem 0.75rem",
              borderRadius: "0.5rem",
              border: "1px solid #1f2937",
              backgroundColor: "#020617",
              color: "#e5e7eb",
              marginBottom: "0.9rem",
            }}
            placeholder="Fitness for busy people, gaming reviews, etc."
          />

          <label
            htmlFor="audience"
            style={{ display: "block", fontSize: "0.85rem", marginBottom: "0.25rem" }}
          >
            Audience Description
          </label>
          <textarea
            id="audience"
            value={audienceDescription}
            onChange={(e) => setAudienceDescription(e.target.value)}
            rows={3}
            style={{
              width: "100%",
              padding: "0.6rem 0.75rem",
              borderRadius: "0.5rem",
              border: "1px solid #1f2937",
              backgroundColor: "#020617",
              color: "#e5e7eb",
              marginBottom: "0.9rem",
              resize: "vertical",
            }}
            placeholder="E.g. mostly women 20–35 in the US and UK interested in..."
          />

          <label
            htmlFor="brands"
            style={{ display: "block", fontSize: "0.85rem", marginBottom: "0.25rem" }}
          >
            Desired Brands (comma separated or short description)
          </label>
          <textarea
            id="brands"
            value={desiredBrands}
            onChange={(e) => setDesiredBrands(e.target.value)}
            rows={2}
            style={{
              width: "100%",
              padding: "0.6rem 0.75rem",
              borderRadius: "0.5rem",
              border: "1px solid #1f2937",
              backgroundColor: "#020617",
              color: "#e5e7eb",
              marginBottom: "1.1rem",
              resize: "vertical",
            }}
            placeholder="E.g. Gymshark, Nike, healthy snack brands..."
          />

          {error && (
            <p
              style={{
                color: "#f97316",
                fontSize: "0.85rem",
                marginBottom: "0.75rem",
              }}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              width: "100%",
              padding: "0.8rem 1.2rem",
              borderRadius: "999px",
              border: "none",
              background: isSubmitting ? "#4b5563" : "#6366f1",
              color: "#fff",
              fontWeight: 600,
              cursor: isSubmitting ? "default" : "pointer",
            }}
          >
            {isSubmitting ? "Submitting…" : "Generate Brand‑Ready Kit"}
          </button>
        </form>
      </div>
    </main>
  );
}