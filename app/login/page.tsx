"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim().toLowerCase();
    const password = String(data.get("password") ?? "");

    setBusy(true);
    setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      window.location.assign("/account");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Login failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col px-5 sm:px-7">
      <header className="flex min-h-[76px] items-center justify-between border-b border-[#777]">
        <Link href="/register" className="logo-mark text-[25px] font-extrabold tracking-[-1.8px] text-white sm:text-[30px]">
          <span className="logo-word">pospolite</span><span className="logo-suffix text-[#aaa]">._</span>
        </Link>
        <span className="text-xs text-[#aaa] sm:text-sm"><span className="mr-2 inline-block h-2 w-2 bg-white" /> SYSTEM ONLINE</span>
      </header>

      <section className="flex flex-1 items-center justify-center py-10 sm:py-14">
        <div className="terminal-frame w-full max-w-[560px] px-6 pb-7 pt-8 sm:px-10 sm:py-10">
          <p className="mb-3 text-xs text-[#aaa] sm:text-sm">// account.login</p>
          <h1 className="text-[clamp(2rem,5vw,3rem)] font-extrabold leading-tight tracking-[-2px]">
            WELCOME BACK<span className="text-[#aaa]">_</span>
          </h1>
          <p className="mb-8 mt-3 text-xs leading-6 text-[#aaa] sm:text-sm">Sign in to your pospolite account.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm">Email address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#ddd]" />
                <input className="field" id="email" name="email" type="email" autoComplete="email" placeholder="your@email.com" required />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="mb-2 block text-sm">Password</label>
              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#ddd]" />
                <input className="field pr-12" id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Your password..." required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#aaa] hover:text-white">
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={busy} className="register-button mt-2 flex items-center justify-center gap-3 px-4 text-sm font-bold tracking-wide">
              {busy ? "[ SIGNING IN... ]" : "[ LOGIN ]"} <ArrowRight size={17} />
            </button>
            {message && <p role="status" className="border border-[#555] px-4 py-3 text-xs leading-5 text-[#ddd]">{message}</p>}
          </form>

          <p className="mt-7 text-center text-xs text-[#aaa] sm:text-sm">
            New here? <Link href="/register" className="text-white underline underline-offset-4 hover:text-[#aaa]">Create account →</Link>
          </p>
        </div>
      </section>
      <footer className="flex min-h-[58px] items-center justify-between border-t border-[#777] py-4 text-[10px] text-[#aaa] sm:text-xs">
        <span>pospolite. © 2026 — all systems operational_</span>
        <a className="hover:text-white" href="https://github.com/swittyy/pospolite">[ github ]</a>
      </footer>
    </main>
  );
}
