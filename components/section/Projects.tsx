"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

type Project = {
  title: string;
  client?: string;
  description: string;
  stack: string[];
  category: string;
  href?: string;
  github?: string;
  image?: string;
  password?: string;
  status?: string;
  highlight?: { value: string; label: string };
};

const projects: Project[] = [
  // ── Client work ────────────────────────────────────────────
  {
    title: "Ink Permanent: OpenCart to Shopify Migration",
    client: "Freelance · US PMU supply brand",
    description:
      "Moved a 1,931-product ocStore (OpenCart 2.3) catalog to Shopify with no native export. A Python converter turned the SQL dump into Matrixify files, and GraphQL Admin API batches then fixed weights, metafields and descriptions. Mapped 1,577 legacy redirects, rebuilt the Dawn-based theme (mobile PageSpeed 96) and switched DNS on Cloudflare with no email downtime. Phase 2 added B2B pro pricing tiers and a creator program.",
    stack: ["Shopify", "Dawn", "Python", "Matrixify", "GraphQL Admin API", "Klaviyo", "Cloudflare"],
    category: "Client Work",
    href: "https://inkpermanent.com",
    highlight: { value: "1,577", label: "legacy redirects mapped" },
  },
  {
    title: "Custom Pre-order & Wishlist Apps",
    client: "German B2C/B2B retailer · ~4,600 products",
    description:
      "Private Shopify apps that replace paid subscriptions. The pre-order app tags products from a next-arrival metafield using product and inventory webhooks, a queue worker and a daily reconciliation. It shows a read-only report for approval before any change, and has a kill switch and least-privilege scopes. The wishlist app stores customer wishlists in app-owned metafields and replaced Swym.",
    stack: ["Shopify Apps", "React Router", "Prisma", "Node.js", "Webhooks", "Vercel"],
    category: "Client Work",
    highlight: { value: "2 apps", label: "replacing paid subscriptions" },
  },
  {
    title: "Klaviyo Email & Lifecycle Program",
    client: "German B2C/B2B retailer",
    description:
      "I run the store's Klaviyo program. Monthly newsletters go out per interest segment (anime & gaming, film & TV, home & living, kids & family), alongside seasonal sends like a 5-day Black Week series in hand-coded HTML templates. Live flows cover welcome, WhatsApp welcome, browse and checkout abandonment, franchise follow-ups and a poster-to-frame cross-sell. I also built a Cloudflare Worker for WhatsApp sign-ups.",
    stack: ["Klaviyo", "HTML Email", "Segmentation", "Flows", "Cloudflare Workers"],
    category: "Client Work",
    highlight: { value: "34", label: "campaigns built in 2026" },
  },
  {
    title: "Theme CRO, Performance & B2B",
    client: "German B2C/B2B retailer",
    description:
      "Ongoing work on the store's Impact theme: a poster + frame upsell with size-matched frames across 7 poster families, gift and home landing pages, and CRO rounds on the product page and homepage. Performance work took the mobile Lighthouse score from 12 to 60–72: third-party apps now wait for the first user interaction, the hero image is preloaded and layout shift is fixed. Real-user data shows 0 layout shift and passing desktop Core Web Vitals. Also built a B2B order-confirmation email with net pricing and EU reverse-charge logic, plus a Playwright test suite and a bot-traffic audit.",
    stack: ["Liquid", "Impact Theme", "JavaScript", "Shopify Flow", "SparkLayer", "Playwright"],
    category: "Client Work",
    highlight: { value: "12 → 60+", label: "mobile Lighthouse score" },
  },
  {
    title: "Bulk Catalog Restructure",
    client: "A client's art-print store",
    description:
      "Merged separate Poster, Canvas and Art Print listings into one product per motif with GraphQL bulk operations. After a full backup, 1,740 products were created with productSet, 3,060 old products were deleted with matching redirects, and 15,321 variants were added with 0 failures. The uploader reads throttle status, retries 429s with backoff and resumes from the first failure. Also built a framing × size product page and a mockup tool that renders room previews in 65 ms instead of 18.5 s.",
    stack: ["GraphQL Admin API", "Bulk Operations", "Python", "Liquid", "Horizon", "OpenCV"],
    category: "Client Work",
    highlight: { value: "15,321", label: "variants added, 0 failures" },
  },
  {
    title: "AOV & Markets Rebuild",
    client: "A German jewelry brand",
    description:
      "Audited all 31 apps and replaced Slide Cart and Candy Rack with a cart drawer built into the theme. Built AOV features: a pick-3-get-the-4th-free bracelet stack builder, a cart gap-closer, duo and complete-the-look offers. Also set up per-market templates for 5 Shopify Markets and a brand restyle that went live in Nov 2026.",
    stack: ["Shopify", "Dawn", "Liquid", "JavaScript", "Shopify Markets"],
    category: "Client Work",
    highlight: { value: "31", label: "apps audited" },
  },
  {
    title: "Homepage & Navigation Rebuild",
    client: "A US pet-products brand",
    description:
      "Started with a homepage audit, which found five H1s, a hard-coded text logo and stats baked into images. Then rebuilt the page as modular Dawn sections: a self-hosted hero video, a community trust section in real HTML, a shop-the-family collection list and a shrink-on-scroll header. Also rebuilt the Parts & Accessories page and built a Waterers page to the client's blueprint.",
    stack: ["Shopify", "Dawn", "Liquid", "CSS", "JavaScript"],
    category: "Client Work",
    highlight: { value: "Audit → Build", label: "homepage, nav & landing pages" },
  },

  // ── Own Shopify work ───────────────────────────────────────
  {
    title: "StackCode Discounts",
    description:
      "My own Shopify app, a stackable-discounts alternative to OneCode. One discount code applies product, order and shipping discounts through a Shopify Discount Function, and the configuration is stored in metafields. Deployed on Vercel, with the App Store submission still to do.",
    stack: ["Shopify Functions", "React Router", "Prisma", "Neon Postgres", "Vercel"],
    category: "Shopify",
    href: "https://stackcode-discounts.vercel.app",
    status: "In progress",
    highlight: { value: "1 code", label: "product + order + shipping discounts" },
  },
  {
    title: "Stillwell Checkout Lab",
    description:
      "A case-study build of an external checkout for a fictional wellness brand. Orders are routed by market, with a stable 50% split test and a fallback to Shopify checkout. Pricing is versioned on the server, payments go through a simulated provider, and orders can't be duplicated. It also handles refunds, webhook replay and reconciliation, and has an owner mode that creates draft orders on a Shopify dev store.",
    stack: ["Next.js", "TypeScript", "Drizzle", "Neon Postgres", "Zod", "Vitest", "Playwright"],
    category: "Shopify",
    highlight: { value: "50 / 50", label: "split test with Shopify fallback" },
  },
  {
    title: "Volt-Tech Theme",
    description:
      "A Dawn-based electronics Shopify theme with a custom mega menu, predictive search, product comparison, wishlist, dark mode toggle, and custom Liquid sections.",
    stack: ["Shopify", "Dawn", "Liquid", "JavaScript", "Judge.me"],
    category: "Shopify",
    href: "https://volt-techh.myshopify.com",
    image: "/projects/Volt-tech-theme-project.png",
    github: "https://github.com/chandev0908/Volt-tech-Shopify-theme-",
    password: "volt-tech",
  },
  {
    title: "Chanfinds Theme",
    description:
      "A custom fashion and lifestyle Shopify theme with AJAX cart behavior, custom animations, mobile-first layouts, and a lean zero-jQuery frontend.",
    stack: ["Shopify", "Liquid", "CSS", "JavaScript", "AJAX cart"],
    category: "Shopify",
    href: "https://chanfinds-2.myshopify.com",
    image: "/projects/Shopify-chanfinds-project.png",
    password: "chanfinds",
  },
  {
    title: "The Dark Roast Theme",
    description:
      "A custom coffee brand storefront with a moody aesthetic, AJAX cart interactions, debounced search, dynamic UI states, and a focused Liquid codebase.",
    stack: ["Shopify", "Liquid", "CSS", "JavaScript", "AJAX"],
    category: "Shopify",
    href: "https://thedark-roast.myshopify.com",
    image: "/projects/Dark-roast-theme-project.png",
    password: "darkroast",
  },
  {
    title: "FitLog",
    description:
      "A full-stack fitness tracker for logging workouts, PRs and progress photos. A Gemini AI coach suggests comments, autocompletes exercises and writes weekly summaries. Users can find each other and view public profiles. Data is protected with Supabase row-level security.",
    stack: ["Next.js", "TypeScript", "Supabase", "Gemini API", "Tailwind"],
    category: "Next.js",
    href: "https://fitlog-tracker.vercel.app",
    github: "https://github.com/chandev0908/Fitlog",
    image: "/projects/Fitlog-project.png",
  },
  {
    title: "Z-Animedex 2.0",
    description:
      "An anime database built on the Jikan API, with debounced search and detail pages showing trailers, scores, episodes and genres. Rebuilt with a cleaner interface and faster Next.js implementation.",
    stack: ["Next.js", "Jikan API", "Zustand", "Motion", "Tailwind"],
    category: "Next.js",
    href: "https://z-animedex-v2.vercel.app",
    github: "https://github.com/chandev0908/Z-AnimedexV2",
    image: "/projects/Z-Animedex-project.png",
  },
  {
    title: "FQM's Edits",
    client: "Video editor portfolio",
    description:
      "A portfolio site for a video editor, with a ticker hero, a filterable work grid, a services list and scroll-reveal animations.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    category: "Next.js",
    href: "https://fqms-edits.vercel.app",
    highlight: { value: "Live", label: "client portfolio site" },
  },

  // ── AI, automation & tools ─────────────────────────────────
  {
    title: "AI Telegram-to-Blog Automation",
    description:
      "A 33-node n8n workflow. You send a Telegram voice note or text, and Gemini transcribes and drafts it. Drafts build up across messages in a Supabase session. After a final polish and a yes/no approval in Telegram, the post is published to Supabase. Includes an error-handler branch. I also built an AI lead-qualification workflow: Hunter.io checks the email, Claude scores the lead, and leads are routed hot/warm/cold into Google Sheets.",
    stack: ["n8n", "Telegram Bot API", "Gemini", "Claude API", "Supabase"],
    category: "AI & Tools",
    highlight: { value: "33", label: "node n8n workflow" },
  },
  {
    title: "ReviewHarvest for Amazon",
    description:
      "A Chrome MV3 extension that exports Amazon reviews to CSV or JSON. Deep mode gets past Amazon's 100-reviews-per-query limit, and harvests can be resumed. It supports 23 marketplaces and guards CSV exports against formula injection.",
    stack: ["Chrome Extension", "Manifest V3", "JavaScript", "Unit Tests"],
    category: "AI & Tools",
    highlight: { value: "23", label: "Amazon marketplaces supported" },
  },

  // ── Games ──────────────────────────────────────────────────
  {
    title: "Squishy Dive",
    description:
      "An original Roblox game. Players dive through caves for collectible squishies, hold their breath through flooded sections and display their collection on shelves that earn coins. They can also train their lungs and defend their base from raids. About 14.6k lines of Luau across 18 server services, built with Rojo and unit-tested with Lune.",
    stack: ["Luau", "Roblox", "Rojo", "Selene", "StyLua", "Lune"],
    category: "Games",
    image: "/projects/Squishy-dive-project.jpg",
    status: "In progress",
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const filterBarRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("All");

  const filters = useMemo(() => {
    const categories = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...categories];
  }, []);

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  function moveIndicator(btn: HTMLButtonElement) {
    const bar = filterBarRef.current;
    const indicator = indicatorRef.current;
    if (!bar || !indicator) return;
    const barRect = bar.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    gsap.to(indicator, {
      x: btnRect.left - barRect.left,
      y: btnRect.top - barRect.top,
      width: btnRect.width,
      height: btnRect.height,
      duration: 0.35,
      ease: "power3.inOut",
    });
  }

  function handleFilter(label: string, btn: HTMLButtonElement) {
    if (label === active) return;
    moveIndicator(btn);

    const cards = gridRef.current?.children;
    if (!cards) return;

    gsap.to(cards, {
      opacity: 0,
      y: 16,
      scale: 0.97,
      duration: 0.2,
      stagger: 0.03,
      ease: "power2.in",
      onComplete: () => setActive(label),
    });
  }

  useEffect(() => {
    const cards = gridRef.current?.children;
    if (!cards) return;
    gsap.fromTo(
      cards,
      { opacity: 0, y: 24, scale: 0.97 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.4,
        stagger: 0.07,
        ease: "power3.out",
      },
    );
  }, [active]);

  useEffect(() => {
    const bar = filterBarRef.current;
    const indicator = indicatorRef.current;
    if (!bar || !indicator) return;
    const firstBtn = bar.querySelector("button") as HTMLButtonElement;
    if (!firstBtn) return;
    const barRect = bar.getBoundingClientRect();
    const btnRect = firstBtn.getBoundingClientRect();
    gsap.set(indicator, {
      x: btnRect.left - barRect.left,
      y: btnRect.top - barRect.top,
      width: btnRect.width,
      height: btnRect.height,
    });
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { clipPath: "inset(0 100% 0 0)", opacity: 1 },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 0.9,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
          },
        },
      );

      gsap.fromTo(
        filterBarRef.current,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: filterBarRef.current,
            start: "top 85%",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="border-b border-border">
      <div className="max-w-6xl mx-auto px-8 py-16">
        <p
          ref={titleRef}
          className="text-lg font-bold uppercase tracking-widest mb-10"
          style={{ clipPath: "inset(0 100% 0 0)" }}
        >
          Projects
        </p>

        <div
          ref={filterBarRef}
          className="relative flex items-center gap-1 mb-10 opacity-0 flex-wrap"
        >
          <div
            ref={indicatorRef}
            className="absolute top-0 left-0 bg-secondary border border-border rounded-full pointer-events-none"
            style={{ width: 0 }}
          />
          {filters.map((label) => (
            <button
              key={label}
              onClick={(e) => handleFilter(label, e.currentTarget)}
              className={`relative z-10 text-xs px-4 py-2 rounded-full transition-colors cursor-none ${
                active === label
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div ref={gridRef} className="grid sm:grid-cols-2 gap-px bg-border">
          {filtered.map((project) => (
            <div
              key={project.title}
              className="group bg-background p-8 flex flex-col gap-4 hover:bg-secondary transition-colors"
            >
              {project.password && (
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    Password
                  </span>
                  <code className="text-[10px] px-2 py-0.5 rounded bg-muted text-foreground border border-border">
                    {project.password}
                  </code>
                </div>
              )}
              <div className="w-full aspect-video bg-muted rounded-sm overflow-hidden relative">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover proj-thumb scale-110 group-hover:scale-100 transition-transform duration-500"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col justify-between p-6 border border-border rounded-sm">
                    <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                      {project.category}
                    </span>
                    {project.highlight && (
                      <div className="origin-bottom-left scale-95 group-hover:scale-100 transition-transform duration-500">
                        <p className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                          {project.highlight.value}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {project.highlight.label}
                        </p>
                      </div>
                    )}
                  </div>
                )}
                {project.status && (
                  <span className="absolute top-3 right-3 text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-background/90 border border-border text-foreground">
                    {project.status}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-2 flex-1">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {project.title}
                  </p>
                  {project.client && (
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      {project.client}
                    </p>
                  )}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] px-2 py-0.5 rounded-full border border-border text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 pt-2">
                {!project.href && !project.github && (
                  <p className="flex-1 text-center text-[11px] px-4 py-2 rounded-sm border border-dashed border-border text-muted-foreground">
                    {project.category === "Client Work"
                      ? "Private client work: details on request"
                      : "Private repo: demo on request"}
                  </p>
                )}
                {project.href && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="Visit"
                    className="flex-1 text-center text-xs font-medium px-4 py-2 rounded-sm bg-foreground text-background hover:opacity-80 transition-opacity cursor-none"
                  >
                    Visit Site
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="Code"
                    className="flex-1 text-center text-xs font-medium px-4 py-2 rounded-sm border border-border text-foreground hover:bg-secondary transition-colors cursor-none"
                  >
                    View Code
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
