"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

function PixelComputer() {
  return (
    <div aria-hidden="true" className="relative hidden h-36 w-44 shrink-0 md:block">
      <div className="absolute left-5 top-1 h-[86px] w-[116px] border-[5px] border-[#d8d8d8] bg-[#080808] shadow-[7px_7px_0_#555]">
        <div className="absolute inset-2 flex items-center justify-center border border-[#555] text-3xl font-bold tracking-widest text-white">^_^</div>
        <div className="absolute -right-[13px] top-2 h-16 w-2 border-y border-r border-[#888]" />
      </div>
      <div className="absolute left-0 top-[94px] h-3 w-[126px] bg-[#aaa]" />
      <div className="absolute left-10 top-[107px] h-3 w-[52px] bg-[#777]" />
      <div className="absolute left-[132px] top-[97px] h-4 w-10 border-2 border-[#aaa]" />
      <span className="absolute right-0 top-2 text-3xl">+</span>
      <span className="absolute left-0 top-12 text-xl text-[#777]">+</span>
      <span className="absolute right-5 bottom-0 text-xl text-[#777]">·</span>
    </div>
  );
}

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const username = String(data.get("username") ?? "").trim();
    const email = String(data.get("email") ?? "").trim().toLowerCase();
    const password = String(data.get("password") ?? "");
    const confirmation = String(data.get("confirmation") ?? "");

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }
    if (password !== confirmation) {
      setMessage("Passwords do not match. Check both fields.");
      return;
    }

    setBusy(true);
    setMessage("");
    try {
      const supabase = createClient();
      const { data: result, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { username },
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/account`,
        },
      });

      if (error) throw error;

      if (result.session) {
        window.location.assign("/account");
        return;
      }

      setMessage("Registration started. Check your email and confirm your address to activate your account.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Registration failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col px-5 sm:px-7">
      <header className="flex min-h-[76px] items-center justify-between border-b border-[#777]">
        <Link href="/register" aria-label="pospolite home" className="logo-mark text-[25px] font-extrabold tracking-[-1.8px] text-white sm:text-[30px]">
          <span className="sr-only">pospolite</span>
          <span aria-hidden="true" className="logo-word">{Array.from("pospolite").map((letter, index) => (
            <span key={index} className="logo-letter" style={{ animationDelay: `${index * 75}ms` }}>{letter}</span>
          ))}</span><span className="logo-suffix text-[#aaa]">._</span>
        </Link>
        <nav className="hidden items-center gap-8 text-[13px] md:flex">
          <Link className="nav-link" href="/register">[ home ]</Link>
          <a className="nav-link" href="#register">[ create account ]</a>
          <a className="nav-link" href="mailto:support@pospolite.store">[ contact ]</a>
        </nav>
        <div className="text-xs text-[#aaa] sm:text-sm"><span className="mr-2 inline-block h-2 w-2 bg-white" /> SYSTEM ONLINE</div>
      </header>

      <section id="register" className="flex flex-1 items-center justify-center py-10 sm:py-14">
        <div className="terminal-frame w-full max-w-[975px] px-6 pb-7 pt-8 sm:px-10 sm:pb-8 sm:pt-10 lg:px-12">
          <span className="corner-top-right" />
          <span className="corner-bottom-left" />

          <div className="mb-8 flex items-start justify-between gap-5">
            <div>
              <p className="mb-3 text-xs text-[#aaa] sm:text-sm">// account.registration</p>
              <h1 className="text-[clamp(2rem,5vw,3.2rem)] font-extrabold leading-[1.05] tracking-[-2px]">
                CREATE ACCOUNT<span className="text-[#aaa]">_</span>
              </h1>
              <p className="mt-3 max-w-xl text-xs leading-6 text-[#aaa] sm:text-sm">
                Join pospolite. Build your setup. Get access to your account.
              </p>
            </div>
            <PixelComputer />
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="username" className="mb-2 block text-sm">Username <span className="text-[#aaa]">*</span></label>
              <div className="relative">
                <UserRound className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#ddd]" />
                <input className="field" id="username" name="username" autoComplete="username" minLength={3} maxLength={24} pattern="[A-Za-z0-9_]+" placeholder="Choose a username..." required />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm">Email address <span className="text-[#aaa]">*</span></label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#ddd]" />
                <input className="field" id="email" name="email" type="email" autoComplete="email" placeholder="your@email.com" required />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm">Password <span className="text-[#aaa]">*</span></label>
              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#ddd]" />
                <input className="field pr-12" id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="new-password" minLength={8} placeholder="Create a password..." required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#aaa] hover:text-white">
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="confirmation" className="mb-2 block text-sm">Confirm password <span className="text-[#aaa]">*</span></label>
              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#ddd]" />
                <input className="field pr-12" id="confirmation" name="confirmation" type={showConfirmation ? "text" : "password"} autoComplete="new-password" placeholder="Confirm your password..." required />
                <button type="button" onClick={() => setShowConfirmation(!showConfirmation)} aria-label={showConfirmation ? "Hide confirmation" : "Show confirmation"} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#aaa] hover:text-white">
                  {showConfirmation ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={busy} className="register-button mt-2 flex items-center justify-center gap-3 px-4 text-sm font-bold tracking-wide">
              [ REGISTER ] <ArrowRight size={17} />
            </button>
            {message && <p role="status" className="border border-[#555] px-4 py-3 text-xs leading-5 text-[#ddd]">{message}</p>}
          </form>

          <div className="mt-6 flex items-center gap-4 text-center text-xs text-[#aaa] sm:text-sm">
            <span className="h-px flex-1 bg-[#555]" />
            <span>Already have an account?</span>
            <Link href="/login" className="whitespace-nowrap text-white underline underline-offset-4 hover:text-[#aaa]">Login →</Link>
            <span className="h-px flex-1 bg-[#555]" />
          </div>
          <p className="mt-5 text-center text-[10px] leading-5 text-[#777]">
            By creating an account, you agree to use pospolite responsibly.
          </p>
        </div>
      </section>

      <footer className="flex min-h-[58px] flex-wrap items-center justify-between gap-3 border-t border-[#777] py-4 text-[10px] text-[#aaa] sm:text-xs">
        <span>pospolite. © 2026 — all systems operational_</span>
        <div className="flex gap-4"><a className="hover:text-white" href="https://github.com/swittyy/pospolite">[ github ]</a><a className="hover:text-white" href="mailto:support@pospolite.store">[ support ]</a></div>
      </footer>
    </main>
  );
}