"use client";

import { useState } from "react";
import { ArrowDownRight, ArrowRight, Plus, Menu, X, Cpu, CircuitBoard, MemoryStick, HardDrive } from "lucide-react";

const products = [
  { id: "01", category: "Graphics / GPU", name: "GeForce RTX 4080 SUPER", price: "€ 1,099.00", tag: "BEST SELLER", type: "gpu" },
  { id: "02", category: "Processors / CPU", name: "Ryzen 7 7800X3D", price: "€ 389.00", tag: "GAMING", type: "cpu" },
  { id: "03", category: "Memory / RAM", name: "Vengeance DDR5 32GB", price: "€ 119.00", tag: "LOW LATENCY", type: "ram" },
  { id: "04", category: "Storage / SSD", name: "990 PRO NVMe 2TB", price: "€ 169.00", tag: "HIGH SPEED", type: "ssd" },
];

function PixelPart({ type }: { type: string }) {
  const common = { fill: "none", stroke: "#d8d8d8", strokeWidth: 3, strokeLinejoin: "miter" as const, shapeRendering: "crispEdges" as const };
  if (type === "gpu") return <svg viewBox="0 0 240 150" aria-label="Pixel art graphics card"><g {...common}><path d="M25 35H194V115H25Z" fill="#171717"/><path d="M194 48H215V102H194" fill="#777"/><path d="M25 54H12V96H25" fill="#aaa"/><path d="M44 48H176V102H44Z" fill="#0b0b0b"/><circle cx="83" cy="75" r="22" fill="#222"/><circle cx="83" cy="75" r="14"/><path d="M83 53V97M61 75H105M68 60L98 90M98 60L68 90"/><circle cx="145" cy="75" r="22" fill="#222"/><circle cx="145" cy="75" r="14"/><path d="M145 53V97M123 75H167M130 60L160 90M160 60L130 90"/><path d="M42 35V23H178V35M55 115V127H167V115" stroke="#777"/><path d="M105 115V132H115V115" fill="#aaa"/><path d="M33 115V123H42V115M177 115V123H186V115" fill="#aaa"/></g></svg>;
  if (type === "cpu") return <svg viewBox="0 0 180 150" aria-label="Pixel art processor"><g {...common}><path d="M42 20H138V130H42Z" fill="#151515"/><path d="M55 34H125V116H55Z" fill="#252525"/><path d="M67 47H113V103H67Z" fill="#080808"/><path d="M77 57H103V93H77Z" fill="#aaa"/><path d="M90 10V20M70 10V20M110 10V20M90 130V140M70 130V140M110 130V140M32 40H42M32 60H42M32 90H42M32 110H42M138 40H148M138 60H148M138 90H148M138 110H148"/></g></svg>;
  if (type === "ram") return <svg viewBox="0 0 220 140" aria-label="Pixel art memory module"><g {...common}><path d="M20 35H200V92H20Z" fill="#181818"/><path d="M30 45H65V82H30ZM78 45H113V82H78ZM126 45H161V82H126ZM174 45H190V82H174Z" fill="#333"/><path d="M30 92V108H42V92M58 92V108H70V92M86 92V108H98V92M114 92V108H126V92M142 92V108H154V92M170 92V108H182V92" fill="#aaa"/><path d="M20 35V25H200V35" stroke="#777"/><path d="M39 54H56V73H39ZM87 54H104V73H87ZM135 54H152V73H135Z" fill="#777"/></g></svg>;
  return <svg viewBox="0 0 180 150" aria-label="Pixel art solid state drive"><g {...common}><path d="M45 15H135L151 31V119L135 135H45L29 119V31Z" fill="#171717"/><path d="M55 29H125V121H55Z" fill="#252525"/><path d="M68 43H112V91H68Z" fill="#080808"/><path d="M76 51H104V83H76Z" fill="#999"/><path d="M67 103H113M67 111H95" stroke="#777"/><circle cx="43" cy="31" r="3" fill="#aaa"/><circle cx="137" cy="119" r="3" fill="#aaa"/></g></svg>;
}

export default function Home() {
  const [cart, setCart] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="site-shell">
      <div className="topline">
        <span><i className="status-dot" /> SYSTEM ONLINE — EU WAREHOUSE</span>
        <span>EST. MMXXIV <span style={{ color: "#444" }}>/</span> BUILT FOR THE BUILD</span>
      </div>
      <nav className="nav">
        <a className="wordmark" href="#" aria-label="pospolite home">pospo<span>lite</span>.</a>
        <div className="nav-links">
          <a href="#shop">Shop all</a><a href="#categories">Components</a><a href="#manifesto">Our standard</a>
        </div>
        <div className="nav-actions">
          <a href="#shop">Search</a>
          <a className="cart-link" href="#shop">Bag [{String(cart).padStart(2, "0")}]</a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X size={19}/> : <Menu size={19}/>}</button>
        </div>
        {menuOpen && <div style={{ position: "absolute", top: 64, left: 0, right: 0, padding: 24, background: "#101010", borderBottom: "1px solid #333", display: "grid", gap: 18, font: "12px var(--font-mono)", textTransform: "uppercase" }}><a href="#shop" onClick={() => setMenuOpen(false)}>Shop all</a><a href="#categories" onClick={() => setMenuOpen(false)}>Components</a><a href="#manifesto" onClick={() => setMenuOpen(false)}>Our standard</a></div>}
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">01 / Components, considered</div>
          <h1>Build<br/>with <em>intent.</em></h1>
          <p className="hero-description">No noise. No unnecessary extras. Just carefully selected hardware for builds that mean business.</p>
          <a className="hero-cta" href="#shop">Explore components <ArrowDownRight size={16}/></a>
          <div className="hero-meta"><span>01 — CURATED HARDWARE</span><span>02 — NO COMPROMISE</span></div>
        </div>
        <div className="hero-art">
          <div className="pixel-frame">
            <span className="pixel-label top">FIG. 001 — GPU / 2025</span>
            <svg className="gpu-art" viewBox="0 0 300 190" role="img" aria-label="Monochrome pixel illustration of a graphics card">
              <g shapeRendering="crispEdges" stroke="#e1e1e1" strokeWidth="3" strokeLinejoin="miter" fill="none">
                <path d="M28 42H245V146H28Z" fill="#171717"/><path d="M245 57H272V131H245" fill="#777"/><path d="M28 61H13V126H28" fill="#aaa"/>
                <path d="M43 55H230V133H43Z" fill="#0a0a0a"/>
                <circle cx="100" cy="94" r="31" fill="#242424"/><circle cx="100" cy="94" r="20"/><path d="M100 63V125M69 94H131M78 72L122 116M122 72L78 116"/>
                <circle cx="180" cy="94" r="31" fill="#242424"/><circle cx="180" cy="94" r="20"/><path d="M180 63V125M149 94H211M158 72L202 116M202 72L158 116"/>
                <path d="M50 42V27H224V42M66 146V161H210V146" stroke="#777"/>
                <path d="M140 146V169H153V146M28 146V158H42V146M231 146V158H245V146" fill="#aaa"/>
                <path d="M13 78H3V111H13M272 75H286V113H272" fill="#aaa"/>
              </g>
              <g fill="#777"><rect x="57" y="35" width="7" height="7"/><rect x="218" y="35" width="7" height="7"/><rect x="57" y="146" width="7" height="7"/><rect x="218" y="146" width="7" height="7"/></g>
            </svg>
            <span className="pixel-label bottom">POSPOLITE / HARDWARE ARCHIVE</span>
          </div>
        </div>
      </section>

      <div className="ticker"><span><strong>01</strong> SELECTED HARDWARE</span><span>PRECISION OVER EXCESS</span><span><strong>02</strong> BUILT TO PERFORM</span><span>SCROLL TO EXPLORE ↓</span></div>

      <section className="section" id="shop">
        <div className="section-head">
          <div><div className="section-kicker">01 / The selection</div><h2>Featured hardware.</h2></div>
          <a className="view-all" href="#categories">View all components <ArrowRight size={13} style={{ verticalAlign: "middle", marginLeft: 8 }}/></a>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-visual"><span className="product-tag">{product.tag}</span><PixelPart type={product.type}/></div>
              <div className="product-info">
                <div className="product-category">{product.category}</div>
                <h3 className="product-name">{product.name}</h3>
                <div className="product-bottom"><span className="product-price">{product.price}</span><button className="add-button" onClick={() => setCart((count) => count + 1)} aria-label={`Add ${product.name} to bag`}><Plus size={14}/></button></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="categories" style={{ paddingTop: 10 }}>
        <div className="section-head">
          <div><div className="section-kicker">02 / Find your part</div><h2>Choose your core.</h2></div>
          <span className="section-kicker">04 CATEGORIES</span>
        </div>
        <div className="categories">
          {[{n:"01",name:"Graphics cards",icon:<CircuitBoard size={19}/>},{n:"02",name:"Processors",icon:<Cpu size={19}/>},{n:"03",name:"Memory",icon:<MemoryStick size={19}/>},{n:"04",name:"Storage",icon:<HardDrive size={19}/>}].map((item) => <a className="category" href="#shop" key={item.n}><span className="category-number">{item.n} / COMPONENT</span><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span className="category-name">{item.name}</span><span className="category-arrow">{item.icon}</span></div></a>)}
        </div>
      </section>

      <section className="manifesto" id="manifesto">
        <div><div className="section-kicker">03 / The pospolite standard</div></div>
        <p>Good hardware doesn't need to shout. <span>We believe in considered choices, honest specifications, and the quiet satisfaction of a build done right.</span></p>
      </section>

      <footer className="footer">
        <a className="footer-brand" href="#">pospolite.</a>
        <span>© 2025 POSPOLITE — ALL SYSTEMS NOMINAL</span>
        <span>DESIGNED FOR THE DETAIL-OBSESSED ↗</span>
      </footer>
    </main>
  );
}