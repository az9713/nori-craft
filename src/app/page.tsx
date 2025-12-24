"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useState, useRef } from "react";

// Minimal noodle wave - abstract, memorable
const NoodleWave = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 60" className={className} fill="none">
    <path
      d="M0 30 Q25 10 50 30 T100 30 T150 30 T200 30"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M0 40 Q25 20 50 40 T100 40 T150 40 T200 40"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.5"
    />
    <path
      d="M0 50 Q25 30 50 50 T100 50 T150 50 T200 50"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.25"
    />
  </svg>
);

// Intersection Observer hook for scroll animations
const useInView = (options = {}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
      }
    }, { threshold: 0.1, ...options });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isInView };
};

// Navigation - floating, glass-morphic
const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-700 ease-out ${
        scrolled
          ? "bg-background/60 backdrop-blur-2xl border border-border/50 shadow-2xl shadow-black/5"
          : "bg-transparent"
      } rounded-full px-2`}
    >
      <div className="flex items-center gap-1 h-14 px-4">
        <a href="#" className="flex items-center gap-2 pr-6 group">
          <div className="w-8 h-8 rounded-full bg-coral flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
            <span className="text-white font-display font-bold text-xs">N</span>
          </div>
        </a>

        <div className="hidden md:flex items-center">
          {["Menu", "Philosophy", "Visit"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="px-5 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 relative group"
            >
              {item}
              <span className="absolute bottom-1 left-5 right-5 h-px bg-coral scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
        </div>

        <Button
          className="ml-4 rounded-full px-6 h-9 text-sm font-medium bg-foreground text-background hover:bg-coral transition-all duration-300"
        >
          Reserve
        </Button>
      </div>
    </nav>
  );
};

// Hero - massive scale, dramatic reveal
const HeroSection = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Subtle grain texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Warm gradient orb */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-gradient-to-br from-coral/10 via-coral/5 to-transparent rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 pt-32">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          {/* Main content - spans 8 cols */}
          <div className="lg:col-span-8 space-y-12">
            {/* Tagline */}
            <div
              className={`transition-all duration-1000 ease-out ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="h-px w-12 bg-coral" />
                <p className="text-coral font-medium tracking-[0.3em] text-[11px] uppercase">
                  Organic Ramen Eatery
                </p>
              </div>
            </div>

            {/* Massive headline */}
            <h1
              className={`transition-all duration-1000 delay-150 ease-out ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
            >
              <span className="font-display text-[clamp(4rem,12vw,11rem)] font-bold leading-[0.85] tracking-[-0.03em] block">
                Pure
              </span>
              <span className="font-display text-[clamp(4rem,12vw,11rem)] font-bold leading-[0.85] tracking-[-0.03em] text-foreground/15 block">
                craft
              </span>
            </h1>

            {/* Description */}
            <div
              className={`max-w-lg transition-all duration-1000 delay-300 ease-out ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
            >
              <p className="text-muted-foreground text-xl leading-relaxed">
                Farm-to-bowl ramen crafted with precision.
                Every ingredient sourced within <span className="text-foreground font-medium">100 miles</span>.
              </p>
            </div>

            {/* CTAs */}
            <div
              className={`flex items-center gap-6 pt-4 transition-all duration-1000 delay-450 ease-out ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
            >
              <Button
                className="rounded-full h-14 px-10 text-base bg-foreground text-background hover:bg-coral hover:scale-105 transition-all duration-300 shadow-xl shadow-foreground/10"
              >
                View Menu
              </Button>
              <a
                href="#philosophy"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-base flex items-center gap-2 group"
              >
                Our Story
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right side - floating card */}
          <div
            className={`lg:col-span-4 transition-all duration-1000 delay-500 ease-out ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
            }`}
          >
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-20 -right-8 w-40 h-40 border border-coral/20 rounded-full" />
              <div className="absolute -bottom-10 -left-10 w-24 h-24 border border-border rounded-full" />

              {/* Stats card */}
              <div className="bg-card border border-border/50 rounded-2xl p-8 shadow-2xl shadow-black/5 backdrop-blur-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-coral/10 to-transparent rounded-bl-full" />

                <div className="space-y-8 relative">
                  <div>
                    <p className="font-display text-6xl font-bold">24</p>
                    <p className="text-muted-foreground text-sm mt-1">hour slow-cooked broth</p>
                  </div>

                  <div className="h-px bg-border" />

                  <div className="flex items-center gap-4">
                    <NoodleWave className="w-16 h-8 text-coral" />
                    <p className="text-sm text-muted-foreground">Handmade noodles daily</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className={`mt-24 lg:mt-32 transition-all duration-1000 delay-700 ease-out ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex items-center gap-4 text-muted-foreground">
            <div className="w-px h-16 bg-gradient-to-b from-border to-transparent" />
            <span className="text-xs tracking-[0.2em] uppercase rotate-90 origin-left translate-x-2">Scroll</span>
          </div>
        </div>
      </div>
    </section>
  );
};

// Menu Section - asymmetric grid, hover reveals
const MenuSection = () => {
  const { ref, isInView } = useInView();

  const dishes = [
    {
      name: "Shoyu Classic",
      description: "Clear soy broth, heritage pork belly, farm egg, bamboo, nori",
      price: "18",
      tag: "Signature",
      featured: true,
    },
    {
      name: "Miso Umami",
      description: "Fermented white miso, organic chicken, sweet corn, butter",
      price: "19",
      tag: "Popular",
    },
    {
      name: "Tonkotsu Pure",
      description: "24-hour pork bone broth, chashu, black garlic oil, pickled ginger",
      price: "21",
    },
    {
      name: "Vegetal",
      description: "Mushroom dashi, seasonal vegetables, silken tofu, chili threads",
      price: "17",
      tag: "Plant-based",
    },
  ];

  return (
    <section id="menu" className="py-32 md:py-48 relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-cream/50 to-background" />

      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        {/* Section header - asymmetric */}
        <div className="grid lg:grid-cols-12 gap-8 mb-20">
          <div className="lg:col-span-5">
            <div
              className={`transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-8 bg-coral" />
                <p className="text-coral font-medium tracking-[0.3em] text-[11px] uppercase">
                  The Menu
                </p>
              </div>
              <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                Four<br />bowls<span className="text-coral">.</span>
              </h2>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 flex items-end">
            <p
              className={`text-muted-foreground text-lg transition-all duration-700 delay-200 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              Each bowl tells a story. Perfected over years, served in minutes.
            </p>
          </div>
        </div>

        {/* Menu grid - staggered */}
        <div className="grid md:grid-cols-2 gap-4">
          {dishes.map((dish, i) => (
            <div
              key={dish.name}
              className={`group relative transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${300 + i * 100}ms` }}
            >
              <div
                className={`relative p-8 md:p-10 rounded-2xl border border-transparent transition-all duration-500 cursor-pointer
                  ${dish.featured
                    ? "bg-foreground text-background hover:scale-[1.02]"
                    : "bg-card hover:bg-cream hover:border-border/50 hover:shadow-xl hover:shadow-black/5"
                  }`}
              >
                {/* Tag */}
                {dish.tag && (
                  <span
                    className={`absolute top-6 right-6 text-[10px] tracking-[0.2em] uppercase
                      ${dish.featured ? "text-coral" : "text-coral"}`}
                  >
                    {dish.tag}
                  </span>
                )}

                <div className="space-y-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3
                      className={`font-display text-2xl md:text-3xl font-semibold transition-colors duration-300
                        ${dish.featured ? "" : "group-hover:text-coral"}`}
                    >
                      {dish.name}
                    </h3>
                    <span
                      className={`font-display text-3xl font-bold
                        ${dish.featured ? "text-background/30" : "text-foreground/20"}`}
                    >
                      ${dish.price}
                    </span>
                  </div>
                  <p className={`text-sm leading-relaxed ${dish.featured ? "text-background/70" : "text-muted-foreground"}`}>
                    {dish.description}
                  </p>
                </div>

                {/* Hover arrow */}
                <div
                  className={`absolute bottom-6 right-6 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0
                    ${dish.featured ? "bg-coral" : "bg-foreground"}`}
                >
                  <svg className="w-4 h-4 text-background" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Philosophy Section - editorial layout
const PhilosophySection = () => {
  const { ref, isInView } = useInView();

  const stats = [
    { value: "12", label: "Partner Farms", suffix: "" },
    { value: "100", label: "Mile Radius", suffix: "mi" },
    { value: "0", label: "Preservatives", suffix: "", highlight: true },
  ];

  return (
    <section id="philosophy" className="py-32 md:py-48 bg-foreground text-background relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] border border-background/5 rounded-full -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] border border-background/5 rounded-full translate-y-1/2" />

      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - large number */}
          <div
            className={`flex justify-center transition-all duration-1000 ${
              isInView ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <div className="relative">
              <span className="font-display text-[12rem] md:text-[16rem] font-bold text-background/5 leading-none">
                01
              </span>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-coral font-display text-2xl font-bold">Less</p>
                  <p className="text-background/50 text-sm mt-1">is more</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - content */}
          <div className="space-y-10">
            <div
              className={`transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-8 bg-coral" />
                <p className="text-coral font-medium tracking-[0.3em] text-[11px] uppercase">
                  Philosophy
                </p>
              </div>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Less, but<br />better<span className="text-coral">.</span>
              </h2>
            </div>

            <p
              className={`text-background/70 text-xl leading-relaxed transition-all duration-700 delay-150 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              We source exclusively from twelve local farms within a 100-mile radius.
              No shortcuts. No preservatives. Just pure, honest ramen crafted with intention.
            </p>

            {/* Stats */}
            <div
              className={`grid grid-cols-3 gap-8 pt-10 border-t border-background/10 transition-all duration-700 delay-300 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {stats.map((stat, i) => (
                <div key={stat.label}>
                  <p className={`font-display text-4xl md:text-5xl font-bold ${stat.highlight ? "text-coral" : ""}`}>
                    {stat.value}
                    <span className="text-background/30 text-2xl">{stat.suffix}</span>
                  </p>
                  <p className="text-background/50 text-xs tracking-wide mt-2 uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Location Section - split layout
const LocationSection = () => {
  const { ref, isInView } = useInView();

  return (
    <section id="visit" className="py-32 md:py-48 relative">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Left content */}
          <div className="lg:col-span-5 space-y-12">
            <div
              className={`transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-8 bg-coral" />
                <p className="text-coral font-medium tracking-[0.3em] text-[11px] uppercase">
                  Visit
                </p>
              </div>
              <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tight">
                Find us<span className="text-coral">.</span>
              </h2>
            </div>

            <div
              className={`space-y-8 transition-all duration-700 delay-150 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="group">
                <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase mb-3">
                  Address
                </p>
                <p className="text-xl group-hover:text-coral transition-colors duration-200 cursor-pointer">
                  127 Craft Street<br />
                  San Francisco, CA 94102
                </p>
              </div>

              <div>
                <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase mb-3">
                  Hours
                </p>
                <p className="text-xl">
                  Tuesday — Sunday<br />
                  <span className="text-muted-foreground">11:30am — 9:00pm</span>
                </p>
              </div>

              <div className="group">
                <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase mb-3">
                  Contact
                </p>
                <a href="mailto:hello@nori.kitchen" className="text-xl hover:text-coral transition-colors duration-200">
                  hello@nori.kitchen
                </a>
              </div>
            </div>

            <Button
              className={`rounded-full h-14 px-10 text-base bg-coral text-white hover:bg-coral-dark hover:scale-105 transition-all duration-300 shadow-xl shadow-coral/20 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "300ms" }}
            >
              Make Reservation
            </Button>
          </div>

          {/* Right - map placeholder with style */}
          <div
            className={`lg:col-span-7 transition-all duration-1000 delay-200 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="relative h-[500px] rounded-2xl overflow-hidden bg-secondary">
              {/* Styled map placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-secondary via-cream to-secondary" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-coral/10 flex items-center justify-center mx-auto mb-4">
                    <div className="w-4 h-4 rounded-full bg-coral animate-pulse" />
                  </div>
                  <p className="text-muted-foreground text-sm">Interactive map</p>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-6 right-6 flex items-center gap-2 bg-background/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
                <div className="w-2 h-2 rounded-full bg-coral animate-pulse" />
                <span className="text-xs font-medium">Open now</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer - refined minimal
const Footer = () => (
  <footer className="py-16 border-t border-border">
    <div className="max-w-7xl mx-auto px-6 lg:px-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-coral flex items-center justify-center">
            <span className="text-white font-display font-bold text-xs">N</span>
          </div>
          <span className="font-display font-semibold">nori</span>
        </div>

        <div className="flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors">Instagram</a>
          <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
          <a href="#" className="hover:text-foreground transition-colors">Newsletter</a>
        </div>

        <p className="text-xs text-muted-foreground">
          &copy; 2024 Nori. Crafted with care.
        </p>
      </div>
    </div>
  </footer>
);

// Main page
export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <HeroSection />
        <MenuSection />
        <PhilosophySection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
}
