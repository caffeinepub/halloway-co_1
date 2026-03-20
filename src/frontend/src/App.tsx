import { Toaster } from "@/components/ui/sonner";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

// ── WhatsApp links ────────────────────────────────────────────────────────────
const WA_BASE = "https://wa.me/917400490757";
const WA_CONCIERGE = `${WA_BASE}?text=Hi%20Halloway%20%26%20Co%2C%20I%27d%20like%20to%20book%20a%20Style%20Concierge%20session.`;
const WA_OLD_GUARD = `${WA_BASE}?text=Hi%20Halloway%20%26%20Co%2C%20I%27m%20interested%20in%20the%20Old%20Guard%20collection.`;
const WA_STREET = `${WA_BASE}?text=Hi%20Halloway%20%26%20Co%2C%20I%27m%20interested%20in%20the%20Street%20Heritage%20collection.`;
const WA_CROSSOVER = `${WA_BASE}?text=Hi%20Halloway%20%26%20Co%2C%20I%27m%20interested%20in%20The%20Crossover%20collection.`;
const WA_CONCIERGE_FIT = `${WA_BASE}?text=Hi%20Halloway%20%26%20Co%2C%20I%27d%20like%20to%20concierge%20my%20fit.`;
const WA_ELEVATE = `${WA_BASE}?text=Hi%20Halloway%20%26%20Co%2C%20I%27m%20ready%20to%20elevate%20my%20style.`;

// ── Scroll reveal (handles both .section-fade-in, .fade-in-left, .fade-in-right) ──
function useScrollReveal() {
  useEffect(() => {
    const selectors = [".section-fade-in", ".fade-in-left", ".fade-in-right"];
    const elements = document.querySelectorAll(selectors.join(","));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);
}

// ── Kicker label — consistent micro-type above headings ──────────────────────
function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-3 text-gold text-[10px] tracking-[0.45em] uppercase font-sans font-medium mb-5">
      <span className="inline-block w-8 h-px bg-gold opacity-60" />
      {children}
    </p>
  );
}

// ── Navigation ────────────────────────────────────────────────────────────────
function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = useCallback((id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-charcoal/95 backdrop-blur-md border-b border-gold/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Wordmark */}
          <div className="flex-shrink-0">
            <button
              type="button"
              className="font-serif text-gold font-bold tracking-[0.14em] cursor-pointer bg-transparent border-none p-0 text-[1.1rem] hover:opacity-80 transition-opacity duration-300"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              data-ocid="nav.link"
            >
              HALLOWAY &amp; CO.
            </button>
            <div className="text-gold/50 text-[8.5px] tracking-[0.28em] font-sans font-light mt-0.5">
              MUMBAI · EST. 2024
            </div>
          </div>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-9"
            aria-label="Main navigation"
          >
            {(["about", "collections", "concierge", "contact"] as const).map(
              (id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollTo(id)}
                  className="relative text-ivory/65 hover:text-gold text-[11px] tracking-[0.14em] uppercase font-sans font-medium transition-colors duration-300 pb-0.5 group"
                  data-ocid={`nav.${id}.link`}
                >
                  {id === "about"
                    ? "About"
                    : id === "collections"
                      ? "Collections"
                      : id === "concierge"
                        ? "Concierge"
                        : "Contact"}
                  {/* Underline reveal on hover */}
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                </button>
              ),
            )}
          </nav>

          {/* CTA — FIX 3: active:scale-[0.97], specific transition props */}
          <div className="hidden md:block">
            <a
              href={WA_CONCIERGE}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gold text-gold px-5 py-2.5 text-[11px] tracking-[0.18em] uppercase font-sans font-medium hover:bg-gold hover:text-charcoal active:scale-[0.97] transition-colors duration-300 inline-block"
              style={{
                transition:
                  "background-color 0.3s ease, color 0.3s ease, transform 0.15s ease",
              }}
              data-ocid="nav.book_concierge.button"
            >
              Book Concierge
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden text-ivory p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            data-ocid="nav.mobile.toggle"
          >
            <div
              className={`w-5 h-px bg-gold mb-1.5 transition-transform duration-300 origin-center ${
                mobileOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <div
              className={`w-5 h-px bg-gold mb-1.5 transition-opacity duration-200 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <div
              className={`w-5 h-px bg-gold transition-transform duration-300 origin-center ${
                mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div
          className="md:hidden bg-charcoal/98 border-t border-gold/20 px-6 py-7 flex flex-col gap-6"
          data-ocid="nav.mobile.panel"
        >
          {(["about", "collections", "concierge", "contact"] as const).map(
            (id) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollTo(id)}
                className="text-left text-ivory/70 hover:text-gold text-sm tracking-[0.12em] uppercase font-sans transition-colors duration-200"
                data-ocid={`nav.mobile.${id}.link`}
              >
                {id === "about"
                  ? "About"
                  : id === "collections"
                    ? "Collections"
                    : id === "concierge"
                      ? "Concierge"
                      : "Contact"}
              </button>
            ),
          )}
          <a
            href={WA_CONCIERGE}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gold text-gold px-5 py-3.5 text-xs tracking-[0.18em] uppercase font-sans text-center hover:bg-gold hover:text-charcoal transition-colors duration-300 mt-2"
            data-ocid="nav.mobile.book_concierge.button"
          >
            Book Concierge
          </a>
        </div>
      )}
    </header>
  );
}

// ── Hero Section ──────────────────────────────────────────────────────────────
function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Parallax background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/assets/generated/hero-main.dim_1920x1080.jpg')`,
          transform: `translateY(${scrollY * 0.35}px)`,
          willChange: "transform",
        }}
        role="img"
        aria-label="Sharply tailored gentleman against Mumbai skyline at dusk"
      />

      {/* Gradient overlay — richer vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, rgba(0,0,0,0.1) 0%, rgba(26,26,26,0.55) 50%, #1A1A1A 100%)",
        }}
      />
      {/* Bottom fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48"
        style={{
          background: "linear-gradient(to bottom, transparent, #1A1A1A)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-20">
        {/* FIX 1: Kicker with rule */}
        <p className="text-gold text-[10px] tracking-[0.5em] uppercase font-sans font-medium mb-8 animate-fade-up">
          Established 2024 · Mumbai
        </p>

        {/* FIX 1: H1 — larger, lighter weight variant of Playfair for elegance */}
        <h1
          className="font-serif text-gold leading-[1.05] tracking-[0.02em] mb-5 animate-fade-up animate-delay-200"
          style={{
            fontSize: "clamp(3.2rem, 10vw, 7rem)",
            fontWeight: 400 /* Playfair 400 = elegant hairline contrast */,
          }}
        >
          Inherit the Style
        </h1>

        {/* FIX 1: Gold accent line — wider, animated */}
        <div
          className="mx-auto mb-8 animate-fade-up animate-delay-200"
          style={{ width: "4rem", height: "1px", backgroundColor: "#D4AF37" }}
        />

        <p
          className="text-ivory/80 font-sans leading-[1.8] max-w-lg mx-auto mb-12 animate-fade-up animate-delay-400"
          style={{
            fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
            letterSpacing: "0.01em",
          }}
        >
          Timeless tailoring meets urban edge.
          <br className="hidden sm:block" />
          Old Guard refinement for the modern gentleman.
        </p>

        {/* FIX 3: CTAs — precise transitions, active press state */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 animate-fade-up animate-delay-600">
          <a
            href={WA_CONCIERGE}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold text-charcoal px-9 py-4 font-sans text-[11px] font-semibold tracking-[0.2em] uppercase hover:scale-105 active:scale-[0.97] hover:shadow-gold inline-block"
            style={{ transition: "transform 0.2s ease, box-shadow 0.2s ease" }}
            data-ocid="hero.book_concierge.primary_button"
          >
            Book Style Concierge
          </a>
          <button
            type="button"
            onClick={() =>
              document
                .getElementById("collections")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="border border-gold/70 text-gold/90 px-9 py-4 font-sans text-[11px] font-medium tracking-[0.2em] uppercase hover:border-gold hover:text-gold hover:bg-gold/8 active:scale-[0.97] inline-block"
            style={{
              transition:
                "border-color 0.25s ease, color 0.25s ease, background-color 0.25s ease, transform 0.15s ease",
            }}
            data-ocid="hero.explore_collections.secondary_button"
          >
            Explore Collections
          </button>
        </div>

        <p className="text-gold/55 text-[11px] italic font-serif tracking-wide animate-fade-up animate-delay-800">
          Limited concierge slots. Book now.
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5">
        <span className="text-ivory/30 text-[8px] tracking-[0.4em] uppercase font-sans">
          Scroll
        </span>
        <div className="scroll-bounce text-gold/50">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            aria-hidden="true"
          >
            <path
              d="M12 5v14M5 12l7 7 7-7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

// ── About Section — FIX 2: Editorial 2-col layout ────────────────────────────
function AboutSection() {
  return (
    <section
      id="about"
      className="bg-charcoal overflow-hidden"
      aria-labelledby="about-heading"
    >
      {/* ── Main editorial row ── */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 pt-24 lg:pt-32 pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">
          {/* Left — text column */}
          <div className="fade-in-left lg:pt-8">
            <Kicker>Our Story</Kicker>

            {/* FIX 1: Enlarged H2, Playfair 400 hairline contrast */}
            <h2
              id="about-heading"
              className="font-serif text-ivory leading-[1.1] tracking-[0.02em] mb-8"
              style={{
                fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
                fontWeight: 400,
              }}
            >
              Style as
              <br />
              <em className="not-italic text-gold">Inheritance.</em>
            </h2>

            <p className="text-ivory/65 font-sans text-[0.95rem] leading-[1.9] mb-8 max-w-md">
              Founded in Mumbai, Halloway &amp; Co bridges traditional
              refinement and modern urban style. Our Style Concierge crafts your
              perfect wardrobe—timeless, elevated, yours.
            </p>

            <p className="text-ivory/65 font-sans text-[0.95rem] leading-[1.9] mb-10 max-w-md">
              Style isn't just worn—it's inherited, refined, and passed forward.
            </p>

            {/* FIX 3: CTA link — arrow uses translateX, not gap shift */}
            <a
              href={WA_CONCIERGE}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-link inline-flex items-center gap-3 text-gold font-sans text-[11px] tracking-[0.2em] uppercase border-b border-gold/30 pb-1 hover:border-gold active:scale-[0.98]"
              style={{
                transition: "border-color 0.25s ease, transform 0.15s ease",
              }}
              data-ocid="about.start_journey.button"
            >
              Start Your Journey
              <span className="cta-arrow text-base leading-none">→</span>
            </a>
          </div>

          {/* Right — tall portrait image */}
          <div
            className="fade-in-right relative overflow-hidden group"
            style={{ transitionDelay: "0.15s" }}
          >
            <img
              src="/assets/generated/about-tailoring.dim_700x900.jpg"
              alt="Premium bespoke tailoring — Halloway & Co Old Guard collection"
              className="w-full object-cover"
              style={{ height: "clamp(420px, 60vh, 580px)" }}
              loading="lazy"
            />
            {/* Gold corner accent */}
            <div className="absolute top-4 right-4 w-12 h-12 border-t border-r border-gold/40 pointer-events-none" />
            {/* Caption reveal on hover */}
            <div className="about-img-caption">
              <p className="text-ivory/70 text-[10px] tracking-[0.25em] uppercase font-sans">
                The Tailored Arts
              </p>
            </div>
            {/* Bottom gold rule */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gold/60" />
          </div>
        </div>
      </div>

      {/* FIX 1: Pull-quote interlude — full-width typographic moment */}
      <div className="relative py-20 lg:py-28 overflow-hidden">
        {/* Ghost numeral background */}
        <span
          className="absolute -left-4 top-1/2 -translate-y-1/2 font-serif font-bold text-gold pointer-events-none select-none"
          style={{ fontSize: "18rem", opacity: 0.035, lineHeight: 1 }}
          aria-hidden="true"
        >
          H
        </span>
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center lg:items-end gap-10 lg:gap-16 section-fade-in">
            {/* Quote */}
            <div className="flex-1">
              <span className="pull-quote-mark" aria-hidden="true">
                &ldquo;
              </span>
              <p
                className="font-serif italic text-ivory/90 leading-[1.3] mt-4"
                style={{
                  fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
                  fontWeight: 400,
                }}
              >
                Refinement redefined.
              </p>
              <cite className="text-ivory/35 text-[10px] font-sans tracking-[0.2em] not-italic mt-5 block uppercase">
                Client, Mumbai Executive
              </cite>
            </div>
            {/* Second image — inset, offset */}
            <div className="relative overflow-hidden group flex-shrink-0 w-full lg:w-72">
              <img
                src="/assets/generated/about-streetwear.dim_700x900.jpg"
                alt="Elevated streetwear — Halloway & Co Street Heritage collection"
                className="w-full object-cover"
                style={{ height: "260px", objectPosition: "top" }}
                loading="lazy"
              />
              <div className="about-img-caption">
                <p className="text-ivory/70 text-[10px] tracking-[0.25em] uppercase font-sans">
                  Street Heritage
                </p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gold/60" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Collection Card ───────────────────────────────────────────────────────────
interface CollectionCardProps {
  image: string;
  alt: string;
  title: string;
  numeral: string;
  subtitle: string;
  overlayText: string;
  ctaText: string;
  ctaHref: string;
  ocidPrefix: string;
  delay?: number;
}

function CollectionCard({
  image,
  alt,
  title,
  numeral,
  subtitle,
  overlayText,
  ctaText,
  ctaHref,
  ocidPrefix,
  delay = 0,
}: CollectionCardProps) {
  return (
    <div
      className="collection-card relative overflow-hidden group cursor-pointer section-fade-in"
      style={{ transitionDelay: `${delay}ms` }}
      data-ocid={`${ocidPrefix}.card`}
    >
      <div className="relative overflow-hidden aspect-[4/5]">
        <img
          src={image}
          alt={alt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="card-hover-overlay" />
        <div className="card-overlay-content absolute bottom-0 left-0 right-0 p-6 z-10">
          <p className="text-ivory/85 font-sans text-sm leading-relaxed">
            {overlayText}
          </p>
        </div>
      </div>

      {/* FIX 1: Card caption with ghost numeral accent */}
      <div className="relative bg-[#1a1a1a] px-6 pt-5 pb-6 border-t border-gold/15 overflow-hidden">
        {/* Ghost numeral — decorative */}
        <span
          className="collection-numeral absolute -right-2 -top-4 leading-none pointer-events-none select-none"
          aria-hidden="true"
        >
          {numeral}
        </span>
        <p className="relative text-ivory/90 font-sans text-[10px] tracking-[0.28em] uppercase font-semibold mb-1.5">
          {title}
        </p>
        <p className="relative text-gold font-serif italic text-[0.95rem] mb-4 leading-snug">
          {subtitle}
        </p>
        {/* FIX 3: Arrow translateX micro-animation, not gap shift */}
        <a
          href={ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-link relative inline-flex items-center gap-2 text-gold font-sans text-[10px] tracking-[0.15em] uppercase hover:opacity-80 active:scale-[0.97]"
          style={{ transition: "opacity 0.2s ease, transform 0.15s ease" }}
          data-ocid={`${ocidPrefix}.button`}
        >
          {ctaText}
          <span className="cta-arrow text-sm leading-none">→</span>
        </a>
      </div>
    </div>
  );
}

// ── Collections Section ───────────────────────────────────────────────────────
function CollectionsSection() {
  return (
    <section
      id="collections"
      className="bg-section-alt py-24 lg:py-32"
      aria-labelledby="collections-heading"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 lg:mb-20 section-fade-in">
          <Kicker>The Collections</Kicker>
          {/* FIX 1: Larger H2 with Playfair hairline weight */}
          <h2
            id="collections-heading"
            className="font-serif text-ivory leading-[1.1] tracking-[0.02em]"
            style={{ fontSize: "clamp(2.4rem, 5.5vw, 4rem)", fontWeight: 400 }}
          >
            Three Pillars of Heritage.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          <CollectionCard
            image="/assets/generated/collection-old-guard.dim_800x1000.jpg"
            alt="Old Guard collection — heritage cashmere blazer by Halloway & Co"
            title="Old Guard"
            numeral="01"
            subtitle="Heritage Tailoring"
            overlayText="Timeless 'Old Money' aesthetics. Premium heritage fabrics for the discerning gentleman."
            ctaText="Shop Old Guard"
            ctaHref={WA_OLD_GUARD}
            ocidPrefix="collections.old_guard"
            delay={0}
          />
          <CollectionCard
            image="/assets/generated/collection-street-heritage.dim_800x1000.jpg"
            alt="Street Heritage collection — elevated urban essentials by Halloway & Co"
            title="Street Heritage"
            numeral="02"
            subtitle="Urban Essentials"
            overlayText="Elevated essentials. Premium cuts, street soul."
            ctaText="Shop Street Heritage"
            ctaHref={WA_STREET}
            ocidPrefix="collections.street_heritage"
            delay={120}
          />
          <CollectionCard
            image="/assets/generated/collection-crossover.dim_800x1000.jpg"
            alt="The Crossover collection — boardroom to block style by Halloway & Co"
            title="The Crossover"
            numeral="03"
            subtitle="Boardroom to Block"
            overlayText="Where refinement meets the streets. Collaborative edge."
            ctaText="Discover Crossover"
            ctaHref={WA_CROSSOVER}
            ocidPrefix="collections.crossover"
            delay={240}
          />
        </div>

        <div className="text-center section-fade-in">
          <a
            href={WA_CONCIERGE_FIT}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-gold text-gold px-10 py-4 font-sans text-[11px] tracking-[0.2em] uppercase hover:bg-gold hover:text-charcoal active:scale-[0.97]"
            style={{
              transition:
                "background-color 0.3s ease, color 0.3s ease, transform 0.15s ease",
            }}
            data-ocid="collections.concierge_fit.button"
          >
            Concierge Your Fit
          </a>
        </div>
      </div>
    </section>
  );
}

// ── Concierge Section ─────────────────────────────────────────────────────────
function ConciergeSection() {
  const { actor } = useActor();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      toast.error("Please fill in your name and email.");
      return;
    }
    setSubmitting(true);
    try {
      if (actor) {
        await actor.submitInquiry(
          name,
          email,
          whatsapp,
          "Style Concierge inquiry from website.",
        );
      }
      toast.success("Thank you! Our concierge will be in touch shortly.");
      setName("");
      setEmail("");
      setWhatsapp("");
    } catch {
      toast.error("Something went wrong. Please try WhatsApp directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="concierge"
      className="bg-charcoal py-24 lg:py-32"
      aria-labelledby="concierge-heading"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 lg:mb-20 section-fade-in">
          <Kicker>Complimentary Service</Kicker>
          {/* FIX 1: Larger H2 */}
          <h2
            id="concierge-heading"
            className="font-serif text-ivory leading-[1.1] tracking-[0.02em] mb-5"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", fontWeight: 400 }}
          >
            Your Personal Style Inheritance.
          </h2>
          <p className="text-ivory/50 font-sans text-sm max-w-md mx-auto leading-[1.8] tracking-wide">
            Limited concierge slots available. Tailored advice on building
            collections that last.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Left image */}
          <div className="relative fade-in-left overflow-hidden group">
            <img
              src="/assets/generated/concierge-service.dim_800x600.jpg"
              alt="Halloway & Co Style Concierge — premium fabric consultation service"
              className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              style={{ height: "440px" }}
              loading="lazy"
            />
            {/* Corner accents */}
            <div className="absolute top-4 left-4 w-10 h-10 border-t border-l border-gold/50 pointer-events-none" />
            <div className="absolute bottom-4 right-4 w-10 h-10 border-b border-r border-gold/50 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gold/50" />
          </div>

          {/* Right panel */}
          <div className="fade-in-right" style={{ transitionDelay: "0.18s" }}>
            {/* Feature rows — with number accent */}
            <div className="space-y-8 mb-10">
              {[
                {
                  num: "01",
                  title: "Bespoke Personalization",
                  desc: "Collections curated to your exact lifestyle and aesthetic.",
                },
                {
                  num: "02",
                  title: "Premium Heritage Fabrics",
                  desc: "Cashmere, wool, and artisan textiles sourced for longevity.",
                },
                {
                  num: "03",
                  title: "Urban Refinement",
                  desc: "From the boardroom to the block, dressed for every moment.",
                },
              ].map((f) => (
                <div key={f.title} className="flex gap-5 items-start">
                  {/* FIX 1: Numeral replaces unicode diamond — cleaner hierarchy */}
                  <span
                    className="font-serif text-gold/35 font-bold text-lg flex-shrink-0 mt-0.5 leading-none"
                    style={{ minWidth: "1.5rem" }}
                  >
                    {f.num}
                  </span>
                  <div>
                    <p className="text-ivory font-sans text-sm font-medium tracking-[0.06em] mb-1.5">
                      {f.title}
                    </p>
                    <p className="text-ivory/45 font-sans text-[0.85rem] leading-[1.8]">
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* FIX 3: Form — inputs with gold focus ring */}
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-3.5"
              data-ocid="concierge.modal"
            >
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#1e1e1e] border border-gold/20 text-ivory placeholder-ivory/25 px-4 py-3.5 font-sans text-sm input-gold-focus"
                style={{
                  transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                }}
                aria-label="Your Name"
                data-ocid="concierge.name.input"
                autoComplete="name"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#1e1e1e] border border-gold/20 text-ivory placeholder-ivory/25 px-4 py-3.5 font-sans text-sm input-gold-focus"
                style={{
                  transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                }}
                aria-label="Email Address"
                data-ocid="concierge.email.input"
                autoComplete="email"
              />
              <input
                type="tel"
                placeholder="WhatsApp Number (optional)"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="w-full bg-[#1e1e1e] border border-gold/20 text-ivory placeholder-ivory/25 px-4 py-3.5 font-sans text-sm input-gold-focus"
                style={{
                  transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                }}
                aria-label="WhatsApp Number"
                data-ocid="concierge.whatsapp.input"
                autoComplete="tel"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-gold text-charcoal py-4 font-sans text-[11px] font-semibold tracking-[0.2em] uppercase active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed mt-1"
                style={{
                  transition:
                    "box-shadow 0.25s ease, transform 0.15s ease, opacity 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  if (!submitting)
                    (e.currentTarget as HTMLButtonElement).style.boxShadow =
                      "0 0 20px rgba(212,175,55,0.35), 0 0 40px rgba(212,175,55,0.15)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow =
                    "none";
                }}
                data-ocid="concierge.submit.button"
              >
                {submitting ? "Sending…" : "Contact Concierge Now"}
              </button>
              {submitting && (
                <div
                  className="text-center text-ivory/40 text-xs tracking-wide"
                  data-ocid="concierge.loading_state"
                >
                  Processing your inquiry…
                </div>
              )}
            </form>

            <p className="mt-5 text-ivory/35 font-sans text-[11px] tracking-wide">
              Or reach us directly:{" "}
              <a
                href="tel:+917400490757"
                className="text-gold/80 hover:text-gold"
                style={{ transition: "color 0.2s ease" }}
              >
                +91 7400490757
              </a>
            </p>
          </div>
        </div>

        {/* Testimonial banner */}
        <div className="mt-24 bg-[#141414] border-t border-b border-gold/15 px-8 py-14 text-center section-fade-in">
          <span
            className="font-serif text-gold/20 leading-none block mb-2"
            style={{ fontSize: "6rem", lineHeight: 0.7 }}
            aria-hidden="true"
          >
            &ldquo;
          </span>
          <p
            className="font-serif italic text-ivory/85 leading-[1.4] max-w-2xl mx-auto mt-6"
            style={{ fontSize: "clamp(1.2rem, 3vw, 1.65rem)", fontWeight: 400 }}
          >
            The most refined wardrobe I've ever had.
            <br className="hidden sm:block" />
            Worth every moment.
          </p>
          <p className="text-ivory/30 text-[10px] tracking-[0.25em] uppercase font-sans mt-6">
            R.K. &nbsp;·&nbsp; Mumbai Executive
          </p>
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "halloway.co";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      id="contact"
      className="bg-deep-black pt-24 pb-10"
      aria-label="Footer"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Top: Logo + tagline */}
        <div className="mb-16 text-center">
          <div
            className="font-serif text-gold font-bold tracking-[0.18em] mb-3"
            style={{ fontSize: "clamp(1.3rem, 3vw, 1.6rem)" }}
          >
            HALLOWAY &amp; CO.
          </div>
          {/* FIX 1: Tagline with flanking rules */}
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-gold/25" />
            <p className="text-ivory/35 font-sans text-[10px] tracking-[0.28em] uppercase">
              Style as Inheritance.
            </p>
            <span className="h-px w-12 bg-gold/25" />
          </div>
        </div>

        {/* Three columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Contact */}
          <div>
            <p className="text-gold/70 text-[9px] tracking-[0.35em] uppercase font-sans mb-6 font-semibold">
              Contact
            </p>
            <div className="space-y-3.5">
              <a
                href="tel:+917400490757"
                className="flex items-center gap-2.5 text-ivory/50 hover:text-gold font-sans text-sm"
                style={{ transition: "color 0.2s ease" }}
                data-ocid="footer.phone.link"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path
                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.4h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.91-.86a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.47 16.92z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                +91 7400490757
              </a>
              <a
                href="mailto:kaveeshtank2@gmail.com"
                className="flex items-center gap-2.5 text-ivory/50 hover:text-gold font-sans text-sm"
                style={{ transition: "color 0.2s ease" }}
                data-ocid="footer.email.link"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                kaveeshtank2@gmail.com
              </a>
              <p className="flex items-center gap-2.5 text-ivory/50 font-sans text-sm">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Mumbai, India
              </p>
            </div>
          </div>

          {/* Collections */}
          <div>
            <p className="text-gold/70 text-[9px] tracking-[0.35em] uppercase font-sans mb-6 font-semibold">
              Collections
            </p>
            <div className="space-y-3.5">
              {[
                { label: "Old Guard", href: WA_OLD_GUARD },
                { label: "Street Heritage", href: WA_STREET },
                { label: "The Crossover", href: WA_CROSSOVER },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-ivory/50 hover:text-gold font-sans text-sm"
                  style={{ transition: "color 0.2s ease" }}
                  data-ocid={`footer.${item.label.toLowerCase().replace(/ /g, "_")}.link`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="text-gold/70 text-[9px] tracking-[0.35em] uppercase font-sans mb-6 font-semibold">
              Services
            </p>
            <div className="space-y-3.5">
              {[
                "Style Concierge",
                "Bespoke Tailoring",
                "Wardrobe Consultation",
              ].map((s) => (
                <a
                  key={s}
                  href={WA_CONCIERGE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-ivory/50 hover:text-gold font-sans text-sm"
                  style={{ transition: "color 0.2s ease" }}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Social */}
        <div className="flex justify-center gap-6 mb-12">
          <a
            href="https://instagram.com/hallowayco"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-ivory/30 hover:text-gold"
            style={{ transition: "color 0.2s ease" }}
            data-ocid="footer.instagram.link"
          >
            <span className="sr-only">Instagram</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line
                x1="17.5"
                y1="6.5"
                x2="17.51"
                y2="6.5"
                strokeLinecap="round"
              />
            </svg>
          </a>
          <a
            href="https://facebook.com/hallowayco"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-ivory/30 hover:text-gold"
            style={{ transition: "color 0.2s ease" }}
            data-ocid="footer.facebook.link"
          >
            <span className="sr-only">Facebook</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
        </div>

        {/* Divider */}
        <div className="h-px bg-gold/20 mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-5">
          <div>
            <p className="text-ivory/25 font-sans text-[11px]">
              © {year} Halloway &amp; Co. All rights reserved. Mumbai, India.
            </p>
            <p className="text-ivory/15 font-sans text-[9px] mt-1 tracking-[0.12em]">
              Established 2024 · Bridging Heritage and Urban Style
            </p>
          </div>
          <a
            href={WA_ELEVATE}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-link inline-flex items-center gap-2 text-gold/70 hover:text-gold font-sans text-[10px] tracking-[0.15em] uppercase"
            style={{ transition: "color 0.2s ease" }}
            data-ocid="footer.whatsapp_elevate.button"
          >
            Ready to Elevate? WhatsApp Us
            <span className="cta-arrow">→</span>
          </a>
        </div>

        {/* Caffeine attribution */}
        <div className="text-center mt-10">
          <p className="text-ivory/15 font-sans text-[11px]">
            © {year}. Built with ♥ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold/60"
              style={{ transition: "color 0.2s ease" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ── WhatsApp Float ────────────────────────────────────────────────────────────
function WhatsAppFloat() {
  return (
    <div
      className="fixed bottom-6 right-6 z-50 group"
      data-ocid="whatsapp.float.button"
    >
      <a
        href={WA_BASE}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="flex items-center justify-center w-14 h-14 rounded-full active:scale-95"
        style={{
          backgroundColor: "#25D366",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1.1)";
          (e.currentTarget as HTMLAnchorElement).style.boxShadow =
            "0 4px 20px rgba(37,211,102,0.4)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1)";
          (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
        }}
      >
        <span className="sr-only">Chat with us on WhatsApp</span>
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="white"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12.004 2C6.477 2 2.004 6.473 2.004 12c0 1.99.585 3.841 1.594 5.395L2 22l4.724-1.538A9.96 9.96 0 0 0 12.004 22c5.527 0 10-4.473 10-10S17.531 2 12.004 2zm0 18c-1.732 0-3.349-.502-4.708-1.364l-.337-.2-3.495 1.136 1.15-3.39-.22-.349C3.566 14.623 3 13.362 3 12c0-4.963 4.041-9 9.004-9C16.963 3 21 7.037 21 12s-4.037 8-8.996 8z" />
        </svg>
      </a>
      {/* Tooltip */}
      <div
        className="absolute bottom-full right-0 mb-2.5 opacity-0 group-hover:opacity-100 pointer-events-none"
        style={{ transition: "opacity 0.2s ease" }}
      >
        <div className="bg-[#111] border border-gold/25 text-ivory/80 text-[10px] px-3 py-1.5 whitespace-nowrap font-sans tracking-wide">
          Chat with us on WhatsApp
        </div>
      </div>
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-charcoal">
      <Toaster />
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <CollectionsSection />
        <ConciergeSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
