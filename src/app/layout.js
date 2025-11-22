// src/app/layout.js
import "./globals.css";

export const metadata = {
  title: "Brand‑Ready Kit Generator",
  description: "Creators submit their info and receive a brand-ready kit by email.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}