"use client";

import Link from "next/link";

export default function HeaderPreviewPage() {
  return (
    <main className="min-h-screen bg-[#080808] px-5 sm:px-7">
      <div className="winter-lights fixed left-0 right-0 top-0 z-30" aria-hidden="true" />
      <header className="relative z-10 flex min-h-[76px] items-center justify-between border-b border-[#777]">
        <Link
          href="/header"
          aria-label="pospolite home"
          className="logo-mark text-[25px] font-extrabold tracking-[-1.8px] text-white sm:text-[30px]"
        >
          <span className="sr-only">pospolite</span>
          <span aria-hidden="true" className="logo-word">
            {Array.from("pospolite").map((letter, index) => (
              <span
                key={index}
                className="logo-letter"
                style={{ animationDelay: `${index * 75}ms` }}
              >
                {letter}
              </span>
            ))}
          </span>
          <span className="logo-suffix text-[#aaa]">._</span>
        </Link>

        <nav className="hidden items-center gap-8 text-[13px] md:flex">
          <Link className="nav-link" href="/header">[ home ]</Link>
          <a className="nav-link" href="#create-account">[ create account ]</a>
          <a className="nav-link" href="mailto:support@pospolite.store">[ contact ]</a>
        </nav>

        <div className="text-xs text-[#aaa] sm:text-sm">
          <span className="mr-2 inline-block h-2 w-2 bg-white" />
          SYSTEM ONLINE
        </div>
      </header>
    </main>
  );
}
