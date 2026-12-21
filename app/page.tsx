"use client";

import { useEffect, useState } from "react";
import RegistrationPlaceholder from "@/components/registration-placeholder";

type Screen = "intro" | "exiting" | "registration";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("intro");

  useEffect(() => {
    if (screen !== "exiting") return;

    const transitionTimer = window.setTimeout(() => {
      setScreen("registration");
    }, 420);

    return () => window.clearTimeout(transitionTimer);
  }, [screen]);

  return (
    <main className="void-entry">
      {screen === "registration" ? (
        <RegistrationPlaceholder />
      ) : (
        <div
          className={`void-entry__content${screen === "exiting" ? " is-exiting" : ""}`}
          aria-hidden={screen === "exiting"}
        >
          <h1 className="void-entry__title">ENTER TO POSPOLITE</h1>
          <button
            className="void-entry__button"
            type="button"
            onClick={() => setScreen("exiting")}
            disabled={screen === "exiting"}
          >
            REGISTER
          </button>
        </div>
      )}
    </main>
  );
}
