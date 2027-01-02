import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitContact } from "@/lib/contact.functions";
import { LOGOS, type LogoKey } from "@/lib/tool-logos";
import {
  ArrowRight, BarChart3, Calendar, CheckCircle2, ChevronLeft, ChevronRight,
  BookOpen, ClipboardCheck, Database, Download, FileSpreadsheet, Filter, Info, LineChart,
  Loader2, Mail, MapPin, Menu, Search, ShieldCheck, Table, Target, TrendingUp,
  Users, X, AlertCircle, Award, Github, Play, FolderOpen, ExternalLink,
} from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { BookingProvider, BookingButton } from "@/components/booking";
import { trackEvent } from "@/lib/analytics";
import heroPortrait from "@/assets/hero-portrait.jpg";
import bookIllustration from "@/assets/book-illustration.jpg";
import bookCover from "@/assets/book-cover.jpg.asset.json";
import multiDimensionalDashboard from "@/assets/MY_dashboard.png.asset.json";
import beverageDashboard from "@/assets/beverage-sales-dashboard.png.asset.json";
import analyticsDashboard from "@/assets/analytics-dashboard.png.asset.json";
import salesAnalysisDashboard from "@/assets/sales-analysis-dashboard.png.asset.json";
import techYorubaCertificate from "@/assets/tech-in-yoruba-certificate.pdf.asset.json";
import dataEngineeringCertificate from "@/assets/data-engineering-certificate.pdf.asset.json";
import universityCertificate from "@/assets/university-of-ibadan-certificate.pdf.asset.json";
import aiAnalyticsCertificate from "@/assets/data-analytics-using-ai-certificate.pdf.asset.json";
import dataAnalystCv from "@/assets/data-analyst-cv.pdf.asset.json";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  component: Index,
  head: () => ({
    meta: [
      { title: "Rashidat Oluwabukola Yusuf | Data Analyst Portfolio" },
      { name: "description", content: "Dubai-based data analyst Rashidat Oluwabukola Yusuf. Explore Excel dashboards, Python sales analysis, Power BI projects, case studies and CV." },
      { property: "og:title", content: "Rashidat Oluwabukola Yusuf | Data Analyst Portfolio" },
      { property: "og:description", content: "Dubai-based data analyst Rashidat Oluwabukola Yusuf. Explore Excel dashboards, Python sales analysis, Power BI projects, case studies and CV." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://rashidatbukolayusuf.lovable.app/" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Rashidat Oluwabukola Yusuf | Data Analyst Portfolio" },
      { name: "twitter:description", content: "Dubai-based data analyst Rashidat Oluwabukola Yusuf. Explore Excel dashboards, Python sales analysis, Power BI projects, case studies and CV." },
    ],
    links: [{ rel: "canonical", href: "https://rashidatbukolayusuf.lovable.app/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": "https://rashidatbukolayusuf.lovable.app/#person",
        name: "Rashidat Oluwabukola Yusuf",
        jobTitle: "Data Analyst",
        homeLocation: { "@type": "City", name: "Dubai" },
        sameAs: ["https://github.com/OluwabukolaYusuf/rashidatbukolayusuf"],
        description: "Data analyst specializing in Excel dashboards, data cleaning, KPI reporting and data visualization.",
        url: "https://rashidatbukolayusuf.lovable.app/",
      }),
    }],
  }),
});

type Kpi = { value: string; label: string; definition: string; calculation: string; timeframe: string; source: string };
type GalleryItem = { src: string; title: string; desc: string };
type Project = {
  title: string; eyebrow: string; summary: string; image: string; question: string;
  scope: string; preparation: string[]; analysis: string[]; features: string[];
  kpis: Kpi[]; insights: string[]; validation: string[]; limitations: string[];
  tools: string[]; gallery?: GalleryItem[];
  audience: string; role: string; duration: string; outcome: string[]; nextSteps: string[];
  domain: string; projectType: string; kpiFocus: string[];
};

const projects: Project[] = [
  {
    title: "Beverage Sales Performance Dashboard",
    eyebrow: "Excel sales analytics",
    summary: "An interactive executive dashboard that brings revenue, profit, volume, brand, retailer, geography and monthly margin performance into one decision-ready view.",
    image: beverageDashboard.url,
    question: "How is the beverage portfolio performing overall, which brands and retailers drive results, and where should managers investigate changes in margin or regional revenue?",
    scope: "Portfolio project using a beverage sales dataset. The visible dashboard covers product brands, retailers, U.S. states and regions, and selected months. The source file does not document the reporting year or extraction system, so those details are intentionally not claimed.",
    preparation: ["Standardized brand, retailer, state, region and month labels.", "Checked numeric revenue, profit and unit fields for consistent formats.", "Structured the dataset for pivot-table aggregation and connected slicers."],
    analysis: ["Aggregated revenue, profit and units sold into headline measures.", "Ranked brands by unit volume and retailers by profit contribution.", "Compared geographic revenue and reviewed monthly profit-margin movement."],
    features: ["Brand and month filters", "State-level revenue map", "Retailer profit ranking", "Monthly margin trend", "Regional revenue comparison"],
    kpis: [
      { value: "$8.17M", label: "Total Revenue", definition: "Gross sales value represented in the current dashboard selection.", calculation: "Sum of transaction revenue after active brand and month filters.", timeframe: "Current filtered view; the source screenshot does not identify a year.", source: "Beverage sales portfolio dataset used to build the Excel dashboard." },
      { value: "$6.41M", label: "Total Profit", definition: "Revenue remaining after the costs recorded in the project dataset.", calculation: "Sum of the dataset's profit field for the active selection.", timeframe: "Current filtered view; no external accounting period is asserted.", source: "Profit values supplied in the beverage sales portfolio dataset." },
      { value: "16M", label: "Units Sold", definition: "Total beverage units represented by the active selection.", calculation: "Sum of quantity or units-sold records across included transactions.", timeframe: "Current filtered view.", source: "Unit-volume field in the beverage sales portfolio dataset." },
      { value: "78.54%", label: "Profit Margin", definition: "The proportion of revenue retained as profit in the dashboard view.", calculation: "Total Profit ÷ Total Revenue × 100. The displayed figure is preserved from the dashboard.", timeframe: "Current filtered view.", source: "Derived from displayed revenue and profit measures; rounding and source-field logic may affect reconciliation." },
    ],
    insights: ["Coca-Cola leads visible brand volume at 4.0M units.", "Sodapop leads visible retailer profit at $3.4M.", "The visible monthly margin rises from 4.40% in March to 7.11% in November, with an October dip to 5.75%.", "The regional chart displays equal $8.2M labels, which should be checked against filter context before a business conclusion is made."],
    validation: ["Reconcile dashboard totals to pivot-table grand totals.", "Test each slicer against expected brand and month records.", "Confirm percentage formatting and profit-margin formula logic."],
    limitations: ["No reporting year or source system was supplied.", "Displayed totals and chart labels are treated as portfolio-demo outputs, not audited client results."],
    tools: ["Microsoft Excel", "Pivot Tables", "Slicers", "Pivot Charts", "Map Chart", "Calculated KPIs", "ChatGPT (formula review)"],
    audience: "Commercial and brand managers who need one executive summary instead of separate brand, retailer and region reports.",
    role: "Sole analyst: dataset structuring, KPI logic, dashboard layout, validation and documentation.",
    duration: "Self-directed portfolio build completed over a short project cycle.",
    outcome: ["A single screen answers revenue, profit, volume and margin questions without rebuilding pivots.", "Brand and retailer rankings make contribution gaps immediately visible.", "Monthly margin trend gives a clear starting point for seasonality questions."],
    domain: "Retail & FMCG", projectType: "Executive dashboard", kpiFocus: ["Revenue", "Profit", "Profit margin", "Units sold"],
    nextSteps: ["Add year and source-system fields so the reporting period can be stated explicitly.", "Break the regional chart down by state to resolve the identical $8.2M labels.", "Introduce prior-period comparison for growth and variance analysis."],
  },
  {
    title: "Sales Analysis Dashboard",
    eyebrow: "Commercial performance analysis",
    summary: "A sales reporting view designed to compare revenue across markets, models, stores, weekdays and lines of business without rebuilding reports manually.",
    image: salesAnalysisDashboard.url,
    question: "Which markets, product models, stores and day categories contribute most to sales, and how can decision-makers compare them quickly?",
    scope: "Portfolio dashboard built from a structured sales dataset. It demonstrates multidimensional sales analysis; the source screenshot does not provide a named client, reporting year or independently verified row count.",
    preparation: ["Cleaned category labels and standardized sales fields.", "Checked blanks and duplicate records before aggregation.", "Created lookup-ready tables and protected calculation areas."],
    analysis: ["Grouped revenue by market, model, store and day category.", "Used pivot tables and filters to compare dimensions interactively.", "Connected summary charts so one selection updates the full reporting view."],
    features: ["Market comparison", "Model-level performance", "Store ranking", "Weekday analysis", "Line-of-business filters"],
    kpis: [
      { value: "₦8bn", label: "Total revenue", definition: "Sum of revenue for the records in the current dashboard selection (Line of Business = Parts).", calculation: "SUM(Revenue) for the filtered records.", timeframe: "Trade years 2014–2015 in the dataset.", source: "Dashboard KPI card (Nigeria sales dataset)." },
      { value: "494K", label: "Units sold", definition: "Total units sold in the current selection.", calculation: "SUM(Units Sold).", timeframe: "Trade years 2014–2015.", source: "Dashboard KPI card." },
      { value: "35.54", label: "Average units per sale", definition: "Average units recorded per transaction line.", calculation: "AVERAGE(Units Sold).", timeframe: "Trade years 2014–2015.", source: "Dashboard KPI card." },
      { value: "₦3.7bn", label: "Top model (3002P)", definition: "Revenue from the best-selling model, roughly 46% of the selection's revenue.", calculation: "SUM(Revenue) where Model = 3002P.", timeframe: "Trade years 2014–2015.", source: "Revenue by Model chart." },
    ],
    insights: ["Model 3002P generates about ₦3.7bn — nearly half of revenue and almost 3× the next model (3002C, ₦1.3bn).", "Ekiti is the leading market at ₦0.81bn, ahead of Abia (₦0.63bn) and Bayelsa (₦0.47bn); Ekiti South-West is also the top store (₦0.23bn).", "Workdays drive almost all revenue (₦2.6bn shown) while public holidays contribute only ~₦0.1bn, so promotions and staffing should target weekdays."],
    validation: ["Compared chart totals with underlying pivot totals.", "Reviewed formulas for common spreadsheet error values.", "Protected formula cells while keeping intended filters available."],
    limitations: ["Figures reflect the Parts line-of-business selection shown in the dashboard; other lines will change totals.", "Values are rounded to the dashboard's display precision (₦bn); this is a practice dataset, not a named client."],
    tools: ["Microsoft Excel", "Pivot Tables", "XLOOKUP", "INDEX-MATCH", "Data Validation", "Dynamic Charts"],
    audience: "Sales leads and store managers comparing performance across markets, models and weekdays.",
    role: "Sole analyst: data cleaning, dimension modelling, chart design and formula validation.",
    duration: "Portfolio build; refreshed as the underlying sales table is updated.",
    outcome: ["Revealed that one model (3002P) carries ~46% of ₦8bn revenue — a concentration risk worth managing.", "Identified Ekiti as the top market and Ekiti South-West as the top store for targeted follow-up.", "Showed weekday trading dominates revenue, guiding when to focus sales effort."],
    domain: "Sales & Distribution", projectType: "Interactive report", kpiFocus: ["Revenue", "Store performance", "Data quality"],
    nextSteps: ["Add period-over-period comparison for each dimension.", "Layer target vs. actual bars so gaps are visible without mental arithmetic.", "Move the underlying table to a SQL source for larger volumes."],
  },
  {
    title: "Multi-Dimensional Analysis Dashboard",
    eyebrow: "Reporting workflow redesign",
    summary: "A filterable Excel dashboard that turns a large, messy table into structured summaries for faster recurring analysis and clearer business reporting.",
    image: multiDimensionalDashboard.url,
    question: "How can a recurring manual report be transformed into a reliable, reusable dashboard that supports quick comparisons across business dimensions?",
    scope: "Portfolio case study based on 5,000+ source rows. It focuses on the full analysis workflow: cleaning, modelling, lookup logic, visualization, protection and validation.",
    preparation: ["Removed duplicate records and handled missing values.", "Standardized date, category and numeric formats.", "Built lookup tables and applied data validation to controlled inputs."],
    analysis: ["Created pivot tables to summarize large record sets.", "Used SUMIF, VLOOKUP, XLOOKUP, INDEX-MATCH and nested IF logic where appropriate.", "Designed slicer-driven charts for repeatable comparisons."],
    features: ["Interactive slicers", "Linked summary tables", "Dynamic charts", "Protected formulas", "Controlled user-input cells"],
    kpis: [
      { value: "5,000+", label: "Rows processed", definition: "Source records taken through cleaning, structuring and dashboard modelling.", calculation: "Count of rows in the project source dataset before summarized reporting.", timeframe: "One complete dashboard build dataset.", source: "Portfolio workbook source table." },
      { value: "~40%", label: "Estimated reporting time saved", definition: "Estimated reduction in recurring report preparation after replacing manual copy-and-paste summaries.", calculation: "(Previous manual preparation time − dashboard-assisted time) ÷ previous manual time × 100.", timeframe: "Per weekly or monthly reporting cycle in the documented workflow scenario.", source: "Portfolio workflow comparison; an estimate, not a measured client SLA." },
      { value: "100%", label: "Formula validation pass", definition: "Checked calculation cells returned expected values and no spreadsheet errors at final review.", calculation: "Passed formula checks ÷ all formula checks performed × 100.", timeframe: "Final workbook quality check before portfolio presentation.", source: "Project validation checklist; dependent on complete and correctly formatted source inputs." },
    ],
    insights: ["Reusable pivot summaries shorten the path from raw records to management reporting.", "Controlled labels and lookup tables make category comparisons more consistent.", "Protected formulas reduce accidental changes while leaving filters usable."],
    validation: ["Checked duplicate removal and blank handling.", "Reconciled pivot totals with cleaned source totals.", "Tested lookup results, filter behavior and protected ranges."],
    limitations: ["The 40% figure is a workflow estimate for this portfolio scenario, not a client-verified benchmark.", "Formula accuracy depends on complete, valid source records and maintained lookup tables."],
    tools: ["Microsoft Excel", "SUMIF", "VLOOKUP", "XLOOKUP", "INDEX-MATCH", "Nested IF", "Pivot Tables", "Slicers", "Power BI (visual exploration)"],
    audience: "Report owners who repeat the same manual summary every reporting cycle.",
    role: "Sole analyst: end-to-end cleaning, modelling, dashboard build, protection and documentation.",
    duration: "One full build cycle covering 5,000+ source rows, plus validation.",
    outcome: ["A messy 5,000+ row table became a reusable, filter-driven reporting dashboard.", "Recurring preparation time was cut by an estimated 40% in this workflow scenario.", "Protected formulas keep the workbook safe for non-technical users."],
    domain: "Operations & Reporting", projectType: "Reporting workflow redesign", kpiFocus: ["Time saved", "Data quality", "Volume processed"],
    nextSteps: ["Automate the refresh step so new records flow in without manual pasting.", "Rebuild the same model in Power BI for wider sharing.", "Add documented data-dictionary notes alongside each summary table."],
    gallery: [
      { src: analyticsDashboard.url, title: "Beverage Analytics View", desc: "Additional brand, retailer, regional and monthly analysis view." },
      { src: multiDimensionalDashboard.url, title: "Multi-Dimensional Dashboard", desc: "Primary filterable reporting dashboard." },
    ],
  },
];

const PROJECT_FOLDER_URL =
  "https://drive.google.com/drive/folders/13jv-8yKM0CAEFk1j_NHDVQF1ijFOEAZ8?usp=sharing";

type Walkthrough = {
  id: string;
  title: string;
  file: string;
  project: string | null;
  thumb?: string;
};

const walkthroughs: Walkthrough[] = [
  {
    id: "1TUPCrW2L1qPQGNULu3yBRpUI_9w6ye30",
    title: "Beverage dashboard walkthrough",
    file: "Beverage dashboard.mp4",
    project: "Beverage Sales Performance Dashboard",
    thumb: beverageDashboard.url,
  },
  {
    id: "1TgJT3cBpnZZ5tZS0YTkji5sSxfqKIW4t",
    title: "US Beverage Performance Dashboard walkthrough",
    file: "US Beverage Performance Dashboard",
    project: "Beverage Sales Performance Dashboard",
    thumb: analyticsDashboard.url,
  },
  {
    id: "1GelAnW6SEtLg2EamxiCuyIvT1up8drra",
    title: "Nigeria sales performance walkthrough",
    file: "Nigeria sales performance dash board.mp4",
    project: "Sales Analysis Dashboard",
    thumb: salesAnalysisDashboard.url,
  },
  {
    id: "1ICqKTUIzNzYJ67H1dR0El9OehXDpyG7Q",
    title: "Excel pivot-table reporting walkthrough",
    file: "Excel Sales Dashboard {pivot tabe}.mp4",
    project: null,
  },
];

const skills = [
  { icon: Database, label: "Data Preparation", items: ["Duplicate removal", "Missing-value review", "Format standardization", "Data validation"] },
  { icon: FileSpreadsheet, label: "Excel Analysis", items: ["SUMIF", "VLOOKUP & XLOOKUP", "INDEX-MATCH", "Nested IF logic"] },
  { icon: BarChart3, label: "Dashboarding", items: ["Pivot tables", "Slicers & filters", "Dynamic charts", "KPI scorecards"] },
  { icon: ShieldCheck, label: "Quality Control", items: ["Total reconciliation", "Formula error checks", "Protected cells", "Assumption notes"] },
];

const toolkit = [
  { logo: "microsoftexcel" as LogoKey, label: "Microsoft Excel", detail: "Cleaning, formulas, pivots and dashboards — used in every case study" },
  { logo: "powerbi" as LogoKey, label: "Power BI", detail: "Visual exploration and interactive reporting" },
  { logo: "openai" as LogoKey, label: "ChatGPT", detail: "Formula review and documentation support" },
];

type Certificate = { issuer: string; title: string; detail: string; status?: "In view"; issued?: string; credentialId?: string; verificationUrl?: string; documentUrl?: string };

const certifications: Certificate[] = [
  { issuer: "Tech in Yoruba", title: "Data Analytics", detail: "Cohort 2 training, April 25–July 25, 2026. Final grade A; overall score 88.67%.", issued: "August 27, 2026", credentialId: "TIYC-2026-793651", verificationUrl: "https://eportal.techinyoruba.org/verify-certificate?id=TIYC-2026-793651", documentUrl: techYorubaCertificate.url },
  { issuer: "Be10x", title: "Data Engineering", detail: "AI Career Accelerator Program: pipeline architecture, ETL/ELT, API ingestion, data warehousing and Python/Pandas.", issued: "October 17, 2026", verificationUrl: "https://app.aicareeraccelerator.in/certificate/6Kv6zg7AtNg2WtI", documentUrl: dataEngineeringCertificate.url },
  { issuer: "Be10x", title: "Data Analytics Using AI", detail: "Certificate of completion for the full Data Analytics Using AI course.", issued: "December 21, 2026", verificationUrl: "https://app.aicareeraccelerator.in/certificate/PUhnBIRsN3RqC2i", documentUrl: aiAnalyticsCertificate.url },
  { issuer: "University of Ibadan", title: "B.Sc. Economics", detail: "Second Class Honours (Lower Division). Awarded under the name Aliu Rashidat Bukola, as printed on the degree certificate.", issued: "December 11, 2015", documentUrl: universityCertificate.url },
  { issuer: "Microsoft", title: "Power BI Data Analyst Associate (PL-300)", status: "In view", detail: "Data modelling, DAX, visual reports and dashboards in Power BI." },
  { issuer: "Microsoft", title: "MOS: Excel Associate (MO-200)", status: "In view", detail: "Core Excel skills: formulas, tables, charts and data management." },
  { issuer: "Microsoft", title: "MOS: PowerPoint Associate (MO-310)", status: "In view", detail: "Building clear, professional presentations for reporting." },
  { issuer: "Course certificate", title: "Basic to Advanced Tableau", status: "In view", detail: "Connecting data, building visualisations and Tableau dashboards." },
  { issuer: "Course certificate", title: "Basic to Advanced – Power BI Dashboard Mastery", status: "In view", detail: "End-to-end Power BI dashboard design and storytelling." },
  { issuer: "Course certificate", title: "Intermediate to Advanced – Excel Mastery", status: "In view", detail: "Advanced formulas, lookups, pivots and dashboard automation." },
  { issuer: "Course certificate", title: "Basic to Intermediate Excel", status: "In view", detail: "Spreadsheet foundations, functions and data organisation." },
  { issuer: "Course certificate", title: "Python for All", status: "In view", detail: "Python fundamentals for working with data." },
  { issuer: "Course certificate", title: "Python Programming – AI-Powered Implementation", status: "In view", detail: "Applying Python with AI tools to automate analysis tasks." },
  { issuer: "Course certificate", title: "Basic to Advanced – PowerPoint Mastery", status: "In view", detail: "Presenting insights with structured, visual slide decks." },
  { issuer: "Be10x", title: "Data Analytics", detail: "Data preparation, analysis, interpretation and business reporting." },
  { issuer: "Be10x", title: "Microsoft Excel", status: "In view", detail: "Spreadsheet analysis, formulas, data organization and reporting." },
  { issuer: "Be10x", title: "AI Automation", detail: "Practical use of AI and automation to improve digital workflows." },
];

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [{ href: "#about", label: "About" }, { href: "#projects", label: "Case studies" }, { href: "#videos", label: "Videos" }, { href: "#process", label: "Process" }, { href: "#skills", label: "Skills" }, { href: "#toolkit", label: "Tools" }, { href: "#certifications", label: "Certificates" }, { href: "#book", label: "My book" }];
  return <header className="sticky top-0 z-50 backdrop-blur-md bg-background/90 border-b border-border/60"><nav className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between"><a href="#top" className="font-display text-lg font-semibold">Rashidat Yusuf<span className="text-accent">.</span></a><ul className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">{links.map((l)=><li key={l.href}><a href={l.href} className="hover:text-foreground transition-smooth">{l.label}</a></li>)}</ul><BookingButton location="nav_desktop" className="hidden md:inline-flex items-center gap-2 rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium">Discuss a dashboard <ArrowRight className="h-4 w-4" /></BookingButton><button type="button" className="md:hidden p-2" onClick={()=>setOpen(!open)} aria-label="Menu">{open?<X className="h-5 w-5"/>:<Menu className="h-5 w-5"/>}</button></nav>{open&&<div className="md:hidden border-t border-border bg-background"><ul className="px-5 py-4 space-y-3">{links.map((l)=><li key={l.href}><a onClick={()=>setOpen(false)} href={l.href} className="block py-1 text-sm">{l.label}</a></li>)}<li><BookingButton location="nav_mobile" className="w-full rounded-md bg-foreground text-background px-4 py-2.5 text-sm font-medium">Discuss a dashboard</BookingButton></li></ul></div>}</header>;
}

function Hero() {
  return <section id="top" className="relative bg-hero overflow-hidden"><div className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-20 sm:pt-20 sm:pb-24 grid lg:grid-cols-12 gap-10 items-center"><div className="lg:col-span-7 animate-fade-up"><div className="inline-flex items-center gap-2 border border-border bg-card px-3 py-1 text-xs text-muted-foreground"><span className="h-2 w-2 rounded-full bg-accent"/>Available for data analyst roles and dashboard projects</div><p className="mt-6 text-sm font-semibold text-primary">RASHIDAT OLUWABUKOLA YUSUF · DATA ANALYST</p><h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] font-semibold">Turning raw data into <span className="italic text-primary">clear business decisions.</span></h1><p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-2xl">I clean, analyze and visualize business data in Excel, building interactive dashboards that make revenue, profit, performance and trends easier to understand.</p><div className="mt-8 flex flex-wrap gap-3"><a href="#projects" onClick={()=>trackEvent("cta_click",{cta:"view_projects",location:"hero"})} className="inline-flex items-center gap-2 rounded-md bg-accent-gradient text-accent-foreground px-6 py-3 text-sm font-medium shadow-glow">Explore case studies <ArrowRight className="h-4 w-4"/></a><a href={dataAnalystCv.url} download="Rashidat-Oluwabukola-Yusuf-CV.pdf" onClick={()=>trackDownload()} className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-6 py-3 text-sm font-medium hover:bg-secondary transition-smooth">Download CV <Download className="h-4 w-4"/></a></div><dl className="mt-10 grid grid-cols-3 gap-4 max-w-lg"><div><dt className="font-display text-2xl text-primary">3</dt><dd className="text-xs text-muted-foreground mt-1">dashboard case studies</dd></div><div><dt className="font-display text-2xl text-primary">5,000+</dt><dd className="text-xs text-muted-foreground mt-1">rows processed</dd></div><div><dt className="font-display text-2xl text-primary">Excel</dt><dd className="text-xs text-muted-foreground mt-1">analysis & reporting</dd></div></dl></div><div className="lg:col-span-5 animate-fade-in"><div className="relative"><div className="absolute -inset-5 bg-warm rounded-lg rotate-[-2deg] opacity-70"/><img src={heroPortrait} alt="Rashidat Oluwabukola Yusuf, data analyst specializing in Excel dashboards" width={1024} height={1280} loading="eager" decoding="async" fetchPriority="high" sizes="(min-width: 1024px) 40vw, 100vw" className="relative rounded-lg shadow-soft w-full h-auto object-cover"/><div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-md px-4 py-3 shadow-soft hidden sm:flex items-center gap-3"><LineChart className="h-5 w-5 text-accent"/><div className="text-xs"><div className="font-medium">Excel · KPIs · Dashboards</div><div className="text-muted-foreground">Evidence-led reporting</div></div></div></div></div></div></section>;
}

function trackDownload() {
  const params = new URLSearchParams(window.location.search); const referrer=document.referrer; let host="direct";
  try { if(referrer) host=new URL(referrer).hostname; } catch { host="direct"; }
  const meta={location:"hero",file:"Rashidat-Oluwabukola-Yusuf-CV.pdf",source:params.get("utm_source")??host,referrer:referrer||"direct",utm_source:params.get("utm_source")??undefined,utm_medium:params.get("utm_medium")??undefined,utm_campaign:params.get("utm_campaign")??undefined,landing_path:window.location.pathname};
  trackEvent("cta_click",{cta:"download_cv",...meta}); trackEvent("download_cv",meta);
}

function About() {
  return <section id="about" className="py-20 sm:py-24"><div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-12 gap-12"><div className="lg:col-span-4"><p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Profile</p><h2 className="mt-3 font-display text-3xl sm:text-4xl">An analyst focused on accuracy, clarity and useful answers.</h2></div><div className="lg:col-span-8 space-y-5 text-muted-foreground leading-relaxed"><p className="text-foreground text-lg">I am a Dubai-based data analyst with hands-on experience in data preparation, Excel analysis, dashboard development and business reporting, supported by a background in financial data analysis.</p><p>I have secured an internship at <span className="text-foreground font-medium">LogicVeda Technologies</span> starting in January 2027 and scheduled to run until March 2027.</p><p>From April to November 2026, I worked as a Data Analysis Intern at <span className="text-foreground font-medium">Upskill Digital Technologies</span>, preparing and structuring datasets, building interactive Excel dashboards and defining KPIs for practical analytics projects.</p><p>Previously, I worked remotely as a Financial Data Analyst at <span className="text-foreground font-medium">Bee Global Explore</span> from February 2024 to July 2026. I analysed revenue, costs and performance across reporting periods, built Excel dashboards for regular financial reporting, reconciled figures against source data and flagged variances for review.</p><p>My workflow combines data cleaning, pivot tables, slicers, dynamic charts and lookup logic using SUMIF, VLOOKUP, XLOOKUP, INDEX-MATCH and nested IF. I check formulas, filters and data quality, and reconcile dashboard totals before sharing reports. My CV also includes Power BI and SQL and Python/Pandas fundamentals.</p><p>I hold a B.Sc. in Economics and continue developing my analytical skills. Microsoft Power BI Data Analyst Associate (PL-300) and Microsoft Office Specialist: Excel Associate (MO-200) are <span className="font-medium text-foreground">In view</span> — not completed certifications.</p><ul className="grid sm:grid-cols-2 gap-3 pt-2">{["B.Sc. Economics","Microsoft PL-300 & MO-200 — In view","Intern — LogicVeda Technologies (January–March 2027; scheduled)","Data Analysis Intern — Upskill Digital Technologies (April–November 2026)","Financial Data Analyst — Bee Global Explore (February 2024–July 2026)","Excel formulas, pivot tables & slicers","Data cleaning & preparation","Financial reporting & reconciliation","KPI reporting & dashboard quality checks"].map((x)=><li key={x} className="flex items-center gap-2 text-sm text-foreground"><CheckCircle2 className="h-4 w-4 text-accent shrink-0"/>{x}</li>)}</ul></div></div></section>;
}

function KpiCard({ kpi }: { kpi: Kpi }) {
  return <div className="border border-border bg-secondary/30 p-4 rounded-md"><div className="flex items-start justify-between gap-3"><div><p className="font-display text-2xl text-primary">{kpi.value}</p><p className="mt-1 text-sm font-semibold">{kpi.label}</p></div><Tooltip><TooltipTrigger asChild><button type="button" aria-label={`Details for ${kpi.label}`} className="p-1 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"><Info className="h-4 w-4"/></button></TooltipTrigger><TooltipContent className="max-w-sm space-y-2"><p><strong>Definition:</strong> {kpi.definition}</p><p><strong>Calculation:</strong> {kpi.calculation}</p><p><strong>Timeframe:</strong> {kpi.timeframe}</p><p><strong>Source:</strong> {kpi.source}</p></TooltipContent></Tooltip></div><p className="mt-3 text-xs text-muted-foreground leading-relaxed">{kpi.definition}</p></div>;
}

function GalleryLightbox({ items }: { items: GalleryItem[] }) {
  const [open,setOpen]=useState(false); const [index,setIndex]=useState(0); const current=items[index];
  const go=(d:number)=>setIndex((i)=>(i+d+items.length)%items.length);
  return <div className="mt-6"><p className="text-xs uppercase tracking-[0.15em] text-muted-foreground font-medium mb-2">Related dashboard views</p><div className="grid grid-cols-2 gap-2">{items.map((g,i)=><button key={g.src} type="button" onClick={()=>{setIndex(i);setOpen(true);trackEvent("dashboard_view",{dashboard:g.title});}} className="relative aspect-[16/10] overflow-hidden rounded-md border border-border focus-visible:ring-2 focus-visible:ring-ring"><img src={g.src} alt={g.title} loading="lazy" className="w-full h-full object-cover"/></button>)}</div><Dialog open={open} onOpenChange={setOpen}><DialogContent onKeyDown={(e)=>{if(e.key==="ArrowRight")go(1);if(e.key==="ArrowLeft")go(-1);}} className="max-w-5xl p-0 overflow-hidden bg-card"><div className="p-4 border-b border-border pr-12"><DialogTitle>{current.title}</DialogTitle><DialogDescription>{current.desc} ({index+1} of {items.length})</DialogDescription></div><div className="relative"><img src={current.src} alt={current.title} className="w-full max-h-[75vh] object-contain"/>{items.length>1&&<><button type="button" onClick={()=>go(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 grid place-items-center rounded-full bg-background/90 border border-border"><ChevronLeft className="h-5 w-5"/></button><button type="button" onClick={()=>go(1)} aria-label="Next image" className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 grid place-items-center rounded-full bg-background/90 border border-border"><ChevronRight className="h-5 w-5"/></button></>}</div></DialogContent></Dialog></div>;
}

function MetaCell({ label, value }: { label:string; value:string }) {
  return <div className="min-w-0 rounded-md border border-border bg-secondary/30 p-3"><p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-muted-foreground">{label}</p><p className="mt-1 text-sm leading-relaxed break-words">{value}</p></div>;
}

function DetailList({ title, icon: Icon, items }: { title:string; icon: typeof Search; items:string[] }) {
  return <div><div className="flex items-center gap-2"><Icon className="h-4 w-4 text-accent"/><h4 className="text-xs uppercase tracking-[0.14em] font-semibold">{title}</h4></div><ul className="mt-3 space-y-2">{items.map((x)=><li key={x} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed"><CheckCircle2 className="h-3.5 w-3.5 text-accent mt-1 shrink-0"/>{x}</li>)}</ul></div>;
}

const uniq = (xs: string[]) => Array.from(new Set(xs)).sort((a, b) => a.localeCompare(b));
const FILTER_GROUPS = [
  { key: "tool" as const, label: "Tool", allLabel: "All tools", options: uniq(projects.flatMap((p) => p.tools)) },
  { key: "domain" as const, label: "Business domain", allLabel: "All domains", options: uniq(projects.map((p) => p.domain)) },
  { key: "kpi" as const, label: "KPI focus", allLabel: "All KPIs", options: uniq(projects.flatMap((p) => p.kpiFocus)) },
  { key: "type" as const, label: "Project type", allLabel: "All project types", options: uniq(projects.map((p) => p.projectType)) },
];

type Filters = { tool: string; domain: string; kpi: string; type: string };
const DEFAULT_FILTERS: Filters = { tool: "all", domain: "all", kpi: "all", type: "all" };
const TOOL_TO_FILTER: Record<string, string> = {
  "Microsoft Excel": "Microsoft Excel",
  "Power BI": "Power BI (visual exploration)",
  "SQL": "SQL (query practice)",
  "ChatGPT": "ChatGPT (formula review)",
};
const toolMatchCount = (label: string) => {
  const target = TOOL_TO_FILTER[label] ?? label;
  return projects.filter((p) => p.tools.includes(target)).length;
};

function GitHubProjects() {
  const monthlySalesUrl = "https://github.com/OluwabukolaYusuf/monthly-sales-performance-analysis";
  return <div className="mt-10 rounded-lg border border-border bg-secondary/30 p-5 sm:p-8" aria-labelledby="github-projects-heading">
    <div className="flex items-center gap-3"><Github className="h-6 w-6 shrink-0 text-primary" aria-hidden="true"/><h3 id="github-projects-heading" className="font-display text-2xl">Explore my projects on GitHub</h3></div>
    <p className="mt-3 text-sm text-muted-foreground">Review the analysis and project files behind my work. All links open in a new tab.</p>
    <div className="mt-6 grid gap-5 md:grid-cols-2">
      <article className="min-w-0 rounded-lg border border-border bg-card p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Python & Excel · Sample-data project</p>
        <h4 className="mt-3 font-display text-xl">Monthly Sales Performance Analysis</h4>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Six months of sales analysis, January to June, exploring revenue, expenses, profit and regional performance using Python, Pandas, Matplotlib and Excel.</p>
        <dl className="mt-5 grid grid-cols-2 gap-3">
          {[{label:"Revenue",value:"AED 106,000"},{label:"Expenses",value:"AED 43,500"},{label:"Profit",value:"AED 62,500"},{label:"Profit margin",value:"58.96%"}].map((metric)=><div key={metric.label} className="min-w-0 rounded-md bg-secondary/50 p-3"><dt className="text-xs text-muted-foreground">{metric.label}</dt><dd className="mt-1 text-sm font-semibold">{metric.value}</dd></div>)}
        </dl>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">June recorded the highest revenue and profit; Sharjah led regional profit at AED 26,000. Revenue fell about 22% from March to April.</p>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Figures are documented in the repository README and use practice data, not client results.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={monthlySalesUrl} target="_blank" rel="noopener noreferrer" onClick={()=>trackEvent("cta_click",{cta:"github_project",project:"monthly-sales-performance-analysis",location:"projects"})} className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">View Monthly Sales on GitHub<ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true"/></a>
          <a href={`${monthlySalesUrl}/blob/main/Monthly_Sales_Analysis.ipynb`} target="_blank" rel="noopener noreferrer" className="rounded-md border border-border px-3 py-2.5 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">View Python notebook</a>
          <a href={`${monthlySalesUrl}/blob/main/Monthly_Sales_Analysis.xlsx`} target="_blank" rel="noopener noreferrer" className="rounded-md border border-border px-3 py-2.5 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">View Excel workbook</a>
        </div>
      </article>
      <article className="min-w-0 rounded-lg border border-border bg-card p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">GitHub project</p>
        <h4 className="mt-3 font-display text-xl">NilgiriGreens Project</h4>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">A separate project repository shared for recruiters to explore.</p>
        <p className="mt-5 rounded-md border border-border bg-secondary/50 p-4 text-sm leading-relaxed text-muted-foreground">Public access pending: this repository currently returns “not found.” Project details will be added once its files are publicly available.</p>
        <a href="https://github.com/OluwabukolaYusuf/NilgiriGreens_Project" target="_blank" rel="noopener noreferrer" onClick={()=>trackEvent("cta_click",{cta:"github_project",project:"NilgiriGreens_Project",location:"projects"})} className="mt-5 inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Open NilgiriGreens on GitHub<ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true"/></a>
      </article>
    </div>
  </div>;
}

function Projects({ filters, onFilterChange }: { filters: Filters; onFilterChange: (next: Filters | ((f: Filters) => Filters)) => void }) {
  const setFilters = onFilterChange;
  const active = Object.values(filters).filter((v) => v !== "all").length;
  const filtered = projects.filter((p) =>
    (filters.tool === "all" || p.tools.includes(filters.tool)) &&
    (filters.domain === "all" || p.domain === filters.domain) &&
    (filters.kpi === "all" || p.kpiFocus.includes(filters.kpi)) &&
    (filters.type === "all" || p.projectType === filters.type));
  return <section id="projects" className="py-20 sm:py-24 bg-warm"><div className="mx-auto max-w-6xl px-5 sm:px-8"><div className="max-w-3xl"><p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Data analysis case studies</p><h2 className="mt-3 font-display text-3xl sm:text-4xl">Every dashboard, explained from question to insight.</h2><p className="mt-4 text-muted-foreground">Each project documents the problem, data source, tools, methodology, KPI logic, findings and measurable impact—not just the final chart.</p></div><GitHubProjects /><div className="mt-10 rounded-lg border border-border bg-card p-4 sm:p-5"><div className="flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-2"><Filter className="h-4 w-4 text-accent" aria-hidden="true"/><h3 className="text-xs uppercase tracking-[0.14em] font-semibold">Browse case studies</h3></div><p className="text-xs text-muted-foreground" role="status" aria-live="polite">{filtered.length} of {projects.length} case studies shown</p></div><div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">{FILTER_GROUPS.map((g)=><div key={g.key} className="min-w-0"><label htmlFor={`filter-${g.key}`} className="text-xs font-medium text-muted-foreground">{g.label}</label><select id={`filter-${g.key}`} value={filters[g.key]} onChange={(e)=>{const value=e.target.value;setFilters((f)=>({...f,[g.key]:value}));trackEvent("case_study_filter",{filter:g.key,value});}} className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"><option value="all">{g.allLabel}</option>{g.options.map((o)=><option key={o} value={o}>{o}</option>)}</select></div>)}</div>{active>0&&<button type="button" onClick={()=>setFilters({tool:"all",domain:"all",kpi:"all",type:"all"})} className="mt-4 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium hover:bg-muted transition-smooth">Clear {active} filter{active>1?"s":""}</button>}</div>{filtered.length===0&&<p className="mt-8 rounded-md border border-border bg-card p-6 text-sm text-muted-foreground">No case study matches this combination yet. Try clearing a filter.</p>}<div className="mt-12 space-y-10">{filtered.map((p,index)=><article key={p.title} className="bg-card border border-border rounded-lg overflow-hidden shadow-soft"><div className="grid lg:grid-cols-12"><div className="min-w-0 lg:col-span-5 bg-secondary/30 p-4 sm:p-6"><p className="text-xs uppercase tracking-[0.16em] text-accent font-semibold">Case study {String(index+1).padStart(2,"0")} · {p.eyebrow}</p><div className="mt-4 w-full"><img src={p.image} alt={`${p.title} dashboard`} loading={index===0?"eager":"lazy"} className="w-full aspect-[16/10] object-cover border border-border rounded-md"/></div><h3 className="mt-6 font-display text-2xl">{p.title}</h3><p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.summary}</p><div className="mt-4 flex flex-wrap gap-2" aria-label="Case study tags">{[p.domain,p.projectType,...p.kpiFocus].map((t)=><span key={t} className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-foreground">{t}</span>)}</div><div className="mt-3 flex flex-wrap gap-2" aria-label="Tools used">{p.tools.map((t)=><span key={t} className="border border-border bg-background px-2.5 py-1 text-xs text-muted-foreground rounded-sm">{t}</span>)}</div>{p.gallery&&<GalleryLightbox items={p.gallery}/>}</div><div className="min-w-0 lg:col-span-7 p-5 sm:p-8"><div className="border-l-2 border-primary pl-4"><p className="text-xs uppercase tracking-[0.14em] font-semibold text-primary">Business problem</p><p className="mt-2 text-sm leading-relaxed">{p.question}</p></div><div className="mt-6"><p className="text-xs uppercase tracking-[0.14em] font-semibold">Data sources & scope</p><p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.scope}</p></div><div className="mt-6 grid gap-3 sm:grid-cols-3"><MetaCell label="Audience" value={p.audience}/><MetaCell label="My role" value={p.role}/><MetaCell label="Scale & timeline" value={p.duration}/></div><div className="mt-7 grid sm:grid-cols-2 gap-7"><DetailList title="Data preparation" icon={Database} items={p.preparation}/><DetailList title="Methodology" icon={Search} items={p.analysis}/><DetailList title="Dashboard features" icon={Filter} items={p.features}/><DetailList title="Quality checks" icon={ClipboardCheck} items={p.validation}/></div><div className="mt-8"><p className="text-xs uppercase tracking-[0.14em] font-semibold">KPIs and exact definitions</p><div className="mt-3 grid sm:grid-cols-2 gap-3">{p.kpis.map((k)=><KpiCard key={k.label} kpi={k}/>)}</div></div><div className="mt-8 grid sm:grid-cols-2 gap-7"><DetailList title="Key findings" icon={TrendingUp} items={p.insights}/><DetailList title="Assumptions & limitations" icon={Info} items={p.limitations}/></div><div className="mt-8 grid sm:grid-cols-2 gap-7"><DetailList title="Measurable impact" icon={Target} items={p.outcome}/><DetailList title="Next iteration" icon={ArrowRight} items={p.nextSteps}/></div></div></div></article>)}</div></div></section>;
}

function ProjectVideos() {
  const [active, setActive] = useState<Walkthrough | null>(null);
  return <section id="videos" className="py-20 sm:py-24 bg-warm"><div className="mx-auto max-w-6xl px-5 sm:px-8"><div className="flex flex-wrap items-end justify-between gap-5"><div className="max-w-3xl"><p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Recorded walkthroughs</p><h2 className="mt-3 font-display text-3xl sm:text-4xl">See the dashboards in motion.</h2><p className="mt-4 text-muted-foreground">Screen recordings of the dashboards I built, stored in a public Google Drive folder. Play a video here, or open the folder to browse every file.</p></div><a href={PROJECT_FOLDER_URL} target="_blank" rel="noreferrer" onClick={()=>trackEvent("cta_click",{cta:"open_project_folder",location:"videos"})} className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-smooth hover:bg-primary/90"><FolderOpen className="h-4 w-4" aria-hidden="true"/>Open the project folder</a></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{walkthroughs.map((w)=>{
    const matches = w.project ? projects.filter((p)=>p.title===w.project).length : 0;
    return <button key={w.id} type="button" onClick={()=>{setActive(w);trackEvent("video_view",{video:w.file,source:"videos_section"});}} aria-label={`Play the ${w.title} video`} className="group min-w-0 rounded-md border border-border bg-card p-3 text-left transition-smooth hover:border-accent/60 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span className="relative block aspect-video w-full overflow-hidden rounded-sm bg-primary">{w.thumb?<img src={w.thumb} alt="" loading="lazy" className="h-full w-full object-cover"/>:<span className="absolute inset-x-0 top-2 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-primary-foreground/80">Excel · Pivot tables</span>}<span className="absolute inset-0 grid place-items-center bg-foreground/35 transition-smooth group-hover:bg-foreground/50"><span className="grid h-11 w-11 place-items-center rounded-full bg-background/95 shadow-soft"><Play className="h-4 w-4 translate-x-px text-primary" aria-hidden="true"/></span></span></span><span className="mt-3 block font-display text-base leading-snug">{w.title}</span><span className="mt-1 block truncate text-xs text-muted-foreground">{w.file}</span><span className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium ${matches>0?"bg-accent/10 text-accent":"bg-secondary text-muted-foreground"}`}>{w.project ?? "Excel · Pivot table reporting"}</span></button>;
  })}</div><p className="mt-4 text-xs text-muted-foreground">Videos play in an embedded Google Drive player. The folder also holds the dashboard screenshots shown in the case studies above.</p></div><Dialog open={!!active} onOpenChange={(v)=>{ if(!v) setActive(null); }}><DialogContent className="max-w-3xl"><DialogHeader><DialogTitle>{active?.title}</DialogTitle><DialogDescription>{active?.project ? `Recorded walkthrough of the ${active.project}.` : "Recorded walkthrough of a sales dashboard built with pivot tables in Excel."}</DialogDescription></DialogHeader>{active&&<div className="aspect-video w-full overflow-hidden rounded-md border border-border bg-black"><iframe key={active.id} title={`${active.title} video`} src={`https://drive.google.com/file/d/${active.id}/preview`} allow="autoplay; fullscreen" allowFullScreen className="h-full w-full"/></div>}<div className="flex flex-wrap items-center justify-between gap-3 pt-1"><p className="min-w-0 flex-1 truncate text-xs text-muted-foreground">File: {active?.file}</p><div className="flex flex-wrap gap-2">{active&&<a href={`https://drive.google.com/file/d/${active.id}/view`} target="_blank" rel="noreferrer" onClick={()=>trackEvent("cta_click",{cta:"open_video_drive",location:"videos_dialog"})} className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-xs font-medium transition-smooth hover:bg-muted"><ExternalLink className="h-3.5 w-3.5" aria-hidden="true"/>Open in Google Drive</a>}<a href={PROJECT_FOLDER_URL} target="_blank" rel="noreferrer" onClick={()=>trackEvent("cta_click",{cta:"open_project_folder",location:"videos_dialog"})} className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-smooth hover:bg-primary/90"><FolderOpen className="h-3.5 w-3.5" aria-hidden="true"/>Project folder</a></div></div></DialogContent></Dialog></section>;
}

function Process() {
  const steps=[{icon:Target,n:"01",title:"Define",text:"Clarify the business question, reporting audience, grain, timeframe and success measures."},{icon:Database,n:"02",title:"Prepare",text:"Remove duplicates, review missing values, standardize formats and structure analysis-ready tables."},{icon:Search,n:"03",title:"Analyze",text:"Calculate measures, compare dimensions, investigate patterns and document assumptions."},{icon:BarChart3,n:"04",title:"Visualize",text:"Build focused scorecards, comparisons, trends and filters around real decision needs."},{icon:ShieldCheck,n:"05",title:"Validate",text:"Reconcile totals, test filters, check formulas and protect calculation cells before delivery."}];
  return <section id="process" className="py-20 sm:py-24"><div className="mx-auto max-w-6xl px-5 sm:px-8"><p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Analytical process</p><h2 className="mt-3 font-display text-3xl sm:text-4xl max-w-2xl">A repeatable path from spreadsheet to decision.</h2><div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-border border border-border">{steps.map((s)=><div key={s.n} className="bg-card p-5"><span className="text-xs text-muted-foreground">{s.n}</span><s.icon className="mt-8 h-5 w-5 text-primary"/><h3 className="mt-4 font-display text-xl">{s.title}</h3><p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.text}</p></div>)}</div></div></section>;
}

function Skills() {
  return <section id="skills" className="py-20 sm:py-24 bg-secondary/40"><div className="mx-auto max-w-6xl px-5 sm:px-8"><p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Skills & tools</p><h2 className="mt-3 font-display text-3xl sm:text-4xl">Focused on practical Excel analysis.</h2><div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{skills.map((g)=><div key={g.label} className="border border-border bg-card p-6 rounded-md"><g.icon className="h-5 w-5 text-primary"/><h3 className="mt-4 font-display text-lg">{g.label}</h3><ul className="mt-4 space-y-2">{g.items.map((i)=><li key={i} className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-accent"/>{i}</li>)}</ul></div>)}</div></div></section>;
}

function ToolLogoMark({ logo, icon }: { logo?: LogoKey; icon?: typeof Table }) {
  const Mark = icon;
  return (
    <div aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-border bg-background">
      {logo ? (
        <svg viewBox="0 0 24 24" fill={LOGOS[logo].color} className="h-6 w-6"><path d={LOGOS[logo].d} /></svg>
      ) : Mark ? (
        <Mark className="h-5 w-5 text-primary" />
      ) : null}
    </div>
  );
}

function Toolkit({ onSelectTool, note }: { onSelectTool: (label: string) => void; note: string | null }) {
  return <section id="toolkit" className="py-20 sm:py-24"><div className="mx-auto max-w-6xl px-5 sm:px-8"><p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Tools I use</p><h2 className="mt-3 font-display text-3xl sm:text-4xl max-w-2xl">The tools behind my case studies.</h2><p className="mt-4 max-w-2xl text-muted-foreground">Only tools demonstrated in the projects below: Excel for every dashboard, Power BI for visual exploration, and ChatGPT for formula review.</p><div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">{toolkit.map((tool)=>{
    const matches = toolMatchCount(tool.label);
    return <button key={tool.label} type="button" onClick={()=>onSelectTool(tool.label)} aria-label={`Show the case studies that use ${tool.label}`} className="group min-w-0 rounded-md border border-border bg-card p-4 sm:p-5 text-left transition-smooth hover:border-accent/60 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><div className="flex items-start justify-between gap-2"><ToolLogoMark logo={"logo" in tool ? tool.logo : undefined} icon={undefined} /><span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${matches>0?"bg-accent/10 text-accent":"bg-secondary text-muted-foreground"}`}>{matches>0?`${matches} case stud${matches===1?"y":"ies"}`:"No case study yet"}</span></div><h3 className="mt-3 font-display text-base sm:text-lg break-words transition-smooth group-hover:text-primary">{tool.label}</h3><p className="mt-1 text-xs sm:text-sm leading-relaxed text-muted-foreground">{tool.detail}</p><span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-accent">View case studies <ArrowRight className="h-3 w-3" aria-hidden="true" /></span></button>;
  })}</div><p role="status" aria-live="polite" className="mt-4 min-h-5 text-xs font-medium text-accent">{note}</p><p className="mt-2 text-xs text-muted-foreground">AI tools support drafting, formula checks and documentation; all figures and logic are reviewed manually before publishing.</p></div></section>;
}

function Certifications() {
  return <section id="certifications" className="bg-secondary/40 py-20 sm:py-24"><div className="mx-auto max-w-6xl px-5 sm:px-8"><p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Professional development</p><h2 className="mt-3 max-w-2xl font-display text-3xl sm:text-4xl">Certifications that support my analytical practice.</h2><div className="mt-10 grid gap-4 sm:grid-cols-2">{certifications.map((certificate)=><article key={`${certificate.issuer}-${certificate.title}`} className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-md border border-border bg-card p-5"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-secondary"><Award className="h-5 w-5 text-primary" aria-hidden="true"/></div><div className="min-w-0"><p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{certificate.issuer}</p><h3 className="mt-1 font-display text-xl break-words">{certificate.title}</h3>{certificate.status && <p className="mt-2 text-xs font-semibold text-accent">{certificate.status} — not yet certified</p>}<p className="mt-2 text-sm leading-relaxed text-muted-foreground">{certificate.detail}</p>{certificate.issued && <p className="mt-3 text-xs text-muted-foreground">Issued: {certificate.issued}</p>}{certificate.credentialId && <p className="mt-1 text-xs text-muted-foreground break-words">Credential ID: {certificate.credentialId}</p>}<div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">{certificate.verificationUrl && <a href={certificate.verificationUrl} target="_blank" rel="noopener noreferrer" aria-label={`Verify certificate: ${certificate.title} — ${certificate.issuer} (opens in a new tab)`} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={()=>trackEvent("cta_click",{cta:"verify_certificate",location:"certifications",certificate:certificate.title})}>Verify certificate <ExternalLink className="h-4 w-4" aria-hidden="true"/></a>}{certificate.documentUrl && <a href={certificate.documentUrl} target="_blank" rel="noopener noreferrer" aria-label={`View certificate PDF: ${certificate.title} — ${certificate.issuer} (opens in a new tab)`} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">View certificate PDF <ExternalLink className="h-4 w-4" aria-hidden="true"/></a>}</div>{!certificate.status && !certificate.documentUrl && !certificate.verificationUrl && <p className="mt-3 text-xs text-muted-foreground">Certificate evidence and verification link not yet provided.</p>}{certificate.documentUrl && !certificate.verificationUrl && <p className="mt-2 text-xs text-muted-foreground">Supporting certificate provided; no public issuer verification link supplied.</p>}</div></article>)}</div><p className="mt-6 text-sm text-muted-foreground">“Verify certificate” opens the issuer link printed on the certificate. PDF links show the supplied documents, not independent issuer verification.</p></div></section>;
}

function MidCTA() {
  return <section className="py-16"><div className="mx-auto max-w-6xl px-5 sm:px-8"><div className="rounded-lg bg-primary text-primary-foreground p-8 sm:p-12 grid lg:grid-cols-3 gap-6 items-center"><div className="lg:col-span-2"><h3 className="font-display text-2xl sm:text-3xl">Need a clearer view of your data?</h3><p className="mt-2 text-primary-foreground/80 max-w-xl">Available for Excel dashboard projects, reporting support and remote data analyst opportunities.</p></div><div className="flex flex-wrap gap-3 lg:justify-end"><BookingButton location="mid_cta" className="inline-flex items-center gap-2 rounded-md bg-accent-gradient px-5 py-3 text-sm font-medium"><Calendar className="h-4 w-4"/>Discuss your data</BookingButton><a href="#contact" onClick={()=>trackEvent("cta_click",{cta:"contact",location:"mid_cta"})} className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/30 px-5 py-3 text-sm font-medium">Send a brief</a></div></div></div></section>;
}

const SERVICE_OPTIONS = [
  "Excel dashboard design",
  "Data cleaning and preparation",
  "KPI reporting and visualization",
  "Spreadsheet review and quality checks",
  "Data analyst role or contract",
] as const;

type ContactErrors = Partial<Record<"name" | "email" | "company" | "service" | "preferredDate" | "message" | "form", string>>;

function Book() {
  const points = [
    "Written in plain, supportive language for parents, caregivers and educators",
    "Explains what ADHD is, common signs in children, and how it affects learning and daily life",
    "Shares practical strategies for routines, focus, emotional regulation and positive support at home and in the classroom",
    "Draws on my years of hands-on experience working with special needs children",
  ];
  return (
    <section id="book" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5">
          <div className="relative">
            <img src={bookIllustration} alt="Illustration of an open book with colorful shapes and puzzle pieces rising from its pages" width={1216} height={832} loading="lazy" className="w-full rounded-lg border border-border shadow-soft" />
            <img src={bookCover.url} alt="Cover of the book ADHD in Teens by Rashidat Oluwabukola Yusuf" loading="lazy" className="absolute -bottom-6 -right-4 w-28 sm:w-36 rounded-md border border-border shadow-soft rotate-3" />
          </div>
        </div>
        <div className="lg:col-span-7">
          <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Published book</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">ADHD in Teens — a practical guide I wrote and published on Amazon KDP.</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">Before moving deeper into data analysis, I spent years supporting special needs children as an educator and caregiver. That experience became <span className="text-foreground font-medium">ADHD in Teens</span>: a self-published book, written and sold through Amazon Kindle Direct Publishing, that helps families and teachers understand ADHD and support children with patience and structure.</p>
          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-foreground">
                <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://www.amazon.com/dp/B0H2Q6DR1B" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("cta_click", { cta: "view_book_amazon", location: "book" })} className="inline-flex items-center gap-2 rounded-md bg-accent-gradient text-accent-foreground px-6 py-3 text-sm font-medium shadow-glow">
              View on Amazon <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">Self-published via Amazon Kindle Direct Publishing (KDP). Available worldwide on Amazon.</p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const submit = useServerFn(submitContact);
  const renderedAtRef = useRef<number>(Date.now());
  const [values, setValues] = useState({
    name: "",
    email: "",
    company: "",
    service: SERVICE_OPTIONS[0] as (typeof SERVICE_OPTIONS)[number],
    preferredDate: "",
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
    if (values.preferredDate) {
      const chosen = new Date(`${values.preferredDate}T00:00:00`);
      const today = new Date(); today.setHours(0, 0, 0, 0);
      if (Number.isNaN(chosen.getTime())) next.preferredDate = "Please choose a valid date";
      else if (chosen < today) next.preferredDate = "Please choose today or a future date";
    }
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
          preferredDate: values.preferredDate,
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
            Whether you're hiring a data analyst or need a dashboard, reporting support or spreadsheet review, share the dataset context and the decision you need to make.
          </p>
          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-accent" /><a href="mailto:Biofadoju@gmail.com" className="hover:text-foreground transition-smooth">Biofadoju@gmail.com</a></li>
            <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-accent" /><span>Open to remote roles worldwide</span></li>
            <li className="flex items-center gap-3"><BarChart3 className="h-4 w-4 text-accent" /><span>Excel dashboards, KPI reports & data cleaning</span></li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookingButton location="contact" className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-3 text-sm font-medium">
              <Calendar className="h-4 w-4" /> Discuss a data project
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
              I've got your note and will reply to <span className="text-foreground font-medium">{values.email}</span> within 24 hours about <span className="text-foreground font-medium">{values.service}</span>.
              {values.preferredDate && <> I'll aim for your preferred date, <span className="text-foreground font-medium">{values.preferredDate}</span>.</>} In the meantime, feel free to book a call.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <BookingButton location="contact_success" className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-3 text-sm font-medium">
                <Calendar className="h-4 w-4" /> Discuss a data project
              </BookingButton>
              <button
                type="button"
                onClick={() => {
                  setValues({ name: "", email: "", company: "", service: SERVICE_OPTIONS[0], preferredDate: "", message: "", website: "" });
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
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="preferredDate" className="text-xs font-medium text-muted-foreground">Preferred date <span className="text-muted-foreground/60">(optional)</span></label>
                <input
                  id="preferredDate"
                  type="date"
                  value={values.preferredDate}
                  min={new Date().toISOString().slice(0, 10)}
                  onChange={(e) => setValues((s) => ({ ...s, preferredDate: e.target.value }))}
                  aria-invalid={!!errors.preferredDate}
                  aria-describedby={errors.preferredDate ? "preferredDate-error" : undefined}
                  className={`mt-2 w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring ${errors.preferredDate ? "border-destructive" : "border-input"}`}
                />
                {errors.preferredDate && (
                  <p id="preferredDate-error" className="mt-1.5 text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" /> {errors.preferredDate}
                  </p>
                )}
              </div>
              <div className="flex items-end">
                <p className="text-xs text-muted-foreground">Prefer to pick a slot yourself? Use the booking button to see live availability.</p>
              </div>
            </div>
            <div>
              <label htmlFor="message" className="text-xs font-medium text-muted-foreground">
                Project details <span className="text-muted-foreground/60">({values.message.length}/2000)</span>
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
                placeholder="Tell me about the dataset, reporting goal, audience and deadline…"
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
          © {new Date().getFullYear()} Rashidat Oluwabukola Yusuf. Data analysis portfolio.
        </div>
        <div className="flex flex-wrap justify-center gap-5 text-sm text-muted-foreground">
          <a href="https://github.com/OluwabukolaYusuf/rashidatbukolayusuf" target="_blank" rel="noreferrer" onClick={()=>trackEvent("cta_click",{cta:"github",location:"footer"})} className="inline-flex items-center gap-2 hover:text-foreground transition-smooth"><Github className="h-4 w-4" aria-hidden="true"/>GitHub<span className="sr-only"> (opens in a new tab)</span></a>
          <a href="#about" className="hover:text-foreground transition-smooth">About</a>
          <a href="#projects" className="hover:text-foreground transition-smooth">Projects</a>
          <a href="#contact" className="hover:text-foreground transition-smooth">Contact</a>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [toolkitNote, setToolkitNote] = useState<string | null>(null);
  const handleSelectTool = (label: string) => {
    const target = TOOL_TO_FILTER[label] ?? label;
    const matches = toolMatchCount(label);
    trackEvent("case_study_filter", { filter: "tool", value: label, source: "toolkit" });
    if (matches > 0) {
      setToolkitNote(null);
      setFilters({ ...DEFAULT_FILTERS, tool: target });
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      setToolkitNote(`No published case study uses ${label} yet — it's part of my toolkit for upcoming projects.`);
    }
  };
  return (
    <TooltipProvider delayDuration={150}>
      <BookingProvider>
        <main>
          <Nav />
          <Hero />
          <About />
          <Projects filters={filters} onFilterChange={setFilters} />
          <ProjectVideos />
          <Process />
          <Skills />
          <Toolkit onSelectTool={handleSelectTool} note={toolkitNote} />
          <Certifications />
          <Book />
          <MidCTA />
          <Contact />
          <Footer />
        </main>
      </BookingProvider>
    </TooltipProvider>
  );
}

