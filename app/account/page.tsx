import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function AccountPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) redirect("/login");

  const claims = data.claims as {
    email?: string;
    user_metadata?: { username?: string };
  };
  const username = claims.user_metadata?.username || "user";
  const email = claims.email || "";

  async function signOut() {
    "use server";
    const client = await createClient();
    await client.auth.signOut();
    redirect("/login");
  }

  return (
    <main className="flex min-h-screen flex-col px-5 sm:px-7">
      <header className="flex min-h-[76px] items-center justify-between border-b border-[#777]">
        <Link href="/register" className="logo-mark text-[25px] font-extrabold tracking-[-1.8px] text-white sm:text-[30px]">
          <span className="logo-word">pospolite</span><span className="logo-suffix text-[#aaa]">._</span>
        </Link>
        <span className="text-xs text-[#aaa]">ACCOUNT / ONLINE</span>
      </header>
      <section className="flex flex-1 items-center justify-center py-10">
        <div className="terminal-frame w-full max-w-[650px] px-6 py-9 sm:px-10">
          <p className="mb-3 text-xs text-[#aaa]">// account.dashboard</p>
          <h1 className="text-3xl font-extrabold tracking-[-1px] sm:text-4xl">ACCOUNT READY<span className="text-[#aaa]">_</span></h1>
          <p className="mt-5 text-sm text-[#aaa]">Signed in as</p>
          <p className="mt-1 text-xl font-bold">{username}</p>
          <p className="mt-1 text-sm text-[#aaa]">{email}</p>
          <form action={signOut} className="mt-8">
            <button type="submit" className="register-button px-5 text-sm font-bold">[ SIGN OUT ]</button>
          </form>
        </div>
      </section>
      <footer className="flex min-h-[58px] items-center justify-between border-t border-[#777] py-4 text-[10px] text-[#aaa] sm:text-xs">
        <span>pospolite. © 2026 — all systems operational_</span>
        <a className="hover:text-white" href="https://github.com/swittyy/pospolite">[ github ]</a>
      </footer>
    </main>
  );
}
