"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    window.location.replace("/pospolite/register/");
  }, []);

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#080808", color: "#f4f4f4", fontFamily: "monospace" }}>
      pospolite._ loading...
    </main>
  );
}