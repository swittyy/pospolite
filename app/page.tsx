import Link from "next/link";

export default function Home() {
  return (
    <main className="void-entry">
      <div className="void-entry__content">
        <h1 className="void-entry__title">ENTER THE POSPOLITE</h1>
        <Link className="void-entry__button" href="/register">
          REGISTER
        </Link>
      </div>
    </main>
  );
}
