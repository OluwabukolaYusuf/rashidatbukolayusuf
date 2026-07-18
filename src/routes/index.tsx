import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitContact } from "@/lib/contact.functions";
import {
  HeartHandshake, GraduationCap, Sparkles, PenLine, Palette, Code2,
  Calendar, Mail, MapPin, Phone, ArrowRight, CheckCircle2, Star,
  BookOpen, Users, Brain, Activity, Menu, X, BarChart3, Bot, Zap, ExternalLink, Info,
  ChevronLeft, ChevronRight, AlertCircle, Loader2, Download,
} from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import heroPortrait from "@/assets/hero-portrait.jpg";
import newSalesDashboard from "@/assets/MY_dashboard.png.asset.json";
import analyticsDashboard from "@/assets/analytics-dashboard.png.asset.json";
import salesAnalysisDashboard from "@/assets/sales-analysis-dashboard.png.asset.json";
import bookCover from "@/assets/book-cover.jpg.asset.json";
import aiAnimatedStory from "@/assets/ai-animated-story.jpg.asset.json";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { BookingProvider, BookingButton } from "@/components/booking";
import { trackEvent } from "@/lib/analytics";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Rashidat Yusuf — No-Code Dev & Data Analyst" },
      {
        name: "description",
        content:
          "No-code developer, data analyst and AI content creator. Excel dashboards, AI workflows, websites and author of Understanding ADHD.",
      },
      { property: "og:title", content: "Rashidat Yusuf — No-Code Dev & Data Analyst" },
      {
        property: "og:description",
        content:
          "No-code websites, Excel dashboards, AI content and automated workflows — grounded in 10+ years of special education experience.",
      },
      { property: "og:url", content: "https://bukolaportfolio.lovable.app/" },
    ],
    links: [
      { rel: "canonical", href: "https://bukolaportfolio.lovable.app/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Rashidat Oluwabukola Yusuf",
          jobTitle: "No-Code Developer, Data Analyst & AI Content Creator",
          description:
            "Multi-disciplinary professional bridging education and technology — no-code development, data analysis, AI content and special-needs support.",
          url: "https://bukolaportfolio.lovable.app/",
          sameAs: [
            "https://www.amazon.com/dp/B0DKN31DPS",
          ],
        }),
      },
    ],
  }),
});


const services = [
  { icon: Code2, title: "No-Code Web Development", desc: "Functional, polished websites and portfolios built with Lovable, Framer and GitHub Pages — shipped fast, without code." },
  { icon: BarChart3, title: "Data Analysis & Excel Dashboards", desc: "Interactive dashboards, pivot tables, VLOOKUP/XLOOKUP/INDEX-MATCH, data cleaning and visualization for clear business insight." },
  { icon: Bot, title: "AI Content & Automation", desc: "AI-powered storytelling, presentations and N8n workflow automation using Claude, Gemini, NotebookLM, Higgsfield, Flow and Grok." },
  { icon: Zap, title: "RAG & Workflow Integration", desc: "Customer-service AI agents using Retrieval Augmented Generation and N8n integrations that connect your tools end-to-end." },
  { icon: GraduationCap, title: "Special Needs Support", desc: "10+ years supporting learners with autism, ADHD, dyslexia and developmental delays using ABA-informed strategies." },
  { icon: PenLine, title: "Writing, LinkedIn & Branding", desc: "Published author (Amazon KDP), LinkedIn optimization, SEO-driven content and personal-brand strategy." },
];

const skills = [
  "No-Code Development (Lovable, Framer)", "Advanced Excel (VLOOKUP, XLOOKUP, Pivot Tables)",
  "Interactive Dashboards", "Data Cleaning & Visualization",
  "N8n Workflow Automation", "Retrieval Augmented Generation (RAG)",
  "Claude, Gemini, NotebookLM, Grok", "AI Animated Storytelling",
  "LinkedIn Optimization & SEO", "Amazon KDP Publishing",
  "GitHub & Version Control", "SEND • ABA • Special Education",
];

const stats = [
  { value: "10+", label: "Years working with special needs children" },
  { value: "1", label: "Book published on Amazon KDP" },
  { value: "5+", label: "AI tools used in production work" },
  { value: "100%", label: "No-code: zero lines written" },
  { value: "24h", label: "Typical response time" },
];

const projects = [
  {
    icon: BarChart3,
    tag: "Data Analysis",
    title: "Data Analysis Dashboard",
    desc: "Interactive Excel dashboard built with pivot tables, slicers, dynamic charts and protected formulas. Analyzes multi-dimensional data across products, departments and regions with filterable views for clear business insight.",
    image: newSalesDashboard.url,
    bullets: [
      "Tech: Excel, Pivot Tables, Slicers, Dynamic Charts, VLOOKUP/XLOOKUP/INDEX-MATCH",
      {
        text: "KPI: 40% faster reporting — automated summaries vs. manual compilation",
        tooltip: {
          definition: "Measures the reduction in time spent producing recurring business reports.",
          timeframe: "Per reporting cycle (weekly/monthly), compared against the previous manual workflow.",
          dataSource: "Assumes a single source dataset (e.g., sales/operations export) cleaned and modeled in Excel.",
        },
      },
      "Context: Replaced manual copy/paste reports with linked pivot tables and slicer-driven summaries, cutting preparation time.",
      {
        text: "KPI: 5,000+ data rows cleaned, modeled & visualized",
        tooltip: {
          definition: "Counts unique rows processed through cleaning, deduplication and structuring so they can be filtered and charted reliably.",
          timeframe: "Total rows handled in the source dataset for the dashboard build.",
          dataSource: "Assumes a representative sample or complete export from business records/CSV/ERP output.",
        },
      },
      "Context: Standardized messy input, removed duplicates and structured multi-dimensional data for reliable filtering and chart updates.",
      {
        text: "KPI: 100% formula accuracy — zero errors with protected cells & validation rules",
        tooltip: {
          definition: "Tracks the absence of formula errors and invalid entries across the dashboard.",
          timeframe: "Measured after data cleaning and before hand-off, maintained via protected ranges.",
          dataSource: "Assumes lookup tables and input sheets are complete, consistent and validated before formulas run.",
        },
      },
      "Context: Locked formula cells, added data validation and error-checked lookups to keep every output trustworthy.",
    ],
    gallery: [
      { src: analyticsDashboard.url, title: "Beverage Analytics Dashboard", desc: "Multi-brand beverage sales analytics with retailer, region and monthly revenue breakdowns." },
      { src: salesAnalysisDashboard.url, title: "Sales Analysis Dashboard", desc: "Revenue by market, model, store and day-category with line-of-business filtering." },
    ],
    href: null,
  },
  {
    icon: BookOpen,
    tag: "Published Author",
    title: "Understanding ADHD — Amazon KDP",
    desc: "Researched, wrote and self-published a comprehensive guide on ADHD for parents, educators and caregivers — live on Amazon and drawing on 10+ years of classroom experience.",
    image: bookCover.url,
    bullets: ["Available worldwide on Amazon KDP", "Written for parents, educators & caregivers", "Rooted in real classroom practice"],
    gallery: undefined,
    href: "https://www.amazon.com/dp/B0H2Q6DR1B",
  },
  {
    icon: Sparkles,
    tag: "AI Content",
    title: "AI Animated Story & Presentations",
    desc: "Multi-tool AI-generated animated story combining Claude, Flow, Gemini, Higgsfield and Grok — plus professional presentations built with NotebookLM.",
    image: aiAnimatedStory.url,
    bullets: ["End-to-end AI creative workflow", "Storyboard → script → animation → voice", "NotebookLM research-driven decks"],
    gallery: undefined,
    href: null,
  },
];

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#services", label: "Services" },
    { href: "#skills", label: "Skills" },
    { href: "#testimonials", label: "Praise" },
  ];
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/60">
      <nav className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight">
          Rashidat<span className="text-accent">.</span>
        </a>
        <ul className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-foreground transition-smooth">{l.label}</a>
            </li>
          ))}
        </ul>
        <BookingButton location="nav_desktop" className="hidden md:inline-flex items-center gap-2 rounded-full bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90 transition-smooth">
          Book a session <ArrowRight className="h-4 w-4" />
        </BookingButton>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden border-t border-border/60 bg-background">
          <ul className="px-5 py-4 space-y-3">
            {links.map((l) => (
              <li key={l.href}><a onClick={() => setOpen(false)} href={l.href} className="block py-1 text-sm">{l.label}</a></li>
            ))}
            <li>
              <BookingButton location="nav_mobile" className="block w-full text-center rounded-full bg-foreground text-background px-4 py-2.5 text-sm font-medium">
                Book a session
              </BookingButton>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative bg-hero overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-20 sm:pt-20 sm:pb-28 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Available for remote roles, bookings & collaborations
          </div>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] font-semibold">
            No-code builds. Data that tells a story.{" "}
            <span className="italic text-primary">AI that actually ships.</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl">
            I'm Rashidat Oluwabukola Yusuf — a No-Code Developer, Data Analyst, AI-Powered Content Creator and Special Educator with 10+ years supporting children with diverse learning needs. I build websites, Excel dashboards, AI workflows and published content — without writing a single line of code.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookingButton location="hero" className="inline-flex items-center gap-2 rounded-full bg-accent-gradient text-accent-foreground px-6 py-3 text-sm font-medium shadow-glow hover:translate-y-[-1px] transition-smooth">
              <Calendar className="h-4 w-4" /> Book a session
            </BookingButton>
            <a href="#projects" onClick={() => trackEvent("cta_click", { cta: "view_projects", location: "hero" })} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium hover:bg-secondary transition-smooth">
              See my work <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/Rashidat-Oluwabukola-Yusuf-CV.pdf"
              download="Rashidat-Oluwabukola-Yusuf-CV.pdf"
              onClick={() => {
                const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : new URLSearchParams();
                const referrer = typeof document !== "undefined" ? document.referrer : "";
                let referrerHost = "direct";
                try { if (referrer) referrerHost = new URL(referrer).hostname; } catch { /* noop */ }
                const source = params.get("utm_source") ?? referrerHost;
                const meta = {
                  location: "hero",
                  file: "Rashidat-Oluwabukola-Yusuf-CV.pdf",
                  source,
                  referrer: referrer || "direct",
                  utm_source: params.get("utm_source") ?? undefined,
                  utm_medium: params.get("utm_medium") ?? undefined,
                  utm_campaign: params.get("utm_campaign") ?? undefined,
                  landing_path: typeof window !== "undefined" ? window.location.pathname : undefined,
                };
                trackEvent("cta_click", { cta: "download_cv", ...meta });
                trackEvent("download_cv", meta);
              }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium hover:bg-secondary transition-smooth"
            >
              Download CV <Download className="h-4 w-4" />
            </a>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {stats.slice(0, 3).map((s) => (
              <div key={s.label}>
                <dt className="font-display text-2xl sm:text-3xl text-primary">{s.value}</dt>
                <dd className="text-xs text-muted-foreground mt-1">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-5 animate-fade-in">
          <div className="relative">
            <div className="absolute -inset-6 bg-warm rounded-[2rem] rotate-[-3deg] opacity-70" />
            <img
              src={heroPortrait}
              alt="Portrait of Rashidat Oluwabukola Yusuf, no-code developer, data analyst and special educator"
              width={1024}
              height={1280}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="relative rounded-[2rem] shadow-soft w-full h-auto object-cover"
            />
            <div className="absolute -bottom-5 -left-5 bg-card border border-border rounded-2xl px-4 py-3 shadow-soft hidden sm:flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-accent/15 grid place-items-center">
                <Sparkles className="h-4 w-4 text-accent" />
              </div>
              <div className="text-xs">
                <div className="font-medium">No-Code • Data • AI</div>
                <div className="text-muted-foreground">Open to remote roles</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">About</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">An educator turned no-code builder, data analyst & AI creator.</h2>
        </div>
        <div className="lg:col-span-8 space-y-6 text-muted-foreground leading-relaxed">
          <p className="text-foreground text-lg">
            I'm a dedicated, creative professional transitioning from 10+ years of Special Education teaching into the world of AI technology, no-code development and data analysis. I leverage cutting-edge AI tools, no-code platforms and advanced spreadsheet techniques to build websites, apps, content and automated workflows — without writing a single line of code.
          </p>
          <p>
            On the data side, I build interactive Excel dashboards with pivot tables, slicers, dynamic charts and protected formulas, using advanced functions like VLOOKUP, XLOOKUP, INDEX-MATCH and nested IF logic. I'm Coursera-certified in Data Analysis with a focus on accuracy, precision and clear storytelling with numbers.
          </p>
          <p>
            On the AI side, I design N8n automation workflows, build RAG-powered customer agents, and produce AI-driven content using Claude, Google Gemini, NotebookLM, Higgsfield, Flow and Grok. I'm a published author on Amazon KDP — my book <em>Understanding ADHD</em> brings together what 10+ years in special education have taught me about neurodivergent learners and the families who love them.
          </p>
          <p>
            I bring an educator's empathy, an analyst's precision and a builder's bias for shipping — into every project.
          </p>
          <ul className="grid sm:grid-cols-2 gap-3 pt-4">
            {[
              "B.Sc. Social Science (Economics)",
              "Coursera — Data Analysis Certified",
              "Be10x AI Career Accelerator",
              "Cisco — IoT & Digital Transformation",
              "SEND • ABA • Special Education",
              "Amazon KDP Published Author",
              "N8n Automation & RAG",
              "Open to remote roles worldwide",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                <CheckCircle2 className="h-4 w-4 text-accent shrink-0" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

type GalleryItem = { src: string; title: string; desc: string };

function GalleryLightbox({ items }: { items: readonly GalleryItem[] }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const openAt = (i: number) => { setIndex(i); setOpen(true); trackEvent("dashboard_view", { dashboard: items[i].title }); };
  const go = (delta: number) => setIndex((i) => (i + delta + items.length) % items.length);
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    else if (e.key === "Home") { e.preventDefault(); setIndex(0); }
    else if (e.key === "End") { e.preventDefault(); setIndex(items.length - 1); }
  };
  const current = items[index];
  return (
    <div className="mt-5">
      <p className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground font-medium mb-2">
        Dashboard gallery — click or press Enter to enlarge
      </p>
      <div role="list" className="grid grid-cols-3 gap-2">
        {items.map((g, i) => (
          <button
            key={g.src}
            role="listitem"
            type="button"
            onClick={() => openAt(i)}
            className="group/thumb relative aspect-[16/10] overflow-hidden rounded-lg border border-border bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-smooth"
            aria-label={`Enlarge ${g.title} (image ${i + 1} of ${items.length})`}
          >
            <img src={g.src} alt={g.title} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover/thumb:scale-[1.04] transition-smooth" />
            <span className="absolute inset-0 bg-foreground/0 group-hover/thumb:bg-foreground/10 transition-smooth" />
          </button>
        ))}
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          onKeyDown={onKeyDown}
          aria-roledescription="carousel"
          className="max-w-5xl p-0 overflow-hidden bg-card"
        >
          <div className="p-4 border-b border-border pr-12">
            <DialogTitle className="font-display text-lg">{current.title}</DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground mt-1">
              {current.desc} <span className="ml-1 opacity-70">({index + 1} of {items.length})</span>
            </DialogDescription>
            <p className="sr-only" aria-live="polite">Showing {current.title}, image {index + 1} of {items.length}. Use left and right arrow keys to navigate, Escape to close.</p>
          </div>
          <div className="relative bg-background">
            <img src={current.src} alt={current.title} className="w-full h-auto object-contain max-h-[75vh]" />
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 grid place-items-center rounded-full bg-background/90 border border-border shadow-soft hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 grid place-items-center rounded-full bg-background/90 border border-border shadow-soft hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28 bg-warm">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Projects</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">Selected work — data, words and AI workflows.</h2>
          <p className="mt-4 text-muted-foreground">A snapshot of recent builds across data analysis, publishing and AI-powered content.</p>
        </div>
        <div className="mt-12 grid lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <article key={p.title} className="group rounded-3xl bg-card border border-border overflow-hidden shadow-soft hover:translate-y-[-2px] transition-smooth flex flex-col">
              <div className="aspect-[16/10] bg-secondary/40 overflow-hidden relative">
                {p.image ? (
                  <img src={p.image} alt={`${p.title} preview`} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-[1.02] transition-smooth" />
                ) : (
                  <div className="w-full h-full grid place-items-center bg-primary/5">
                    <p.icon className="h-14 w-14 text-primary/60" />
                  </div>
                )}
                <span className="absolute top-3 left-3 rounded-full bg-background/90 backdrop-blur px-3 py-1 text-[11px] font-medium text-foreground border border-border">
                  {p.tag}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-display text-xl">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                <ul className="mt-4 space-y-1.5">
                  {p.bullets.map((b) => {
                    const label = typeof b === "string" ? b : b.text;
                    const isKpi = typeof b !== "string";
                    const content = (
                      <li key={label} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <CheckCircle2 className="h-3.5 w-3.5 text-accent mt-0.5 shrink-0" />
                        {isKpi ? (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button
                              type="button"
                              aria-label={`Definition for ${label}`}
                              className="inline-flex items-center gap-1 cursor-help underline decoration-dotted underline-offset-4 decoration-border hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded transition-smooth"
                            >
                              {label} <Info className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
                            </button>
                          </TooltipTrigger>
                          <TooltipContent side="top" align="start" className="max-w-xs space-y-2">
                            <p><span className="font-medium text-foreground">Definition:</span> {b.tooltip.definition}</p>
                            <p><span className="font-medium text-foreground">Timeframe:</span> {b.tooltip.timeframe}</p>
                            <p><span className="font-medium text-foreground">Data source:</span> {b.tooltip.dataSource}</p>
                          </TooltipContent>
                        </Tooltip>
                        ) : (
                          <span>{label}</span>
                        )}
                      </li>
                    );
                    return content;
                  })}
                </ul>
                {p.gallery && <GalleryLightbox items={p.gallery} />}
                {p.href ? (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("project_click", { project: p.title })}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-smooth"
                  >
                    View on Amazon <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  // TODO: Replace href="#" with the real project/demo URL once ready.
                  <a
                    href="#"
                    data-todo="add-live-link"
                    aria-disabled="true"
                    onClick={(e) => { e.preventDefault(); trackEvent("project_coming_soon_click", { project: p.title }); }}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground/70 hover:text-muted-foreground transition-smooth"
                  >
                    View project <ExternalLink className="h-4 w-4" /> <span className="text-[10px] uppercase tracking-wide">(coming soon)</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Impact</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">A decade of educating. A new chapter of building.</h2>
          <p className="mt-4 text-muted-foreground">Numbers from a portfolio that spans classrooms, spreadsheets and AI workflows.</p>
        </div>
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-5 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-card border border-border p-6 shadow-soft hover:translate-y-[-2px] transition-smooth">
              <div className="font-display text-4xl text-primary">{s.value}</div>
              <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Services</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Build, analyze, automate — with care.</h2>
          </div>
          <a href="#contact" onClick={() => trackEvent("cta_click", { cta: "discuss_project", location: "services" })} className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-smooth">
            Discuss a project <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div key={s.title} className="group rounded-2xl border border-border bg-card p-6 hover:shadow-soft hover:border-accent/40 transition-smooth">
              <div className="h-11 w-11 rounded-xl bg-accent/10 grid place-items-center group-hover:bg-accent/20 transition-smooth">
                <s.icon className="h-5 w-5 text-accent" />
              </div>
              <h3 className="mt-5 font-display text-xl">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const groups = [
    { icon: Code2, label: "No-Code & Web", items: ["Lovable", "Framer", "GitHub Pages", "Version Control"] },
    { icon: BarChart3, label: "Data & Excel", items: ["Pivot Tables & Slicers", "VLOOKUP / XLOOKUP", "Dashboards & Charts", "Data Cleaning"] },
    { icon: Bot, label: "AI & Automation", items: ["N8n Workflows", "RAG Agents", "Claude / Gemini / Grok", "NotebookLM"] },
    { icon: PenLine, label: "Content & Brand", items: ["Amazon KDP Author", "LinkedIn Optimization", "SEO Content", "AI Storytelling"] },
    { icon: Brain, label: "Education", items: ["SEND", "ABA", "ADHD / Autism / Dyslexia", "Inclusive Strategies"] },
    { icon: Activity, label: "Care & Soft Skills", items: ["Patience & Empathy", "Family Collaboration", "Clear Communication", "Fast Learner"] },
  ];
  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Skills & Tools</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">A versatile toolkit, grounded in empathy.</h2>
        </div>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {groups.map((g) => (
            <div key={g.label} className="rounded-2xl bg-card border border-border p-6">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 grid place-items-center">
                  <g.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display text-lg">{g.label}</h3>
              </div>
              <ul className="mt-5 space-y-2">
                {g.items.map((i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-accent" /> {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {skills.map((s) => (
            <span key={s} className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground">
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function MidCTA() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-3xl bg-primary text-primary-foreground p-8 sm:p-12 grid lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2">
            <h3 className="font-display text-2xl sm:text-3xl">Need a no-code build, a dashboard, or an AI workflow?</h3>
            <p className="mt-2 text-primary-foreground/80 max-w-xl">Available for remote roles, contract engagements and freelance projects — in no-code development, data analysis, AI content and special education support.</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <BookingButton location="mid_cta" className="inline-flex items-center gap-2 rounded-full bg-accent-gradient px-5 py-3 text-sm font-medium shadow-glow">
              <Calendar className="h-4 w-4" /> Schedule a call
            </BookingButton>
            <a href="#contact" onClick={() => trackEvent("cta_click", { cta: "hire_me", location: "mid_cta" })} className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 px-5 py-3 text-sm font-medium hover:bg-primary-foreground/10 transition-smooth">
              Hire me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  { quote: "Rashidat brings calm, structure and genuine warmth into every classroom. Our students made real, measurable progress with her support.", name: "Amara O.", role: "Lead Teacher, Inclusive Learning Programme" },
  { quote: "She combined evidence-based ABA strategies with the kind of patience that builds trust. Parents felt heard. Children felt seen.", name: "Daniel K.", role: "School Coordinator, Primary School" },
  { quote: "A rare blend of educator, analyst and creative. Reliable, prepared and deeply human in everything she delivers.", name: "Adeleke T.", role: "Family Client, Private Engagement" },
];

function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-warm">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Praise</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">Words from the people I've worked alongside.</h2>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="flex gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground">"{t.quote}"</blockquote>
              <figcaption className="mt-5 text-xs text-muted-foreground">
                <div className="font-medium text-foreground">{t.name}</div>
                {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const SERVICE_OPTIONS = [
  "No-code website / portfolio",
  "Excel dashboard / data analysis",
  "AI content & automation",
  "RAG / workflow integration",
  "LinkedIn optimization",
  "Special needs support / consultation",
  "Hire / full-time role",
] as const;

type ContactErrors = Partial<Record<"name" | "email" | "company" | "service" | "message" | "form", string>>;

function Contact() {
  const submit = useServerFn(submitContact);
  const renderedAtRef = useRef<number>(Date.now());
  const [values, setValues] = useState({
    name: "",
    email: "",
    company: "",
    service: SERVICE_OPTIONS[0] as (typeof SERVICE_OPTIONS)[number],
    message: "",
    website: "", // honeypot
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  useEffect(() => { renderedAtRef.current = Date.now(); }, []);

  function validate(): ContactErrors {
    const next: ContactErrors = {};
    if (values.name.trim().length < 2) next.name = "Please enter your full name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = "Please enter a valid email";
    if (values.company.length > 150) next.company = "Company name is too long";
    if (values.message.trim().length < 10) next.message = "Please share at least a sentence (10+ characters)";
    if (values.message.length > 2000) next.message = "Message is too long (max 2000 characters)";
    return next;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const clientErrors = validate();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }
    setErrors({});
    setStatus("submitting");
    try {
      await submit({
        data: {
          name: values.name.trim(),
          email: values.email.trim(),
          company: values.company.trim(),
          service: values.service,
          message: values.message.trim(),
          website: values.website,
          renderedAt: renderedAtRef.current,
          source:
            typeof window !== "undefined"
              ? `contact_section${window.location.pathname}`
              : "contact_section",
        },
      });
      trackEvent("contact_form_submit", { location: "contact", outcome: "success" });
      setStatus("success");
    } catch (err) {
      trackEvent("contact_form_submit", { location: "contact", outcome: "error" });
      const message = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setErrors({ form: message });
      setStatus("idle");
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Contact</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">Let's start a conversation.</h2>
          <p className="mt-4 text-muted-foreground">
            Whether you're hiring, booking a session, or exploring a collaboration — share a few details and I'll respond within 24 hours.
          </p>
          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-accent" /><a href="mailto:Biofadoju@gmail.com" className="hover:text-foreground transition-smooth">Biofadoju@gmail.com (primary)</a></li>
            <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-accent" /><a href="mailto:Bukolagold@proton.me" className="hover:text-foreground transition-smooth">Bukolagold@proton.me</a></li>
            <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-accent" /><span>+971 58 574 2458</span></li>
            <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-accent" /><span>Open to remote roles worldwide</span></li>
            <li className="flex items-center gap-3"><BookOpen className="h-4 w-4 text-accent" /><a href="https://www.amazon.com/dp/B0H2Q6DR1B" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-smooth inline-flex items-center gap-1">Understanding ADHD on Amazon <ExternalLink className="h-3 w-3" /></a></li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookingButton location="contact" className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-3 text-sm font-medium">
              <Calendar className="h-4 w-4" /> Schedule a consultation
            </BookingButton>
          </div>
        </div>

        {status === "success" ? (
          <div
            role="status"
            aria-live="polite"
            className="lg:col-span-7 rounded-3xl bg-card border border-border p-8 shadow-soft flex flex-col items-start gap-4"
          >
            <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-accent/10 text-accent">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="font-display text-2xl">Message received — thank you!</h3>
            <p className="text-sm text-muted-foreground">
              I've got your note and will reply to <span className="text-foreground font-medium">{values.email}</span> within 24 hours. In the meantime, feel free to book a call.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <BookingButton location="contact_success" className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-3 text-sm font-medium">
                <Calendar className="h-4 w-4" /> Schedule a call
              </BookingButton>
              <button
                type="button"
                onClick={() => {
                  setValues({ name: "", email: "", company: "", service: SERVICE_OPTIONS[0], message: "", website: "" });
                  renderedAtRef.current = Date.now();
                  setStatus("idle");
                }}
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium hover:bg-muted transition-smooth"
              >
                Send another message
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-busy={status === "submitting"}
            className="lg:col-span-7 rounded-3xl bg-card border border-border p-6 sm:p-8 shadow-soft space-y-5"
          >
            {/* Honeypot — hidden from real users, tempting for bots */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))}
              />
            </div>

            {errors.form && (
              <div role="alert" className="flex items-start gap-2 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                <span>{errors.form}</span>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Full name" id="name" required value={values.name} onChange={(v) => setValues((s) => ({ ...s, name: v }))} error={errors.name} />
              <Field label="Email address" id="email" type="email" required value={values.email} onChange={(v) => setValues((s) => ({ ...s, email: v }))} error={errors.email} />
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Company / organization" id="company" value={values.company} onChange={(v) => setValues((s) => ({ ...s, company: v }))} error={errors.company} />
              <div>
                <label htmlFor="service" className="text-xs font-medium text-muted-foreground">Service needed</label>
                <select
                  id="service"
                  value={values.service}
                  onChange={(e) => setValues((s) => ({ ...s, service: e.target.value as (typeof SERVICE_OPTIONS)[number] }))}
                  className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {SERVICE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="message" className="text-xs font-medium text-muted-foreground">
                Message <span className="text-muted-foreground/60">({values.message.length}/2000)</span>
              </label>
              <textarea
                id="message"
                rows={5}
                required
                value={values.message}
                onChange={(e) => setValues((s) => ({ ...s, message: e.target.value }))}
                maxLength={2000}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={`mt-2 w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none ${errors.message ? "border-destructive" : "border-input"}`}
                placeholder="Tell me a little about what you need…"
              />
              {errors.message && (
                <p id="message-error" className="mt-1.5 text-xs text-destructive flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" /> {errors.message}
                </p>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <p className="text-xs text-muted-foreground">I respond within 24 hours.</p>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 rounded-full bg-accent-gradient text-accent-foreground px-6 py-3 text-sm font-medium shadow-glow disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === "submitting" ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>
                ) : (
                  <>Send message <ArrowRight className="h-4 w-4" /></>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({
  label, id, type = "text", required = false, value, onChange, error,
}: {
  label: string;
  id: string;
  type?: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-xs font-medium text-muted-foreground">{label}</label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-2 w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring ${error ? "border-destructive" : "border-input"}`}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-destructive flex items-center gap-1">
          <AlertCircle className="h-3 w-3" /> {error}
        </p>
      )}
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="h-4 w-4 text-accent" />
          © {new Date().getFullYear()} Rashidat Oluwabukola Yusuf. Crafted with care.
        </div>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <a href="#about" className="hover:text-foreground transition-smooth">About</a>
          <a href="#projects" className="hover:text-foreground transition-smooth">Projects</a>
          <a href="#contact" className="hover:text-foreground transition-smooth">Contact</a>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <TooltipProvider delayDuration={150}>
      <BookingProvider>
        <main>
          <Nav />
          <Hero />
          <About />
          <Projects />
          <Achievements />
          <Services />
          <MidCTA />
          <Skills />
          <Testimonials />
          <Contact />
          <Footer />
        </main>
      </BookingProvider>
    </TooltipProvider>
  );
}

// Keep HeartHandshake import used to avoid lint churn elsewhere
void HeartHandshake;
