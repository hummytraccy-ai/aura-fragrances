import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Instagram, Menu, Minus, Plus, Search, ShoppingBag, Sparkles, X } from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import story from "@/assets/story.jpg.asset.json";
import f1 from "@/assets/f1.jpg.asset.json";
import f2 from "@/assets/f2.jpg.asset.json";
import f3 from "@/assets/f3.jpg.asset.json";
import f4 from "@/assets/f4.jpg.asset.json";
import f5 from "@/assets/f5.jpg.asset.json";
import f6 from "@/assets/f6.jpg.asset.json";
import f7 from "@/assets/f7.jpg.asset.json";
import f8 from "@/assets/f8.jpg.asset.json";
import f9 from "@/assets/f9.jpg.asset.json";
import f10 from "@/assets/f10.jpg.asset.json";
import f11 from "@/assets/f11.jpg.asset.json";
import f12 from "@/assets/f12.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AURA — Fragrances & Skincare" },
      { name: "description", content: "Discover your signature scent and everyday skincare essentials at AURA." },
      { property: "og:title", content: "AURA — Fragrances & Skincare" },
      { property: "og:description", content: "A considered edit of fragrances and skincare for every day." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Category = "Fragrances" | "Skincare";
type Product = { id: number; name: string; brand: string; category: Category; price?: number; image?: string; note?: string; badge?: string };
const products: Product[] = [
  { id: 1, name: "9PM Rebel", brand: "Afnan", category: "Fragrances", price: 45000, image: f1.url, badge: "Best seller" },
  { id: 2, name: "Khamrah 100ml", brand: "Lattafa", category: "Fragrances", price: 42000, image: f2.url },
  { id: 3, name: "Nebras", brand: "Lattafa", category: "Fragrances", price: 38000, image: f3.url },
  { id: 4, name: "Vintage Radio", brand: "Lattafa", category: "Fragrances", price: 40000, image: f4.url },
  { id: 5, name: "Bade'e Al Oud", brand: "Lattafa", category: "Fragrances", price: 35000, image: f5.url },
  { id: 6, name: "Cartier Déclaration", brand: "Cartier", category: "Fragrances", price: 185000, image: f6.url },
  { id: 7, name: "Qasida Sahm 200ml", brand: "Faan Perfumes", category: "Fragrances", price: 55000, image: f7.url },
  { id: 8, name: "Bond Elixir", brand: "Bond No. 9", category: "Fragrances", price: 320000, image: f8.url },
  { id: 9, name: "Ibiza Whisper", brand: "Ibiza", category: "Fragrances", price: 12000, image: f9.url },
  { id: 10, name: "Storm", brand: "Storm", category: "Fragrances", price: 15000, image: f10.url, note: "Ask us about available variants" },
  { id: 11, name: "His Confession", brand: "Lattafa", category: "Fragrances", price: 65000, image: f11.url },
  { id: 12, name: "Her Confession", brand: "Lattafa", category: "Fragrances", price: 65000, image: f12.url },
  { id: 13, name: "Oud Rush", brand: "Toke Makinwa Beauty", category: "Fragrances", badge: "New arrival" },
  { id: 14, name: "Faya", brand: "Toke Makinwa Beauty", category: "Fragrances" },
  { id: 15, name: "Mystique", brand: "Beguile", category: "Fragrances" },
  { id: 16, name: "Golden Kiss", brand: "Beguile", category: "Fragrances" },
  { id: 17, name: "Pomelle", brand: "Jan Deux", category: "Fragrances" },
  { id: 18, name: "Savannah Blossom", brand: "Rare Dahlia", category: "Fragrances" },
  { id: 19, name: "Number 24", brand: "Yerwa Secrets", category: "Fragrances" },
  { id: 20, name: "No. 28", brand: "Yerwa Secrets", category: "Fragrances" },
  { id: 21, name: "Oud Desire", brand: "The Street Scent", category: "Fragrances" },
  { id: 22, name: "Foaming Facial Cleanser", brand: "CeraVe", category: "Skincare", note: "Foaming cleanser" },
  { id: 23, name: "Ceramide Gel Cream", brand: "Face Facts", category: "Skincare" },
  { id: 24, name: "E45 Cream", brand: "E45", category: "Skincare" },
  { id: 25, name: "Body Lotion", brand: "Palmer's", category: "Skincare" },
  { id: 26, name: "Healthy Even Tone", brand: "Vaseline", category: "Skincare" },
  { id: 27, name: "Healthy Glow", brand: "Vaseline", category: "Skincare" },
  { id: 28, name: "Face Cream", brand: "Dermaliss", category: "Skincare" },
  { id: 29, name: "Glow Body Lotion", brand: "Milan Glow", category: "Skincare" },
  { id: 30, name: "Nivea Soft", brand: "Nivea", category: "Skincare" },
  { id: 31, name: "Perfect & Radiant", brand: "Nivea", category: "Skincare" },
  { id: 32, name: "Medix 5.5", brand: "Medix 5.5", category: "Skincare" },
  { id: 33, name: "Shea Sugar Body Scrub", brand: "Tree Hut", category: "Skincare" },
  { id: 34, name: "Facial Wash", brand: "Simple", category: "Skincare" },
  { id: 35, name: "UV Aqua Rich SPF 50+", brand: "Bioré", category: "Skincare" },
];
const naira = (n: number) => "₦" + n.toLocaleString("en-NG");
const whatsapp = "https://wa.me/2347045575001";
const tiktok = "https://www.tiktok.com/@.shopaura.ng";
const fragranceBrands = ["Afnan", "Lattafa", "Cartier", "Faan Perfumes", "Bond No. 9", "Toke Makinwa Beauty", "Beguile", "Jan Deux", "Rare Dahlia", "Yerwa Secrets", "The Street Scent"];
const skincareBrands = ["CeraVe", "Face Facts", "E45", "Palmer's", "Vaseline", "Dermaliss", "Milan Glow", "Nivea", "Medix 5.5", "Tree Hut", "Simple", "Bioré"];

function ProductArtwork({ product }: { product: Product }) {
  return (
    <div className={`product-placeholder ${product.category === "Skincare" ? "skin-placeholder" : "scent-placeholder"}`}>
      <span className="placeholder-brand">{product.brand}</span>
      <span className="placeholder-rule" />
      <span className="placeholder-name">{product.name}</span>
      <span className="placeholder-caption">AURA · {product.category.toUpperCase()}</span>
    </div>
  );
}
  if (product.image) return <img src={product.image} alt={product.name} loading="lazy" className="product-photo" />;
  return (
    <div className={`product-placeholder ${product.category === "Skincare" ? "skin-placeholder" : "scent-placeholder"}`}>
      <span className="placeholder-brand">{product.brand}</span>
      <span className="placeholder-rule" />
      <span className="placeholder-name">{product.name}</span>
      <span className="placeholder-caption">AURA · {product.category.toUpperCase()}</span>
    </div>
  );
}

function Index() {
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [category, setCategory] = useState<Category>("Fragrances");
  const [query, setQuery] = useState("");
  const [brandFilter, setBrandFilter] = useState("All brands");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const visibleProducts = useMemo(() => products.filter((p) => p.category === category &&
    (brandFilter === "All brands" || p.brand === brandFilter) &&
    `${p.name} ${p.brand}`.toLowerCase().includes(query.toLowerCase())), [category, brandFilter, query]);
  const cartItems = products.filter((p) => cart[p.id]);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = cartItems.reduce((sum, p) => sum + (p.price ?? 0) * (cart[p.id] ?? 0), 0);
  const brands = category === "Fragrances" ? fragranceBrands : skincareBrands;

  const add = (id: number) => setCart((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }));
  const changeQty = (id: number, amount: number) => setCart((current) => {
    const next = { ...current };
    const value = (next[id] ?? 0) + amount;
    if (value <= 0) delete next[id]; else next[id] = value;
    return next;
  });
  const openCollection = (next: Category) => {
    setCategory(next);
    setBrandFilter("All brands");
    setQuery("");
    setMobileMenu(false);
    window.setTimeout(() => document.getElementById("collection")?.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
  };
  const checkoutMessage = () => {
    const lines = cartItems.map((p) => `${cart[p.id]} × ${p.name} (${p.brand})${p.price ? ` — ${naira(p.price * (cart[p.id] ?? 0))}` : " — price confirmation requested"}`);
    const message = `Hello AURA! I'd like to place an order:\n\n${lines.join("\n")}\n\n${total ? `Subtotal: ${naira(total)}\n` : "Please confirm prices for items without listed prices.\n"}Please confirm availability and delivery details.`;
    window.open(`${whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="aura-site min-h-screen bg-background text-foreground">
      <div className="announcement">A LITTLE LUXURY, DELIVERED · ENJOY 5% OFF YOUR FIRST ORDER WITH WELCOME5</div>
      <header className="site-header">
        <div className="header-inner">
          <nav className="desktop-nav"><a href="#collection" onClick={() => openCollection("Fragrances")}>Shop</a><a href="#brands">Our brands</a><a href="#about">Our story</a></nav>
          <button className="mobile-menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">{mobileMenu ? <X /> : <Menu />}</button>
          <a href="#top" className="wordmark" aria-label="AURA home">AURA<span>FRAGRANCES & SKINCARE</span></a>
          <button className="bag-trigger" onClick={() => setCartOpen(true)}><ShoppingBag size={17} /><span>Bag</span><b>{count}</b></button>
        </div>
        {mobileMenu && <nav className="mobile-nav"><button onClick={() => openCollection("Fragrances")}>Fragrances</button><button onClick={() => openCollection("Skincare")}>Skincare</button><a href="#brands" onClick={() => setMobileMenu(false)}>Our brands</a><a href="#about" onClick={() => setMobileMenu(false)}>Our story</a></nav>}
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-image" role="img" aria-label="AURA fragrance editorial" style={{ background: "linear-gradient(120deg, #211813, #755b42, #c3a57a)" }} />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow light-eyebrow">THE AURA EDIT · 001</p>
            <h1>Find your<br /><em>everyday</em> allure.</h1>
            <p className="hero-copy">Considered fragrances. Thoughtful skincare. Little rituals that make a lasting impression.</p>
            <button className="light-button" onClick={() => openCollection("Fragrances")}>Explore the collection <ArrowUpRight size={15} /></button>
          </div>
          <div className="hero-side-note">SCENT · SKIN · SELF</div>
          <div className="hero-index">01 / 03</div>
        </section>

        <div className="ticker"><div>SCENT THAT STAYS <i>✳</i> SKIN THAT GLOWS <i>✳</i> BEAUTY IN EVERY DETAIL <i>✳</i> SCENT THAT STAYS <i>✳</i> SKIN THAT GLOWS <i>✳</i> BEAUTY IN EVERY DETAIL <i>✳</i></div></div>

        <section className="intro-section section-wrap">
          <p className="eyebrow">A MORE PERSONAL KIND OF LUXURY</p>
          <h2>Good taste is<br /><em>felt, not announced.</em></h2>
          <p>From memorable scents to everyday skin essentials, discover the pieces that make your routine feel like your own.</p>
        </section>

        <section className="category-section section-wrap" aria-label="Shop categories">
          <div className="section-heading"><div><p className="eyebrow">EXPLORE AURA</p><h2>Choose your ritual.</h2></div><span className="section-count">01 — 02</span></div>
          <div className="category-grid">
            <button className="category-card fragrance-card" onClick={() => openCollection("Fragrances")}>
              <div className="category-art fragrance-art"><div className="art-orbit" /><div className="art-bottle"><span>AURA</span><i>EAU DE PARFUM</i></div><div className="art-caption">THE SCENT EDIT</div></div>
              <div className="category-card-bottom"><div><span>01 / THE COLLECTION</span><h3>Fragrances</h3><p>Find the scent that feels like you.</p></div><span className="round-arrow"><ArrowUpRight /></span></div>
            </button>
            <button className="category-card skincare-card" onClick={() => openCollection("Skincare")}>
              <div className="category-art skincare-art"><div className="skin-sun" /><div className="skin-jar"><span>AURA</span><i>DAILY CARE</i></div><div className="skin-tube"><span>SKIN</span></div><div className="art-caption">THE SKIN EDIT</div></div>
              <div className="category-card-bottom"><div><span>02 / THE COLLECTION</span><h3>Skincare</h3><p>Everyday essentials, thoughtfully chosen.</p></div><span className="round-arrow"><ArrowUpRight /></span></div>
            </button>
          </div>
        </section>

        <section id="collection" className="collection-section">
          <div className="section-wrap">
            <div className="collection-topline"><p className="eyebrow">CURATED FOR YOUR EVERYDAY</p><span>35 PIECES · TWO EDITS</span></div>
            <div className="collection-title-row"><h2>Explore the <em>edit.</em></h2><p>Discover your next favourite, selected with care.</p></div>
            <div className="collection-tabs" role="tablist" aria-label="Product category">
              <button className={category === "Fragrances" ? "active" : ""} onClick={() => { setCategory("Fragrances"); setBrandFilter("All brands"); setQuery(""); }}>Fragrances <span>21</span></button>
              <button className={category === "Skincare" ? "active" : ""} onClick={() => { setCategory("Skincare"); setBrandFilter("All brands"); setQuery(""); }}>Skincare <span>14</span></button>
            </div>
            <div className="filter-row">
              <div className="search-field"><Search size={16} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${category.toLowerCase()}...`} aria-label="Search products" /></div>
              <label className="brand-select"><span className="sr-only">Filter by brand</span><select value={brandFilter} onChange={(e) => setBrandFilter(e.target.value)}><option>All brands</option>{brands.map((brand) => <option key={brand}>{brand}</option>)}</select><ChevronDown size={14} /></label>
            </div>
            <div className="product-grid">
              {visibleProducts.map((p, index) => (
                <article className="product-card" key={p.id}>
                  <div className="product-image-wrap"><ProductArtwork product={p} />{p.badge && <span className="product-badge">{p.badge}</span>}<button className="quick-add" onClick={() => add(p.id)} aria-label={`Add ${p.name} to bag`}><Plus size={18} /></button></div>
                  <div className="product-meta"><span>{p.brand}</span><span>{String(index + 1).padStart(2, "0")}</span></div>
                  <h3>{p.name}</h3>
                  <div className="product-bottom"><p>{p.price ? naira(p.price) : "Price on request"}</p><button onClick={() => add(p.id)}>Add to bag <ArrowUpRight size={13} /></button></div>
                  {p.note && <p className="product-note">{p.note}</p>}
                </article>
              ))}
              {visibleProducts.length === 0 && <div className="empty-results"><Sparkles /><h3>No matches just yet.</h3><p>Try another search or choose a different brand.</p><button onClick={() => { setQuery(""); setBrandFilter("All brands"); }}>Clear filters</button></div>}
            </div>
            <p className="catalogue-note">Some items are available on request. Message AURA to confirm current stock, variants and pricing.</p>
          </div>
        </section>

        <section id="about" className="story-section">
          <div role="img" aria-label="AURA story" style={{ width: "100%", height: "100%", minHeight: "280px", background: "linear-gradient(135deg, #e9dfd0, #a18a70, #514235)" }} />
          <div className="story-copy"><p className="eyebrow">A NOTE FROM AURA</p><h2>Beauty lives in<br /><em>the little things.</em></h2><p>AURA is a considered edit of fragrances and skincare for people who find beauty in the details. We believe the right scent can become part of your story, and a thoughtful routine can make an ordinary day feel special.</p><p>Discover something that feels unmistakably you.</p><a href="#collection" onClick={() => { setCategory("Fragrances"); setBrandFilter("All brands"); }} className="text-link">Explore AURA <ArrowRight size={15} /></a></div>
        </section>

        <section id="brands" className="brands-section section-wrap"><p className="eyebrow">A CONSIDERED LINE-UP</p><h2>Brands we <em>love.</em></h2><div className="brand-cloud">{[...fragranceBrands, ...skincareBrands].filter((v, i, a) => a.indexOf(v) === i).map((brand) => <span key={brand}>{brand}</span>)}</div></section>

        <section className="newsletter-section"><div><p className="eyebrow">LET GOOD THINGS FIND YOU</p><h2>A little note<br /><em>from AURA.</em></h2><p>New arrivals, considered edits and little treats. Straight to your inbox.</p></div><form onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }} className="newsletter-form"><label htmlFor="newsletter-email">YOUR EMAIL ADDRESS</label><div><input id="newsletter-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /><button type="submit">{subscribed ? <><Check size={15} /> You're on the list</> : <>Join the list <ArrowUpRight size={15} /></>}</button></div><small>By subscribing, you agree to receive occasional updates from AURA.</small></form></section>
      </main>

      <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><a href="#top" className="footer-wordmark">AURA</a><p>Fragrances & skincare<br />Beauty in every detail.</p></div><div><p className="footer-label">EXPLORE</p><a href="#collection" onClick={() => setCategory("Fragrances")}>Fragrances</a><a href="#collection" onClick={() => setCategory("Skincare")}>Skincare</a><a href="#brands">Our brands</a><a href="#about">Our story</a></div><div><p className="footer-label">SAY HELLO</p><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp orders <ArrowUpRight size={13} /></a><a href={tiktok} target="_blank" rel="noreferrer">TikTok @.shopaura.ng <ArrowUpRight size={13} /></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram <Instagram size={13} /></a></div></div><div className="footer-bottom"><span>© 2026 AURA FRAGRANCES & SKINCARE</span><span>MADE WITH AN EYE FOR DETAIL</span><a href="#top">BACK TO TOP ↑</a></div></footer>

      {cartOpen && <div className="cart-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) setCartOpen(false); }}><aside className="cart-drawer"><div className="cart-head"><div><p className="eyebrow">YOUR SELECTION</p><h2>Your bag <span>({count})</span></h2></div><button onClick={() => setCartOpen(false)} aria-label="Close bag"><X /></button></div><div className="cart-content">{cartItems.length === 0 ? <div className="cart-empty"><ShoppingBag size={30} /><h3>Your bag is waiting.</h3><p>Explore the AURA edit and add something you love.</p><button onClick={() => setCartOpen(false)}>Continue exploring</button></div> : cartItems.map((p) => <div className="cart-line" key={p.id}><div className="cart-thumb"><ProductArtwork product={p} /></div><div className="cart-line-info"><span>{p.brand}</span><h3>{p.name}</h3><p>{p.price ? naira(p.price) : "Price to be confirmed"}</p><div className="qty-control"><button onClick={() => changeQty(p.id, -1)} aria-label="Decrease quantity"><Minus size={12} /></button><span>{cart[p.id]}</span><button onClick={() => changeQty(p.id, 1)} aria-label="Increase quantity"><Plus size={12} /></button></div></div><button className="remove-line" onClick={() => changeQty(p.id, -(cart[p.id] ?? 0))}>Remove</button></div>)}</div><div className="cart-foot"><div className="subtotal"><span>Estimated subtotal</span><strong>{naira(total)}</strong></div><p>Items marked “price on request” will be confirmed by our team on WhatsApp.</p><button className="checkout-button" disabled={!count} onClick={checkoutMessage}>Continue to WhatsApp checkout <ArrowUpRight size={16} /></button><button className="continue-shopping" onClick={() => setCartOpen(false)}>Continue shopping</button></div></aside></div>}
      <a className="floating-whatsapp" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with AURA on WhatsApp">WA</a>
    </div>
  );
}
