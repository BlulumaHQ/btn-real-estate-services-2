import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, BarChart3, Award, FileCheck, PencilRuler, HardHat } from "lucide-react";
import { motion } from "framer-motion";
import { useMemo } from "react";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import AnimatedSection from "@/components/AnimatedSection";
import heroSlide01 from "@/assets/btn-hero-slide-01.webp";
import heroSlide02 from "@/assets/hero-slide-02.webp";
import project01Img from "@/assets/project-06.webp";
import project04SqImg from "@/assets/project-04.webp";
import project02Img from "@/assets/project-urban-mixed-use.webp";
import project03Img from "@/assets/project-04.webp";
import project04Img from "@/assets/project-waterfront-resort.webp";
import project05Img from "@/assets/project-boutique-hotel.webp";
import project06Img from "@/assets/project-transit-oriented.webp";
import project07Img from "@/assets/project-urban-hotel-retail.webp";

/* ─── Data ─── */

const painPoints = [
  "Fragmented advisors who don't talk to each other — feasibility consultants disconnected from entitlements, brand advisors unaware of construction realities.",
  "Generic development consultants without hospitality-specific depth — leading to designs that don't work in the market.",
  "Approvals risk mismanaged — rezoning, Development Permit, and Building Permit processes stalled by poor strategy.",
  "The proforma falls apart at the transition from advisory to delivery — because no one is protecting the numbers through execution.",
];

const services = [
  {
    icon: BarChart3,
    title: "Hotel Positioning & Proforma Strategy",
    desc: "Feasibility analysis, scenario modelling, and highest-and-best-use studies that anchor every decision to your proforma.",
  },
  {
    icon: Award,
    title: "Hotel Brand Strategy & Franchising",
    desc: "Brand selection as a capital decision. We negotiate franchise agreements, optimise key money and incentive terms, and position your asset for maximum flag value.",
  },
  {
    icon: FileCheck,
    title: "Entitlements & Approvals",
    desc: "Rezoning, development permits, and municipal navigation with local expertise and persistence. Our Vancouver-rooted team moves approvals forward.",
  },
  {
    icon: PencilRuler,
    title: "Design & Consultant Coordination",
    desc: "Architects, interior designers, and engineers coordinated through alliances with leading local firms — ensuring hospitality-specific planning and proforma protection.",
  },
  {
    icon: HardHat,
    title: "Delivery & Execution Support",
    desc: "From build-team assembly to GC coordination, we protect your proforma through construction and into operations.",
  },
];

const differentiators = [
  {
    title: "Proforma-First Decision Making",
    body: "Every recommendation is evaluated through financial impact — feasibility, risk, returns, and long-term exit value.",
  },
  {
    title: "Hospitality Expertise (Not Generic Development Advice)",
    body: "Hotels are operating businesses. BTN brings hospitality-specific insight — brand standards, efficiency, room mix, back-of-house planning, and performance drivers.",
  },
  {
    title: "Entitlements & Permitting Clarity in the Lower Mainland",
    body: "Approvals drive value and risk. BTN supports rezoning strategy, DP navigation, and BP readiness.",
  },
  {
    title: "Delivery Network That Reduces Execution Risk",
    body: "BTN's ecosystem spans local architects, consultants, and experienced build teams with recent Vancouver hospitality delivery experience.",
  },
];

const processSteps = [
  { num: "01", title: "Asset + Proforma Review", desc: "Baseline analysis and constraints" },
  { num: "02", title: "Scenario Modelling", desc: "Identify viable pathways to enhance value" },
  { num: "03", title: "Brand + Positioning Strategy", desc: "Align concept to market and performance" },
  { num: "04", title: "Entitlements Roadmap", desc: "Rezoning/DP/BP strategy and readiness" },
  { num: "05", title: "Execution Alignment", desc: "Assemble and coordinate the right project team" },
];

const brandLogos = [
  { name: "Hilton", class: "text-3xl font-black tracking-tighter" },
  { name: "Marriott", class: "text-2xl font-black tracking-tight" },
  { name: "Hyatt", class: "text-3xl font-black tracking-tight" },
  { name: "Choice Hotels", class: "text-xl font-black tracking-tight leading-tight text-center" },
];

const allProjects = [
  { img: project01Img, title: "Boutique Hotel Repositioning", location: "Vancouver, BC", tag: "300%+ Value Increase" },
  { img: project02Img, title: "Urban Mixed-Use Development", location: "Metro Vancouver", tag: "Entitlements Secured" },
  { img: project03Img, title: "Waterfront Resort Strategy", location: "British Columbia", tag: "Proforma Optimised" },
  { img: project04Img, title: "Waterfront Resort Strategy", location: "British Columbia", tag: "Development Strategy" },
  { img: project05Img, title: "Boutique Hotel Repositioning", location: "Metro Vancouver", tag: "Revenue Optimization" },
  { img: project06Img, title: "Transit-Oriented Mixed-Use Development", location: "Metro Vancouver", tag: "Transit-Oriented" },
  { img: project07Img, title: "Urban Hotel & Retail Podium Development", location: "Metro Vancouver", tag: "Hospitality & Retail" },
];

const trustSignals = [
  "We typically respond within one business day.",
  "Information shared is treated as confidential.",
  "100+ years of combined hospitality development experience.",
  "Primary focus — Metro Vancouver and the Lower Mainland.",
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ─── CTA Button Component ─── */
const CTAButton = ({ children, href, variant = "primary", className = "" }: {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "outline";
  className?: string;
}) => {
  const base = "inline-flex items-center justify-center gap-2 font-bold uppercase tracking-wide rounded-lg transition-all duration-200 active:scale-[0.97]";
  const variants = {
    primary: "px-10 py-5 bg-accent text-accent-foreground hover:shadow-[0_6px_24px_-4px_hsl(var(--accent)/0.5)] hover:translate-y-[-1px]",
    outline: "px-8 py-4 border-2 border-white/30 text-white hover:border-white/60 hover:bg-white/5",
  };
  
  if (href.startsWith("#")) {
    return (
      <a href={href} className={`${base} ${variants[variant]} ${className}`}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
};

/* ─── Hero (Hero工廠 H04 Split Screen) ─── */
// header is fixed (80px) and transparent over the hero, so the hero starts at the top of the page
// sizes = Hero工廠 device targets + the 80px transparent header the hero runs under
const HERO_H = "h-[max(520px,min(640px,calc(100svh-120px)))] md:h-[min(calc(70svh+80px),720px)] lg:h-[max(540px,min(calc(80svh+80px),830px,calc(100svh-64px)))]";
const NAVY = "#0A2147";

const SplitCopy = ({ eyebrow, title, body, main = false, primary, secondary }: {
  eyebrow: string;
  title: React.ReactNode;
  body: string;
  main?: boolean;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) => {
  const H = main ? "h1" : "h2";
  return (
    <div className="relative h-full">
      {/* solid brand panel on the left; photo stays visible on the right (full overlay on mobile) */}
      {!main && (
        <div
          aria-hidden
          className="absolute -inset-8 lg:right-auto lg:w-[calc(50%+2rem)] bg-[linear-gradient(180deg,rgba(10,33,71,.55)_0%,rgba(10,33,71,.88)_55%,rgba(10,33,71,.96)_100%)] lg:bg-none lg:bg-[#0A2147]"
        >
          <span className="absolute right-0 top-0 hidden h-full w-px bg-accent/60 lg:block" />
        </div>
      )}
      <div className="relative container mx-auto flex h-full items-end lg:items-center px-6 pt-24 pb-20 lg:pb-16">
        <div className="max-w-[560px] lg:w-[44%] lg:max-w-none">
          <p data-hero-in className="text-accent font-bold text-[11px] sm:text-xs uppercase tracking-[0.3em] mb-5">{eyebrow}</p>
          <H data-hero-title className={`${main ? "text-[clamp(34px,4.6vw,64px)]" : "text-[clamp(32px,4.2vw,58px)]"} font-black text-white leading-[1.04] tracking-tight mb-6 text-balance`}>
            {title}
          </H>
          <p data-hero-in className="text-base lg:text-lg text-white/75 leading-relaxed mb-8 max-w-[480px] [@media(max-width:639px)_and_(max-height:720px)]:hidden">{body}</p>
          <div data-hero-in className="flex flex-wrap gap-3">
            <CTAButton href={primary.href} className="!px-7 !py-4 text-sm">
              {primary.label} <ArrowRight size={18} />
            </CTAButton>
            {secondary && (
              <CTAButton href={secondary.href} variant="outline" className="!px-6 !py-[14px] text-sm max-sm:hidden">
                {secondary.label}
              </CTAButton>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const heroStats = [
  { n: "300%+", t: "Uplift over existing property value in select engagements" },
  { n: "100+", t: "Years of combined hospitality development experience" },
  { n: "4", t: "Global brand families — Hilton, Marriott, Hyatt, Choice" },
];

const HERO_SLIDES: HeroSlide[] = [
  {
    kind: "designed", canvas: "dots", reveal: "fade", textFx: "lines",
    content: (
      <div className="relative h-full">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[44%] lg:flex items-center pr-[max(1.5rem,calc((100vw-1400px)/2+1.5rem))]">
          <div className="w-full max-w-[460px] ml-auto rounded-2xl border border-white/15 bg-[#0A2147]/70 backdrop-blur-sm p-8">
            <p data-hero-in className="text-white/50 text-[11px] font-bold uppercase tracking-[0.3em] mb-6">The BTN Proforma Lens</p>
            {heroStats.map((s) => (
              <div key={s.n} data-hero-in className="flex items-baseline gap-5 border-t border-white/10 py-4 last:pb-0">
                <span className="w-[120px] shrink-0 text-4xl font-black text-accent tabular-nums">{s.n}</span>
                <span className="text-sm text-white/70 leading-snug">{s.t}</span>
              </div>
            ))}
          </div>
        </div>
        <SplitCopy
          main
          eyebrow="Strategy • Entitlements • Brand • Execution"
          title="Proforma-Driven Hotel Development Advisory for the Lower Mainland."
          body="BTN partners with landowners and real estate owners to unlock hospitality-led value through hotel positioning, brand strategy, rezoning, DP and BP pathways, and disciplined execution planning."
          primary={{ label: "Evaluate Your Site", href: "#evaluate" }}
          secondary={{ label: "See Results", href: "#results" }}
        />
      </div>
    ),
  },
  {
    kind: "photo", src: heroSlide01, alt: "BTN hospitality development rendering in Vancouver", reveal: "shutters", textFx: "chars",
    content: (
      <SplitCopy
        eyebrow="01 — Highest & Best Use"
        title="Your land. Modelled as a hotel."
        body="Feasibility, scenario modelling and highest-and-best-use studies that show what your site is worth with a hospitality program on it."
        primary={{ label: "Start With A Proforma Review", href: "#evaluate" }}
        secondary={{ label: "What We Do", href: "/what-we-do" }}
      />
    ),
  },
  {
    kind: "photo", src: heroSlide02, alt: "Urban hotel and retail podium development on a Vancouver street corner", reveal: "circle", textFx: "blur",
    content: (
      <SplitCopy
        eyebrow="02 — Proven Results"
        title="300%+ over existing property value."
        body="Achieved in select engagements through positioning, entitlement optimisation and brand alignment. Outcomes vary by asset and market."
        primary={{ label: "See Results", href: "#results" }}
        secondary={{ label: "View Projects", href: "/projects" }}
      />
    ),
  },
  {
    kind: "photo", src: project01Img, alt: "Select-service hotel development at dusk in Metro Vancouver", reveal: "diagonal", textFx: "words",
    content: (
      <SplitCopy
        eyebrow="03 — For Landowners & Owners"
        title="Brand, rezoning and permits. One team."
        body="Brand selection, franchise terms, rezoning, DP and BP readiness, coordinated with local architects and build teams."
        primary={{ label: "Our Process", href: "/our-process" }}
        secondary={{ label: "Our Ecosystem", href: "/ecosystem" }}
      />
    ),
  },
  {
    kind: "photo", src: project04SqImg, alt: "High-rise hotel tower development at twilight", reveal: "zoom", textFx: "blur",
    content: (
      <SplitCopy
        eyebrow="04 — Before You Commit Capital"
        title="Protect the proforma before the first drawing."
        body="Most value is won or lost before design starts. Book a confidential site review — we reply within one business day."
        primary={{ label: "Evaluate Your Site", href: "/contact" }}
        secondary={{ label: "Contact BTN", href: "/contact" }}
      />
    ),
  },
];

const HeroSlider = () => (
  <HeroStage
    slides={HERO_SLIDES}
    className={`bg-[#0A2147] ${HERO_H}`}
    overlay="linear-gradient(180deg, rgba(10,33,71,.55) 0%, rgba(10,33,71,.05) 28%, rgba(10,33,71,.12) 100%)"
    designedBg={`radial-gradient(120% 100% at 85% 30%, #173C73 0%, ${NAVY} 55%, #051936 100%)`}
    canvasColor="#B08B68"
    accent="#B08B68"
    intervalMs={7500}
  />
);

const Index = () => {
  const featuredProjects = useMemo(() => shuffle(allProjects).slice(0, 4), []);

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════════
          1. HOOK — Full-Screen Hero
      ═══════════════════════════════════════════════════════════════ */}
      <HeroSlider />

      {/* ═══════════════════════════════════════════════════════════════
          2. PROBLEM — The Gap That Costs Owners Money
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-6">
          <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-accent font-bold text-xs uppercase tracking-[0.25em] mb-5">The Problem</p>
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-black text-foreground leading-tight mb-6">
              Most Hospitality Projects in Metro Vancouver Are Undervalued Before They Even Start.
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              The hospitality development market has a structural problem. Landowners with viable sites often lack access to specialised advisory that integrates financial analysis, entitlements strategy, brand positioning, and execution discipline into a coherent project pathway.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          3. AGITATION — Emphasize the Pain
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-24 lg:py-28 bg-[hsl(216_80%_12%)]">
        <div className="container mx-auto px-6">
          <AnimatedSection className="max-w-3xl mx-auto">
            <p className="text-accent font-bold text-xs uppercase tracking-[0.25em] mb-5">Sound Familiar?</p>
            <h2 className="text-2xl lg:text-3xl font-black text-white leading-tight mb-10">
              If You're Dealing With Any of These, You're Leaving Value on the Table.
            </h2>
            <div className="space-y-6">
              {painPoints.map((point, i) => (
                <AnimatedSection key={i} delay={i * 0.08}>
                  <div className="flex items-start gap-5 bg-white/[0.04] border border-white/[0.08] rounded-xl p-6">
                    <span className="text-2xl font-black text-accent/60 shrink-0 w-8 text-right">{String(i + 1).padStart(2, '0')}</span>
                    <p className="text-white/80 leading-relaxed">{point}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.3} className="text-center mt-14">
            <CTAButton href="#evaluate">
              Get a Proforma-First Assessment <ArrowRight size={18} />
            </CTAButton>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          4. SOLUTION — What BTN Does
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-6">
          <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-accent font-bold text-xs uppercase tracking-[0.25em] mb-5">The Solution</p>
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-black text-foreground leading-tight mb-6">
              We Convert Underutilised Property Into Hospitality Value.
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              BTN is a hospitality-focused real estate consultancy. We help owners identify the highest-value hotel outcome for a site, validate it through the proforma, structure a credible approvals pathway, and align the right brand and delivery team to execute.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {services.map((s, i) => (
              <AnimatedSection key={s.title} delay={i * 0.06}>
                <div className="bg-surface rounded-xl p-7 border border-border h-full hover:shadow-lg hover:border-accent/20 transition-all duration-300 group">
                  <div className="w-11 h-11 rounded-lg gradient-navy flex items-center justify-center mb-5 group-hover:shadow-md transition-shadow">
                    <s.icon className="text-white" size={20} />
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-3 leading-snug">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Pathway flow */}
          <AnimatedSection delay={0.3} className="mt-14">
            <div className="flex flex-wrap justify-center gap-2 items-center">
              {["Positioning", "Brand Strategy", "Rezoning", "Development Permit", "Building Permit", "Build-Team Execution"].map((step, i, arr) => (
                <span key={step} className="inline-flex items-center gap-2 text-sm">
                  <span className="font-semibold text-foreground">{step}</span>
                  {i < arr.length - 1 && <ArrowRight size={12} className="text-accent" />}
                </span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          5. BENEFITS — Why BTN (Differentiators)
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-24 lg:py-32 bg-surface">
        <div className="container mx-auto px-6">
          <AnimatedSection className="max-w-2xl mx-auto text-center mb-16">
            <p className="text-accent font-bold text-xs uppercase tracking-[0.25em] mb-5">Why BTN</p>
            <h2 className="text-3xl lg:text-4xl font-black text-foreground leading-tight">
              What Makes BTN Different From Every Other Advisor.
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {differentiators.map((d, i) => (
              <AnimatedSection key={d.title} delay={i * 0.08}>
                <div className="bg-white rounded-xl p-8 border border-border h-full hover:shadow-md transition-shadow">
                  <div className="w-8 h-0.5 bg-accent mb-5" />
                  <h3 className="text-lg font-bold text-foreground mb-3 leading-snug">{d.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{d.body}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection delay={0.3} className="text-center mt-14">
            <CTAButton href="#evaluate">
              See What BTN Can Do For Your Site <ArrowRight size={18} />
            </CTAButton>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          6. TRUST — Results + Brand Partners
      ═══════════════════════════════════════════════════════════════ */}
      <section id="results" className="gradient-navy py-24 lg:py-28">
        <div className="container mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <p className="text-accent font-bold text-xs uppercase tracking-[0.25em] mb-5">Proven Results</p>
            <h2 className="text-3xl lg:text-4xl font-black text-white mb-6">Outcomes Owners Care About.</h2>
            <p className="text-white/65 text-lg max-w-2xl mx-auto leading-relaxed">
              Owners engage BTN for value creation, not generic reports. Through disciplined positioning, entitlement optimisation, brand alignment, and execution planning, BTN clients have historically unlocked significant uplift over existing use.
            </p>
          </AnimatedSection>

          {/* Hero stat */}
          <AnimatedSection delay={0.1}>
            <div className="max-w-lg mx-auto rounded-2xl bg-white/[0.06] border border-white/[0.12] p-12 text-center">
              <div className="text-7xl lg:text-8xl font-black text-accent mb-3">300%+</div>
              <div className="text-white font-bold text-lg mb-4">Increase Over Existing Property Value</div>
              <p className="text-white/50 text-xs leading-relaxed">
                Clients have achieved 300%+ increases over existing property value in select engagements, depending on site conditions, market timing, scope, and approvals feasibility.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <p className="text-center text-white/35 text-xs mt-6">
              Outcomes vary by asset and market. Past results are illustrative, not guarantees.
            </p>
          </AnimatedSection>

          {/* Brand logos */}
          <AnimatedSection delay={0.2} className="mt-20">
            <p className="text-center text-white/50 text-xs font-bold uppercase tracking-[0.25em] mb-8">
              BTN Works With Major Global Hotel Brands
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 max-w-2xl mx-auto">
              {brandLogos.map((brand) => (
                <div
                  key={brand.name}
                  className="flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] p-6 aspect-[3/2]"
                >
                  <span
                    className={`${brand.class} text-white/25 select-none`}
                    style={{ fontFamily: "serif" }}
                  >
                    {brand.name}
                  </span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          7. OFFER — Clear Process (What You Get)
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <p className="text-accent font-bold text-xs uppercase tracking-[0.25em] mb-5">Your Pathway</p>
            <h2 className="text-3xl lg:text-4xl font-black text-foreground">
              A Disciplined Process From Assessment to Execution.
            </h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-14">
            {processSteps.map((s, i) => (
              <AnimatedSection key={s.num} delay={i * 0.08}>
                <div className="relative bg-surface rounded-xl p-6 border border-border h-full">
                  <div className="text-4xl font-black text-accent/15 mb-3">{s.num}</div>
                  <h3 className="text-sm font-bold text-foreground mb-2 leading-snug">{s.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
                  {i < processSteps.length - 1 && (
                    <ArrowRight
                      size={14}
                      className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 text-accent/50 z-10"
                    />
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          8. CTA — Primary Action
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-24 bg-accent">
        <div className="container mx-auto px-6 text-center">
          <AnimatedSection>
            <h2 className="text-3xl lg:text-4xl font-black text-white mb-4">
              Considering A Development Opportunity?
            </h2>
            <p className="text-white/75 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Every engagement starts with a conversation. Tell us about your land or asset and we'll show you what's possible.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-10 py-5 bg-[hsl(var(--navy-dark))] text-white font-bold uppercase tracking-wide rounded-lg hover:shadow-[0_6px_24px_-4px_hsl(216_80%_18%/0.5)] hover:translate-y-[-1px] transition-all duration-200 active:scale-[0.97] text-base"
            >
              Start a Conversation <ArrowRight size={20} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          9. REINFORCEMENT — Featured Projects + Local Focus
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-24 lg:py-32 bg-surface">
        <div className="container mx-auto px-6">
          <AnimatedSection className="text-center mb-14">
            <p className="text-accent font-bold text-xs uppercase tracking-[0.25em] mb-4">Track Record</p>
            <h2 className="text-3xl lg:text-4xl font-black text-foreground">Proven Results. Local Alliances.</h2>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {featuredProjects.map((proj, i) => (
              <AnimatedSection key={`${proj.title}-${i}`} delay={i * 0.08}>
                <div className="group rounded-xl overflow-hidden bg-white border border-border hover:shadow-xl transition-shadow">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={proj.img}
                      alt={proj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider bg-accent/10 text-accent rounded mb-3">
                      {proj.tag}
                    </span>
                    <h3 className="text-sm font-bold text-foreground mb-1">{proj.title}</h3>
                    <p className="text-muted-foreground text-xs">{proj.location}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Local focus */}
          <AnimatedSection delay={0.3}>
            <div className="max-w-3xl mx-auto text-center bg-white rounded-2xl p-10 border border-border">
              <p className="text-accent font-bold text-xs uppercase tracking-[0.25em] mb-4">Local Focus</p>
              <h3 className="text-2xl font-black text-foreground mb-4">
                Built for Metro Vancouver Realities.
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                BTN's work reflects the practical environment of the Lower Mainland — municipal processes, stakeholder complexity, timelines, and construction cost pressures. Our local partnerships and hospitality experience help owners move decisively while managing approvals and delivery risk.
              </p>
            </div>
          </AnimatedSection>

          {/* Trust signals */}
          <AnimatedSection delay={0.4} className="mt-12">
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
              {trustSignals.map((signal) => (
                <span key={signal} className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle size={14} className="text-accent shrink-0" />
                  {signal}
                </span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          10. FINAL CTA — Close the Deal
      ═══════════════════════════════════════════════════════════════ */}
      <section id="evaluate" className="py-28 lg:py-36 bg-[hsl(216_80%_10%)]">
        <div className="container mx-auto px-6 text-center">
          <AnimatedSection>
            <p className="text-accent font-bold text-xs uppercase tracking-[0.3em] mb-6">Take The First Step</p>
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-black text-white mb-6 max-w-2xl mx-auto leading-tight" style={{ lineHeight: '1.1' }}>
              Evaluate Your Site — Proforma First.
            </h2>
            <p className="text-white/65 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Share your property details and objectives. BTN will outline a financially grounded pathway to unlock value, align brand strategy, and execute with the right team.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-12 py-6 bg-accent text-accent-foreground font-bold uppercase tracking-wide rounded-lg hover:shadow-[0_8px_32px_-4px_hsl(var(--accent)/0.5)] hover:translate-y-[-2px] transition-all duration-200 active:scale-[0.97] text-lg"
            >
              Request Project Evaluation <ArrowRight size={22} />
            </Link>
            <p className="text-white/35 text-sm mt-5 uppercase tracking-wide">Confidential Review For Developers And Investors</p>

            {/* Contact info */}
            <div className="flex flex-wrap justify-center gap-8 mt-12 text-sm text-white/40">
              <a href="mailto:info@BTNpro.ca" className="hover:text-accent transition-colors">info@BTNpro.ca</a>
              <a href="tel:7786886089" className="hover:text-accent transition-colors">(778) 688-6089</a>
              <span>Vancouver, BC</span>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};

export default Index;
