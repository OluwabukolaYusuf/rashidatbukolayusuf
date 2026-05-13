import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  HeartHandshake, GraduationCap, Sparkles, PenLine, Palette, Code2,
  Calendar, Mail, MapPin, Phone, ArrowRight, CheckCircle2, Star,
  BookOpen, Users, Brain, Activity, Menu, X,
} from "lucide-react";
import heroPortrait from "@/assets/hero-portrait.jpg";
import { BookingProvider, BookingButton } from "@/components/booking";
import { trackEvent } from "@/lib/analytics";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Rashidat Yusuf — Special Needs Educator, Caregiver & Creative" },
      {
        name: "description",
        content:
          "Rashidat Oluwabukola Yusuf — Special Needs Educator, Learning Support Assistant, Caregiver, Story Writer & UI/UX practitioner. Book a session or hire me.",
      },
      { property: "og:title", content: "Rashidat Yusuf — Educator & Caregiver" },
      {
        property: "og:description",
        content:
          "Compassionate, evidence-based learning support for children with diverse needs — plus creative storytelling, content & UI/UX work.",
      },
    ],
  }),
});

const services = [
  { icon: GraduationCap, title: "Special Needs Support", desc: "Tailored learning support for children with autism, ADHD, dyslexia and developmental delays using ABA-informed strategies." },
  { icon: HeartHandshake, title: "Caregiver Support", desc: "Compassionate, dignified care for children and elderly clients, including those living with dementia." },
  { icon: PenLine, title: "Story Writing", desc: "Original short stories and narrative content that connect with children, families and brands." },
  { icon: Sparkles, title: "Content Creation", desc: "Authentic, voice-driven content for educators, parents, and mission-led brands." },
  { icon: Palette, title: "UI/UX Design Support", desc: "Human-centred interfaces with empathy at the core — research, wireframes, and visual direction." },
  { icon: Calendar, title: "Consultations & Sessions", desc: "1:1 consultations for parents, schools and teams who need clear, kind, expert guidance." },
];

const skills = [
  "Special Educational Needs (SEND)", "Applied Behaviour Analysis (ABA)",
  "Basic Life Support", "Caregiver Support", "Student Support",
  "Classroom Collaboration", "Story Writing", "Content Creation",
  "UI/UX Fundamentals", "Vibe Coding & Creative Tech",
];

const stats = [
  { value: "Many", label: "Years working with special needs children" },
  { value: "30+", label: "Students supported per year" },
  { value: "40%", label: "Lift in classroom engagement" },
  { value: "50%", label: "Reduction in behavioural incidents" },
  { value: "70%", label: "Students with measurable progress" },
];

const testimonials = [
  { quote: "Rashidat brings calm, structure and genuine warmth into every classroom. Our students made real, measurable progress with her support.", name: "Lead Teacher", role: "Inclusive Learning Programme" },
  { quote: "She combined evidence-based ABA strategies with the kind of patience that builds trust. Parents felt heard. Children felt seen.", name: "School Coordinator", role: "Primary School" },
  { quote: "A rare blend of caregiver, educator and creative. Reliable, prepared and deeply human in everything she delivers.", name: "Family Client", role: "Private Engagement" },
];

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#about", label: "About" },
    { href: "#achievements", label: "Impact" },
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
            Available for hire, bookings & collaborations
          </div>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] font-semibold">
            Compassionate learning support.{" "}
            <span className="italic text-primary">Real, measurable impact.</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl">
            I'm Rashidat Oluwabukola Yusuf — a Special Needs Educator, Learning Support Assistant and Caregiver with so many years working with special needs children and families. I'm also a UI/UX vibe-coding designer, story writer and content creator building thoughtful digital work that puts people first.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookingButton location="hero" className="inline-flex items-center gap-2 rounded-full bg-accent-gradient text-accent-foreground px-6 py-3 text-sm font-medium shadow-glow hover:translate-y-[-1px] transition-smooth">
              <Calendar className="h-4 w-4" /> Book a session
            </BookingButton>
            <a href="#contact" onClick={() => trackEvent("cta_click", { cta: "hire_me", location: "hero" })} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium hover:bg-secondary transition-smooth">
              Hire me <ArrowRight className="h-4 w-4" />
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
              alt="Portrait of Rashidat Oluwabukola Yusuf, certified special needs educator and caregiver, in a black blazer"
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
                <HeartHandshake className="h-4 w-4 text-accent" />
              </div>
              <div className="text-xs">
                <div className="font-medium">SEND • ABA • BLS Certified</div>
                <div className="text-muted-foreground">Open to relocation</div>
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
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">A practitioner, a caregiver, a creative.</h2>
        </div>
        <div className="lg:col-span-8 space-y-6 text-muted-foreground leading-relaxed">
          <p className="text-foreground text-lg">
            For so many years, I've worked closely with special needs children — supporting learners with autism, ADHD, dyslexia and developmental delays — and cared for elderly clients, including those living with dementia, with patience, structure and warmth.
          </p>
          <p>
            My approach blends Applied Behaviour Analysis (ABA) strategies with structured interventions, classroom collaboration and trust-led relationships with parents and families. I work alongside teachers and supervisors to create environments where every learner is seen, supported and stretched — measuring progress in confidence, communication and independence, not just academics.
          </p>
          <p>
            I'm also a UI/UX vibe-coding designer and creative technologist. I prototype and ship interfaces using modern tools — Figma for design, Tailwind CSS, React and TypeScript for the build, and AI-assisted "vibe coding" workflows to move from idea to working product fast. My design work is human-first: accessible colour and typography, clear hierarchy, inclusive language, and flows that respect neurodivergent users.
          </p>
          <p>
            Alongside this, I write stories and create content that centre care, identity and lived experience — bringing the same empathy I use in the classroom into every digital product I touch.
          </p>
          <ul className="grid sm:grid-cols-2 gap-3 pt-4">
            {[
              "B.Sc. Social Science (Economics)",
              "SEND Certified",
              "Applied Behaviour Analysis",
              "Basic Life Support & Caregiver Support",
              "UI/UX Design (Figma, design systems)",
              "Vibe Coding: React, Tailwind, TypeScript",
              "Accessible & inclusive design",
              "Open to relocation",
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

function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-28 bg-warm">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Impact</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">Outcomes that families, schools and teams can feel.</h2>
          <p className="mt-4 text-muted-foreground">Real numbers from years of consistent, evidence-informed practice.</p>
        </div>
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-5 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-card border border-border p-6 shadow-soft hover:translate-y-[-2px] transition-smooth">
              <div className="font-display text-4xl text-primary">{s.value}</div>
              <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-sm text-muted-foreground">
          Trusted to build relationships that improve confidence, social interaction and overall well-being — collaborating closely with teachers, parents, families and supervisors.
        </p>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Services</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Care, learning and creative work — done with intention.</h2>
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
    { icon: Brain, label: "Education & Behaviour", items: ["SEND", "ABA", "Student Support", "Classroom Collaboration"] },
    { icon: Activity, label: "Care", items: ["Basic Life Support", "Caregiver Support", "Dementia Care"] },
    { icon: Code2, label: "Creative & Digital", items: ["Story Writing", "Content Creation", "UI/UX Fundamentals", "Vibe Coding"] },
  ];
  return (
    <section id="skills" className="py-20 sm:py-28 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Skills</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">A versatile toolkit, grounded in empathy.</h2>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-5">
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
            <h3 className="font-display text-2xl sm:text-3xl">Looking for a thoughtful, reliable hire?</h3>
            <p className="mt-2 text-primary-foreground/80 max-w-xl">Available for full-time roles, contract engagements and freelance projects — in education, care, content, and design. Open to relocation.</p>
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

function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28">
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

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="py-20 sm:py-28 bg-warm">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Contact</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">Let's start a conversation.</h2>
          <p className="mt-4 text-muted-foreground">
            Whether you're hiring, booking a session, or exploring a collaboration — share a few details and I'll respond within 24 hours.
          </p>
          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-accent" /><a href="mailto:Biofadoju@gmail.com" className="hover:text-foreground transition-smooth">Biofadoju@gmail.com</a></li>
            <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-accent" /><a href="mailto:Bukolagold@proton.me" className="hover:text-foreground transition-smooth">Bukolagold@proton.me</a></li>
            <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-accent" /><span>Available on request</span></li>
            <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-accent" /><span>Open to relocation</span></li>
            <li className="flex items-center gap-3"><BookOpen className="h-4 w-4 text-accent" /><span>SEND • ABA • BLS</span></li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookingButton location="contact" className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-3 text-sm font-medium">
              <Calendar className="h-4 w-4" /> Schedule a consultation
            </BookingButton>
          </div>
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); trackEvent("contact_form_submit", { location: "contact" }); setSent(true); }}
          className="lg:col-span-7 rounded-3xl bg-card border border-border p-6 sm:p-8 shadow-soft space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Full name" id="name" required />
            <Field label="Email address" id="email" type="email" required />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Company / organization" id="company" />
            <div>
              <label htmlFor="service" className="text-xs font-medium text-muted-foreground">Service needed</label>
              <select id="service" className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                <option>Special needs support</option>
                <option>Caregiver support</option>
                <option>Content & story writing</option>
                <option>UI/UX design</option>
                <option>Consultation / session</option>
                <option>Hire / full-time role</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="message" className="text-xs font-medium text-muted-foreground">Message</label>
            <textarea id="message" rows={5} required className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" placeholder="Tell me a little about what you need…" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <p className="text-xs text-muted-foreground">I respond within 24 hours.</p>
            <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-accent-gradient text-accent-foreground px-6 py-3 text-sm font-medium shadow-glow">
              {sent ? "Thank you — I'll be in touch" : "Send message"} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({ label, id, type = "text", required = false }: { label: string; id: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={id} className="text-xs font-medium text-muted-foreground">{label}</label>
      <input id={id} type={type} required={required} className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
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
          <a href="#services" className="hover:text-foreground transition-smooth">Services</a>
          <a href="#contact" className="hover:text-foreground transition-smooth">Contact</a>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <BookingProvider>
      <main>
        <Nav />
        <Hero />
        <About />
        <Achievements />
        <Services />
        <MidCTA />
        <Skills />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </BookingProvider>
  );
}
