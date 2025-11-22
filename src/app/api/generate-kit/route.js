// src/app/api/generate-kit/route.js
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      email,
      mainPlatform = "",
      followers = "",
      niche = "",
      audienceDescription = "",
      desiredBrands = "",
    } = body;

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid email is required." },
        { status: 400 }
      );
    }

    // Log the request so you can manually process it with ChatGPT
    console.log("=== New Brand-Ready Kit Request ===");
    console.log("Email:", email);
    console.log("Main Platform:", mainPlatform);
    console.log("Followers:", followers);
    console.log("Niche:", niche);
    console.log("Audience Description:", audienceDescription);
    console.log("Desired Brands:", desiredBrands);
    console.log(
      "Use this info in ChatGPT to generate the kit, then email the user manually."
    );
    console.log("===================================");

    // Later: you can add DB storage or email sending here.

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("generate-kit error:", err);
    return NextResponse.json(
      { error: "Failed to submit request." },
      { status: 500 }
    );
  }
}