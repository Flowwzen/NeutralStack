import React, { Fragment, useEffect, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  CloudCog,
  Code2,
  Gauge,
  Globe,
  Headphones,
  Layers3,
  Mail,
  Menu,
  MonitorSmartphone,
  Rocket,
  Send,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Workflow,
  X,
  XCircle,
  Sun,
  Moon,
  ChevronDown,
  Shield,
} from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Our Products", href: "/products", dropdown: true },
  { label: "Goal", href: "/goal" },
  { label: "About Us", href: "/about" },
  { label: "Help & Support", href: "/support" },
];

const productOptions = [
  {
    label: "Web Application",
    href: "/products",
    subOptions: [
      { label: "VastraPath (Clothing SaaS)", href: "/products" },
    ],
  },
  { label: "Mobile Application", href: "/products" },
  { label: "ERP System", href: "/products" },
  { label: "Custom Solutions", href: "/products" },
];

const heroFeatures = ["Fast Launch", "Managed Platform", "Upgrade Anytime", "Websites + Mobile Apps"];

const goals = [
  {
    title: "Simpler launches",
    copy: "A guided path from business idea to a refined digital launch without complex development management.",
    icon: Rocket,
  },
  {
    title: "Smarter investment",
    copy: "Start with what creates value now, then add features and capacity as your business grows.",
    icon: BarChart3,
  },
  {
    title: "Ongoing confidence",
    copy: "Hosting, improvements, and maintenance remain supported after your website or app launches.",
    icon: ShieldCheck,
  },
];

const features = [
  {
    title: "Faster Launch Time",
    copy: "Focused workflows help your business go online in days or weeks rather than long, uncertain cycles.",
    icon: Rocket,
  },
  {
    title: "Pay As You Grow",
    copy: "Launch the essential experience first and add integrations or advanced features when you need them.",
    icon: BarChart3,
  },
  {
    title: "Fully Managed Delivery",
    copy: "Design, development, deployment, hosting support, and updates stay coordinated under one partner.",
    icon: Headphones,
  },
  {
    title: "Custom Feature Requests",
    copy: "From bookings to payments and internal workflows, we build functions aligned to your operations.",
    icon: Code2,
  },
  {
    title: "Websites + Mobile Apps",
    copy: "Deliver consistent experiences across desktop and mobile channels with one digital team.",
    icon: MonitorSmartphone,
  },
  {
    title: "Business-Focused Support",
    copy: "Clear communication and reliable guidance help you make confident decisions after launch.",
    icon: Building2,
  },
];

const services = [
  {
    title: "Business Websites",
    copy: "Custom websites for restaurants, grocery stores, salons, retailers, clinics, and other local businesses.",
    icon: Globe,
  },
  {
    title: "Business Mobile Apps",
    copy: "Mobile applications that help customers browse, order, book, connect, and return to your business.",
    icon: Smartphone,
  },
  {
    title: "Customer Ordering & Booking",
    copy: "Digital flows for menus, product catalogues, orders, reservations, appointments, and enquiries.",
    icon: CalendarCheck,
  },
  {
    title: "Integrated Admin Panel",
    copy: "A private management dashboard included with your solution to operate your business digitally.",
    icon: MonitorSmartphone,
  },
  {
    title: "Employee Management",
    copy: "Maintain employee details, roles, attendance-related information, and team records in one place.",
    icon: Building2,
  },
  {
    title: "Salary Management",
    copy: "Track employee salary information and payment records through your secured admin panel.",
    icon: BarChart3,
  },
  {
    title: "Business Analytics",
    copy: "View sales, orders, customer activity, revenue trends, and useful performance insights.",
    icon: BarChart3,
  },
  {
    title: "Support & Upgrades",
    copy: "Add business-specific features later while we support improvements, updates, and hosting guidance.",
    icon: CloudCog,
  },
];

const businessTypes = [
  {
    title: "Restaurants & Cafes",
    copy: "Digital menus, online orders, table bookings, order tracking, and sales insights.",
    icon: CalendarCheck,
  },
  {
    title: "Grocery & Retail Shops",
    copy: "Product catalogues, ordering, stock-oriented workflows, customer records, and revenue analysis.",
    icon: ShoppingBag,
  },
  {
    title: "Salons & Service Businesses",
    copy: "Appointments, services, staff allocation, customer history, and operational reporting.",
    icon: Sparkles,
  },
  {
    title: "Any Modern Business",
    copy: "A tailored web or app experience with an admin system structured around your daily work.",
    icon: Building2,
  },
];

const adminCapabilities = [
  "Employee profiles and roles",
  "Salary and payment records",
  "Orders, bookings, or customer enquiries",
  "Revenue and business analytics",
  "Custom reports and future features",
  "Secure access for the business owner",
];

const processSteps = [
  {
    title: "Share Your Business Idea",
    copy: "We learn your audience, offers, challenges, and what success should look like online.",
    outcome: "Clarity on goals and scope",
  },
  {
    title: "Plan The Right Solution",
    copy: "We recommend the website, app, features, and launch approach that fits your priorities.",
    outcome: "Practical delivery roadmap",
  },
  {
    title: "Design, Build & Launch",
    copy: "We turn the approved direction into a polished customer experience and deploy it reliably.",
    outcome: "A live premium experience",
  },
  {
    title: "Manage & Improve",
    copy: "We support maintenance, updates, new features, and future growth after your launch.",
    outcome: "Long-term digital partner",
  },
];

const values = [
  {
    title: "Business-first thinking",
    copy: "We evaluate technology through business impact: credibility, leads, customer service, and efficiency.",
    icon: Building2,
  },
  {
    title: "Premium craft",
    copy: "Every screen and interaction is shaped to make your brand feel modern, clear, and trustworthy.",
    icon: Sparkles,
  },
  {
    title: "Long-term partnership",
    copy: "NeutralStack remains available as your requirements mature, rather than disappearing after delivery.",
    icon: Headphones,
  },
];

const traditional = [
  "One-time delivery with limited continuity",
  "Maintenance and hosting decisions fall to you",
  "Fixed scope makes new needs harder to add",
  "Multiple vendors may be needed for apps and websites",
  "Timelines can become unclear as complexity increases",
  "Scaling often means beginning a new project",
];

const modern = [
  "Long-term managed digital solution",
  "Hosting, updates, and improvements supported by us",
  "Flexible feature upgrades as your business develops",
  "Websites and mobile apps under one partner",
  "Focused planning and faster delivery",
  "Designed to grow with your business",
];

const faqs = [
  {
    q: "How long does a typical website or mobile app project take?",
    a: "Standard business websites are designed and launched within 2 to 4 weeks. Mobile applications and complex custom integrations take between 6 to 10 weeks depending on features.",
  },
  {
    q: "What does the 'Pay As You Grow' model mean?",
    a: "It means you don't have to invest in complex features upfront. We build the core experience first, and as your customer base expands, you can request custom booking, payroll, or salary management features.",
  },
  {
    q: "Who handles domain hosting, security, and updates?",
    a: "We do. NeutralStack is a fully managed platform. We configure hosting, set up SSL security, monitor performance, and apply updates. You focus entirely on running your business.",
  },
  {
    q: "Can I upgrade or request changes after launching?",
    a: "Absolutely. You can request custom features, layout changes, or administrative panel upgrades at any time. We act as your long-term digital partner.",
  },
  {
    q: "Is employee and salary management secure?",
    a: "Yes. All administrative operations are protected behind a secure private dashboard with encrypted authentication, ensuring that only the business owner has access to employee records and analytics.",
  },
];

// VastraPath Pricing Cards Data
const vastrapathPricing = [
  {
    plan: "Starter",
    price: "₹999",
    userCharge: "₹199/User",
    pos: "Manage your store digitally",
    features: [
      "Single Store Management",
      "Product Catalog & Collections",
      "Product Variants (Size, Color)",
      "Stock Tracking & Adjustments",
      "Order Dashboard & Status Updates",
      "Customer Database & Purchase History",
      "Ready-Made storefront Website",
      "Daily/Weekly/Monthly Sales Reports",
      "Standard Security & Email Support",
    ],
  },
  {
    plan: "Growth",
    price: "₹2,999",
    userCharge: "₹149/User",
    pos: "Increase sales and manage staff",
    features: [
      "Everything in Starter",
      "Bulk Product Upload & SKU Management",
      "Low Stock Alerts & History Logs",
      "Return & Exchange Management",
      "Loyalty Program & Segmentation",
      "Multi User Access & Role Permissions",
      "Discount Coupons & Product Bundles",
      "Custom Domain & Theme Customization",
      "WhatsApp & Email Notifications",
      "Payment Gateway Integration",
      "Priority Email Support",
    ],
  },
  {
    plan: "Enterprise",
    price: "₹7,999",
    userCharge: "₹99/User",
    pos: "Scale multiple stores with automation",
    features: [
      "Everything in Growth",
      "Multiple Stores / Branches",
      "AI Product Description Generation",
      "Centralized Inventory & Stock Transfers",
      "Customer Lifetime Value Tracking",
      "WhatsApp & Email Campaigns",
      "Instagram/Facebook Shop Sync",
      "Revenue, Profit & AI Sales Forecasting",
      "Executive Control Dashboard",
      "ERP, Webhooks & API Integration",
      "Two-Factor Auth & Audit IP Logs",
      "Dedicated Account Manager",
    ],
  },
];

// VastraPath Feature Comparison Matrix Data
const vastrapathMatrix = [
  {
    category: "Store Management",
    features: [
      { name: "Single Store", starter: true, growth: true, enterprise: true },
      { name: "Multiple Stores/Branches", starter: false, growth: false, enterprise: true },
      { name: "Store Settings & Configurations", starter: true, growth: true, enterprise: true },
      { name: "Custom Brand Identity", starter: true, growth: true, enterprise: true },
    ],
  },
  {
    category: "Product Management",
    features: [
      { name: "Product Catalog", starter: true, growth: true, enterprise: true },
      { name: "Categories & Collections", starter: true, growth: true, enterprise: true },
      { name: "Product Variants (Size, Color)", starter: true, growth: true, enterprise: true },
      { name: "Product Images", starter: true, growth: true, enterprise: true },
      { name: "Bulk Product Upload", starter: false, growth: true, enterprise: true },
      { name: "SKU Management", starter: false, growth: true, enterprise: true },
      { name: "AI Product Description Generation", starter: false, growth: false, enterprise: true },
    ],
  },
  {
    category: "Inventory Management",
    features: [
      { name: "Stock Tracking", starter: true, growth: true, enterprise: true },
      { name: "Low Stock Alerts", starter: false, growth: true, enterprise: true },
      { name: "Inventory Adjustments", starter: true, growth: true, enterprise: true },
      { name: "Inventory History Logs", starter: false, growth: true, enterprise: true },
      { name: "Stock Transfer Between Stores", starter: false, growth: false, enterprise: true },
      { name: "Centralized Inventory", starter: false, growth: false, enterprise: true },
    ],
  },
  {
    category: "Order Management",
    features: [
      { name: "Order Dashboard", starter: true, growth: true, enterprise: true },
      { name: "Order Status Updates", starter: true, growth: true, enterprise: true },
      { name: "Order Cancellation", starter: true, growth: true, enterprise: true },
      { name: "Return Management", starter: false, growth: true, enterprise: true },
      { name: "Exchange Management", starter: false, growth: true, enterprise: true },
    ],
  },
  {
    category: "Customer & Marketing",
    features: [
      { name: "Customer Database & Purchase History", starter: true, growth: true, enterprise: true },
      { name: "Loyalty Program & Segmentation", starter: false, growth: true, enterprise: true },
      { name: "Customer Lifetime Value Tracking", starter: false, growth: false, enterprise: true },
      { name: "Discount Coupons & Campaign Manager", starter: false, growth: true, enterprise: true },
      { name: "WhatsApp & Email Marketing", starter: false, growth: false, enterprise: true },
      { name: "Abandoned Cart Recovery", starter: false, growth: false, enterprise: true },
    ],
  },
  {
    category: "Access & Security",
    features: [
      { name: "Admin Dashboard Access", starter: true, growth: true, enterprise: true },
      { name: "Multi-User Access & Role Permissions", starter: false, growth: true, enterprise: true },
      { name: "Activity Logs & Audit History", starter: false, growth: false, enterprise: true },
      { name: "Standard Security (SSL)", starter: true, growth: true, enterprise: true },
      { name: "Two-Factor Auth (2FA)", starter: false, growth: false, enterprise: true },
      { name: "IP Restrictions", starter: false, growth: false, enterprise: true },
    ],
  },
  {
    category: "Website & Integrations",
    features: [
      { name: "Ready-Made Storefront Mobile Website", starter: true, growth: true, enterprise: true },
      { name: "Custom Domain Connection", starter: false, growth: true, enterprise: true },
      { name: "Theme Customization & Banners", starter: false, growth: true, enterprise: true },
      { name: "Social Media Links & Shop Sync", starter: true, growth: true, enterprise: true },
      { name: "Marketplace & Shop Sync", starter: false, growth: false, enterprise: true },
      { name: "Payment Gateway", starter: false, growth: true, enterprise: true },
      { name: "API Access & Webhooks", starter: false, growth: false, enterprise: true },
      { name: "ERP & Accounting Systems", starter: false, growth: false, enterprise: true },
      { name: "Delivery management", starter: false, growth: false, enterprise: true },
    ],
  },
  {
    category: "Analytics & Reports",
    features: [
      { name: "Daily/Weekly/Monthly Sales Reports", starter: true, growth: true, enterprise: true },
      { name: "Product Performance & Revenue Analytics", starter: false, growth: false, enterprise: true },
      { name: "Customer & Profit Analytics", starter: false, growth: false, enterprise: true },
      { name: "AI Sales Forecasting & Demand Trends", starter: false, growth: false, enterprise: true },
      { name: "Executive Dashboard Control", starter: false, growth: false, enterprise: true },
    ],
  },
  {
    category: "Support",
    features: [
      { name: "Email Support", starter: true, growth: true, enterprise: true },
      { name: "Priority Support Matrix", starter: false, growth: true, enterprise: true },
      { name: "Phone Support Lines", starter: false, growth: false, enterprise: true },
      { name: "Dedicated Account Manager", starter: false, growth: false, enterprise: true },
    ],
  },
];

// BrandMark SVG - matches the custom isometric stacked blue layer cube logo
function BrandMark({ compact = false }) {
  return (
    <span className="flex items-center gap-3">
      <svg className="h-9 w-9 shrink-0" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Layer 4 (Bottom) */}
        <path d="M50 74 L82 58 L50 42 L18 58 Z" className="fill-slate-400 dark:fill-slate-600 transition-colors duration-300" />
        <path d="M18 58 L50 74 L50 80 L18 64 Z" className="fill-slate-500 dark:fill-slate-700 transition-colors duration-300" />
        <path d="M50 74 L82 58 L82 64 L50 80 Z" className="fill-slate-650 dark:fill-slate-800 transition-colors duration-300" />

        {/* Layer 3 */}
        <path d="M50 60 L82 44 L50 28 L18 44 Z" className="fill-slate-500 dark:fill-slate-500 transition-colors duration-300" />
        <path d="M18 44 L50 60 L50 66 L18 50 Z" className="fill-slate-600 dark:fill-slate-600 transition-colors duration-300" />
        <path d="M50 60 L82 44 L82 50 L50 66 Z" className="fill-slate-700 dark:fill-slate-700 transition-colors duration-300" />

        {/* Layer 2 */}
        <path d="M50 46 L82 30 L50 14 L18 30 Z" className="fill-slate-600 dark:fill-slate-400 transition-colors duration-300" />
        <path d="M18 30 L50 46 L50 52 L18 36 Z" className="fill-slate-700 dark:fill-slate-500 transition-colors duration-300" />
        <path d="M50 46 L82 30 L82 36 L50 52 Z" className="fill-slate-800 dark:fill-slate-600 transition-colors duration-300" />

        {/* Layer 1 (Top) */}
        <path d="M50 32 L82 16 L50 0 L18 16 Z" className="fill-slate-800 dark:fill-slate-200 transition-colors duration-300" />
        <path d="M18 16 L50 32 L50 38 L18 22 Z" className="fill-slate-900 dark:fill-slate-300 transition-colors duration-300" />
        <path d="M50 32 L82 16 L82 22 L50 38 Z" className="fill-black dark:fill-white transition-colors duration-300" />
      </svg>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            NeutralStack
          </span>
          <span className="text-[0.55rem] font-bold tracking-[0.16em] uppercase mt-0.5 text-slate-500 dark:text-slate-400">
            Tech Solutions
          </span>
        </div>
      )}
    </span>
  );
}

// Client-Side Link Wrapper Component
function Link({ href, children, className, onClick, ...props }) {
  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (href.startsWith("#") || href.startsWith("http")) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    window.history.pushState({}, "", href);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <a href={href} onClick={handleClick} className={className} {...props}>
      {children}
    </a>
  );
}

function Button({ children, href = "/contact", secondary = false, className = "", onClick }) {
  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
      return;
    }
    if (href.startsWith("#") || href.startsWith("http")) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    window.history.pushState({}, "", href);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${
        secondary
          ? "border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.04] text-slate-800 dark:text-slate-100 hover:border-slate-300 hover:bg-slate-50 dark:hover:bg-white/[0.08]"
          : "brand-button text-white"
      } ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

function SectionIntro({ eyebrow, title, copy, centered = false }) {
  return (
    <div className={`reveal-on-scroll ${centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}`}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[2.65rem] leading-[1.15]">{title}</h2>
      {copy && <p className="mt-5 text-base leading-8 text-slate-500 dark:text-slate-400 sm:text-lg">{copy}</p>}
    </div>
  );
}

function Navbar({ currentPath, theme, setTheme, onContactClick, onRegisterClick }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/50 dark:border-white/[0.06] bg-[#faf8f0]/85 dark:bg-[#121210]/85 backdrop-blur-xl transition-all duration-300">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label="NeutralStack home">
          <BrandMark />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => {
            if (link.dropdown) {
              return (
                <div key={link.label} className="relative group py-2">
                  <Link
                    href={link.href}
                    className={`nav-link flex items-center gap-1 ${currentPath === link.href ? "active" : ""}`}
                  >
                    {link.label}
                    <ChevronDown className="h-4 w-4 opacity-70 group-hover:rotate-180 transition-transform duration-200" />
                  </Link>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-white/10 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 p-3 z-50">
                    <div className="flex flex-col gap-1">
                      {productOptions.map((opt) => (
                        <div key={opt.label} className="flex flex-col">
                          {opt.subOptions ? (
                            <div className="flex flex-col">
                              <Link
                                href={opt.href}
                                className="block px-3 py-1.5 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider hover:text-slate-950 dark:hover:text-white"
                              >
                                {opt.label}
                              </Link>
                              <div className="flex flex-col border-l border-slate-200/60 dark:border-white/5 ml-4 mt-0.5 mb-1.5 pl-3">
                                {opt.subOptions.map((sub) => (
                                  <Link
                                    key={sub.label}
                                    href={sub.href}
                                    className="block py-1 text-xs font-medium rounded-lg text-slate-650 dark:text-slate-305 hover:text-slate-950 dark:hover:text-white transition-colors"
                                  >
                                    {sub.label}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <Link
                              href={opt.href}
                              className="block px-3 py-2 text-sm font-medium rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 text-slate-700 dark:text-slate-200 transition-colors"
                            >
                              {opt.label}
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`nav-link ${currentPath === link.href ? "active" : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={onRegisterClick}
            className="rounded-full bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-100 dark:text-slate-900 px-4 py-2 text-xs font-semibold transition"
          >
            Pre-register
          </button>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.06] hover:text-slate-900 dark:hover:text-white transition"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-xl border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button
            type="button"
            className="rounded-xl border border-slate-200 dark:border-white/10 p-2 text-slate-600 dark:text-slate-300"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="mobile-menu border-t border-slate-200/50 dark:border-white/10 px-5 pb-6 pt-3 lg:hidden" aria-label="Mobile navigation">
          <Link href="/" onClick={() => setOpen(false)} className={`mobile-link ${currentPath === "/" ? "active" : ""}`}>
            Home
          </Link>
          {navLinks.map((link) => {
            if (link.dropdown) {
              return (
                <div key={link.label} className="mt-2 pl-3 flex flex-col gap-1.5">
                  <span className="text-sm font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {link.label}
                  </span>
                  {productOptions.map((opt) => (
                    <div key={opt.label} className="pl-3 flex flex-col">
                      {opt.subOptions ? (
                        <>
                          <Link
                            href={opt.href}
                            onClick={() => setOpen(false)}
                            className="text-xs font-semibold text-slate-400 dark:text-slate-500 py-1"
                          >
                            {opt.label}
                          </Link>
                          <div className="pl-3 border-l border-slate-200 dark:border-white/5 flex flex-col">
                            {opt.subOptions.map((sub) => (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                onClick={() => setOpen(false)}
                                className="block py-1 text-xs font-medium text-slate-600 dark:text-slate-300"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </>
                      ) : (
                        <Link
                          href={opt.href}
                          onClick={() => setOpen(false)}
                          className="block py-1 text-xs font-medium text-slate-600 dark:text-slate-300"
                        >
                          {opt.label}
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              );
            }
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`mobile-link ${currentPath === link.href ? "active" : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
          <button
            onClick={() => { setOpen(false); onRegisterClick(); }}
            className="mt-4 w-full flex items-center justify-center gap-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-3 text-sm font-semibold hover:bg-slate-850 dark:hover:bg-slate-100"
          >
            Pre-register VastraPath
          </button>
          <button
            onClick={() => { setOpen(false); onContactClick(); }}
            className="mt-2.5 w-full flex items-center justify-center gap-2 rounded-full border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.04] text-slate-800 dark:text-slate-100 px-6 py-3 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-white/[0.08]"
          >
            Contact Us
          </button>
        </nav>
      )}
    </header>
  );
}

function PageHero({ eyebrow, title, accent, copy, children }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-44 border-b border-slate-100 dark:border-slate-900/60 bg-white/20 dark:bg-transparent">
      <div className="hero-grid absolute inset-0" />
      <div className="brand-orb absolute left-1/2 top-28 h-80 w-80 -translate-x-1/2 rounded-full" />
      <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">{eyebrow}</p>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl leading-[1.15]">
          {title} {accent && <span className="gradient-text">{accent}</span>}
        </h1>
        {copy && <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-500 dark:text-slate-400">{copy}</p>}
        {children}
      </div>
    </section>
  );
}

function LogoStatement() {
  return (
    <div className="glass-card mx-auto mt-14 flex max-w-4xl flex-col items-center gap-6 rounded-3xl p-6 sm:flex-row sm:text-left shadow-sm">
      <BrandMark compact />
      <div>
        <p className="font-semibold text-slate-900 dark:text-white">Neutral foundation. Powerful stack.</p>
        <p className="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-400">
          Our layered mark represents the connected design, technology, and support that help businesses scale
          confidently online.
        </p>
      </div>
    </div>
  );
}

// Pure CSS / JSX Interactive SaaS Dashboard representation for Hero
function HeroVisual() {
  return (
    <div className="browser-mockup relative overflow-hidden rounded-2xl w-full">
      <div className="browser-header">
        <span className="dot dot-red"></span>
        <span className="dot dot-yellow"></span>
        <span className="dot dot-green"></span>
        <span className="browser-address">https://neutralstack.com/dashboard</span>
      </div>
      <div className="bg-[#faf8f0] dark:bg-[#121210] p-4 flex gap-4 h-[240px] text-slate-800 dark:text-slate-100 border-t border-slate-200/50 dark:border-white/[0.04] transition-all">
        {/* Sidebar */}
        <div className="w-1/4 border-r border-slate-200/30 dark:border-white/5 pr-3 hidden sm:flex flex-col gap-2.5">
          <div className="h-6 bg-slate-900/10 dark:bg-white/10 rounded-lg w-full" />
          <div className="h-4 bg-slate-900/5 dark:bg-white/5 rounded-md w-5/6" />
          <div className="h-4 bg-slate-900/5 dark:bg-white/5 rounded-md w-4/5" />
          <div className="h-4 bg-slate-900/5 dark:bg-white/5 rounded-md w-3/4" />
        </div>
        {/* Main Content */}
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex justify-between items-center pb-2 border-b border-slate-200/60 dark:border-white/5">
            <span className="text-xs font-bold">Workspace Overview</span>
            <div className="h-4 w-12 bg-slate-900/10 dark:bg-white/10 rounded-full" />
          </div>
          <div className="grid grid-cols-3 gap-2 my-2">
            <div className="bg-white dark:bg-slate-900/50 rounded-xl p-2 border border-slate-200/50 dark:border-white/5 flex flex-col justify-between shadow-sm">
              <span className="text-[0.55rem] font-medium text-slate-400">Total Builds</span>
              <span className="text-xs font-bold mt-0.5">24 Active</span>
            </div>
            <div className="bg-white dark:bg-slate-900/50 rounded-xl p-2 border border-slate-200/50 dark:border-white/5 flex flex-col justify-between shadow-sm">
              <span className="text-[0.55rem] font-medium text-slate-400">Launch Velocity</span>
              <span className="text-xs font-bold mt-0.5">4.2d Avg</span>
            </div>
            <div className="bg-white dark:bg-slate-900/50 rounded-xl p-2 border border-slate-200/50 dark:border-white/5 flex flex-col justify-between shadow-sm">
              <span className="text-[0.55rem] font-medium text-slate-400">Security Index</span>
              <span className="text-xs font-bold mt-0.5 text-emerald-600 dark:text-emerald-400">A+ Secure</span>
            </div>
          </div>
          {/* Chart SVG */}
          <div className="h-16 w-full flex items-end">
            <svg className="w-full h-full" viewBox="0 0 300 80" fill="none">
              <path
                d="M0 70 Q30 30, 60 50 T120 20 T180 60 T240 30 T300 10 L300 80 L0 80 Z"
                fill="url(#chartGrad)"
                opacity="0.1"
              />
              <path
                d="M0 70 Q30 30, 60 50 T120 20 T180 60 T240 30 T300 10"
                className="stroke-slate-800 dark:stroke-slate-200"
                strokeWidth="2"
                fill="none"
              />
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="80">
                  <stop offset="0%" stopColor="#3e4145" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

// Pure CSS / JSX Overlapping mockups representation for VastraPath on Home
function VastraPathVisual() {
  return (
    <div className="device-mockups-overlap relative w-full">
      <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-r from-slate-500/5 to-slate-500/5 blur-3xl opacity-50 dark:opacity-10" />
      
      {/* Laptop Frame (Back Layer) */}
      <div className="laptop-frame browser-mockup rounded-xl overflow-hidden shadow-lg border border-slate-200/60 dark:border-white/5">
        <div className="browser-header">
          <span className="dot dot-red"></span>
          <span className="dot dot-yellow"></span>
          <span className="dot dot-green"></span>
          <span className="browser-address">https://vastrapath.com/admin</span>
        </div>
        <div className="aspect-[1.72/1] bg-[#faf8f0] dark:bg-[#1c1c1a] p-4 flex flex-col justify-between h-full border-t border-slate-200/50 dark:border-white/[0.04] transition-all">
          <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-white/5 pb-2">
            <span className="text-[0.65rem] font-bold tracking-wider text-slate-855 dark:text-white flex items-center gap-1.5">
              <ShoppingBag className="h-3.5 w-3.5 text-slate-800 dark:text-white" /> VastraPath Admin
            </span>
            <span className="h-3.5 w-3.5 rounded-full bg-slate-200 dark:bg-white/10" />
          </div>
          
          <div className="grid grid-cols-3 gap-2 my-2 flex-1">
            <div className="bg-white dark:bg-slate-900 rounded p-2 border border-slate-200/40 dark:border-white/5 flex flex-col justify-between shadow-sm">
              <span className="text-[0.45rem] font-medium text-slate-400">Total Sales</span>
              <span className="text-xs font-bold text-slate-800 dark:text-white">₹45,280</span>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded p-2 border border-slate-200/40 dark:border-white/5 flex flex-col justify-between shadow-sm">
              <span className="text-[0.45rem] font-medium text-slate-400">Active Orders</span>
              <span className="text-xs font-bold text-slate-800 dark:text-white">18 Pending</span>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded p-2 border border-slate-200/40 dark:border-white/5 flex flex-col justify-between shadow-sm">
              <span className="text-[0.45rem] font-medium text-slate-400">Low Stock Alert</span>
              <span className="text-[0.55rem] font-bold text-red-500">4 Items</span>
            </div>
          </div>
          
          <div className="h-4 bg-slate-200/50 dark:bg-white/5 rounded w-full mt-auto" />
        </div>
      </div>

      {/* Phone Frame (Front Layer) */}
      <div className="phone-frame browser-mockup rounded-2xl overflow-hidden shadow-2xl border-2 border-slate-300 dark:border-slate-800">
        <div className="h-4 bg-slate-200 dark:bg-slate-800 flex justify-center items-center">
          <span className="w-10 h-2 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>
        <div className="aspect-[9/16] bg-white dark:bg-[#121210] p-3 flex flex-col justify-between h-full border-t border-slate-200/50 dark:border-white/[0.04] transition-all">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-white/5">
            <span className="text-[0.5rem] font-bold text-slate-800 dark:text-white">Boutique Store</span>
            <Menu className="h-3 w-3 text-slate-500" />
          </div>
          <div className="flex-1 my-3 bg-slate-50 dark:bg-white/[0.01] rounded-xl p-2 flex flex-col items-center justify-center border border-dashed border-slate-200/60 dark:border-white/5">
            <ShoppingBag className="h-7 w-7 text-slate-400/20 mb-2" />
            <span className="text-[0.42rem] text-slate-400 text-center font-medium">Boutique Storefront Live</span>
          </div>
          <div className="h-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg flex items-center justify-center text-[0.5rem] font-bold uppercase tracking-wider transition">
            Shop Now
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero({ onExploreProductsClick }) {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div className="hero-grid absolute inset-0" />
      <div className="brand-orb absolute -left-48 top-40 h-[420px] w-[420px] rounded-full" />
      <div className="brand-orb absolute right-0 top-24 h-[420px] w-[420px] rounded-full" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="reveal-on-scroll">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <Sparkles className="h-3.5 w-3.5" />
            Premium digital experiences for modern businesses
          </div>
          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.12] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.5rem] xl:text-[3.8rem]">
            Build Your Business Online - <span className="gradient-text">Faster Than Ever.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-500 dark:text-slate-400">
            Premium websites and mobile apps without the traditional development hassle. From strategy to support,
            NeutralStack gives your business one accountable digital partner.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
            {heroFeatures.map((item) => (
              <span key={item} className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="h-4 w-4 text-slate-800 dark:text-slate-400" />
                {item}
              </span>
            ))}
          </div>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button onClick={onExploreProductsClick} href="/products">
              Explore Products
            </Button>
            <Button href="/about" secondary>
              Learn More
            </Button>
          </div>
        </div>

        <div className="hero-visual relative lg:mt-0 mt-8 reveal-on-scroll delay-100">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-r from-slate-500/5 to-slate-500/5 blur-3xl opacity-50 dark:opacity-20" />
          <HeroVisual />
          <div className="floating-badge glass-card absolute -bottom-6 -left-6 hidden sm:flex items-center gap-3.5 rounded-2xl p-4 shadow-md border border-slate-200/50 dark:border-white/10">
            <span className="rounded-xl bg-slate-100 dark:bg-white/5 p-2.5 text-slate-800 dark:text-white">
              <Gauge className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs text-slate-400 dark:text-slate-500">Launch ready</p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Built for growth</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactForm({ onClose }) {
  const [formStatus, setFormStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setFormStatus({ type: "", message: "" });
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Unable to send your message.");
      }
      form.reset();
      setFormStatus({ type: "success", message: data.message });
      if (onClose) {
        setTimeout(() => {
          onClose();
        }, 2000);
      }
    } catch (error) {
      setFormStatus({ type: "error", message: error.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="contact-form rounded-3xl p-6 sm:p-8" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="form-field">
          <span>Name *</span>
          <input name="name" type="text" autoComplete="name" required placeholder="Your name" />
        </label>
        <label className="form-field">
          <span>Work Email *</span>
          <input name="email" type="email" autoComplete="email" required placeholder="you@company.com" />
        </label>
        <label className="form-field">
          <span>Company</span>
          <input name="company" type="text" autoComplete="organization" placeholder="Business name" />
        </label>
        <label className="form-field">
          <span>Service Needed</span>
          <select name="service" defaultValue="">
            <option value="" disabled>Select a service</option>
            {services.map((service) => (
              <option key={service.title}>{service.title}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="form-field mt-5">
        <span>Project Details *</span>
        <textarea
          name="message"
          required
          maxLength="3000"
          rows="5"
          placeholder="Tell us what your business needs, what you want to launch, and any timeline in mind."
        />
      </label>
      <label className="hidden" aria-hidden="true">
        Website
        <input name="website" type="text" tabIndex="-1" autoComplete="off" />
      </label>
      {formStatus.message && (
        <p
          role="status"
          className={`mt-5 rounded-xl px-4 py-3 text-sm ${
            formStatus.type === "success"
              ? "border border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "border border-red-500/25 bg-red-500/10 text-red-700 dark:text-red-300"
          }`}
        >
          {formStatus.message}
        </p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="brand-button mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 font-semibold text-white shadow-md transition duration-300 disabled:cursor-wait disabled:opacity-65 sm:w-auto"
      >
        <Send className="h-4.5 w-4.5" />
        {submitting ? "Sending..." : "Contact Us"}
      </button>
    </form>
  );
}

function RegisterForm({ onClose }) {
  const [formStatus, setFormStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setFormStatus({ type: "", message: "" });
    const form = event.currentTarget;
    const payload = {
      name: form.elements.name.value,
      email: form.elements.email.value,
      company: form.elements.storeName.value,
      service: "Pre-register: VastraPath",
      message: `Pre-registration request for VastraPath. Staff size: ${form.elements.staffCount.value || "unspecified"}. Launch timeframe: ${form.elements.timeframe.value || "unspecified"}.`
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Unable to submit your registration.");
      }
      form.reset();
      setFormStatus({ type: "success", message: "Successfully registered! We will contact you with early access details." });
      if (onClose) {
        setTimeout(() => {
          onClose();
        }, 2500);
      }
    } catch (error) {
      setFormStatus({ type: "error", message: error.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="contact-form rounded-3xl p-6 sm:p-8" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="form-field">
          <span>Name *</span>
          <input name="name" type="text" required placeholder="Your name" />
        </label>
        <label className="form-field">
          <span>Email *</span>
          <input name="email" type="email" required placeholder="you@company.com" />
        </label>
        <label className="form-field">
          <span>Store / Business Name *</span>
          <input name="storeName" type="text" required placeholder="Name of your shop" />
        </label>
        <label className="form-field">
          <span>Staff User Count</span>
          <select name="staffCount" defaultValue="">
            <option value="" disabled>Select staff size</option>
            <option value="1-5">1 - 5 staff</option>
            <option value="6-20">6 - 20 staff</option>
            <option value="21+">21+ staff</option>
          </select>
        </label>
      </div>
      <label className="form-field mt-5">
        <span>Target Launch Date</span>
        <select name="timeframe" defaultValue="">
          <option value="" disabled>Select target time</option>
          <option value="As soon as possible">As soon as possible</option>
          <option value="Within 1 month">Within 1 month</option>
          <option value="Within 3 months">Within 3 months</option>
        </select>
      </label>
      {formStatus.message && (
        <p
          role="status"
          className={`mt-5 rounded-xl px-4 py-3 text-sm ${
            formStatus.type === "success"
              ? "border border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "border border-red-500/25 bg-red-500/10 text-red-700 dark:text-red-300"
          }`}
        >
          {formStatus.message}
        </p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="brand-button mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 font-semibold text-white shadow-md transition duration-300 disabled:cursor-wait disabled:opacity-65 sm:w-auto"
      >
        <Send className="h-4.5 w-4.5" />
        {submitting ? "Registering..." : "Submit Pre-Registration"}
      </button>
    </form>
  );
}

function NewsletterSection() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="border-t border-slate-200 dark:border-white/[0.05] bg-white/[0.03] py-14">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <span className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Newsletter</span>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">Get Digital Stack Insights</h3>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-6 text-slate-500 dark:text-slate-400">
          Subscribe to get updates on new features, business guides, and pre-release options. No spam, unsubscribe anytime.
        </p>
        
        {subscribed ? (
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            Thank you for subscribing to our newsletter!
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="px-4 py-2.5 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/50 outline-none text-sm text-slate-800 dark:text-white focus:border-slate-800 dark:focus:border-white transition w-full"
            />
            <button
              type="submit"
              className="rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2.5 text-xs font-semibold transition shrink-0 hover:bg-slate-800 dark:hover:bg-slate-100"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

// HOME PAGE - overview of company, process, and VastraPath SaaS product intro
function HomePage({ onExploreProductsClick }) {
  return (
    <>
      <Hero onExploreProductsClick={onExploreProductsClick} />

      {/* VastraPath Showcase Section - Recreating mock visual & copy */}
      <section className="section-spacing bg-white/[0.15] dark:bg-transparent border-t border-b border-slate-200/50 dark:border-white/[0.04]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center">
            
            {/* Mockup devices visual side */}
            <VastraPathVisual />

            {/* Copy details side - Recreating VastraPath text/layout */}
            <div className="reveal-on-scroll delay-100">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-3 block">
                Flagship SaaS Product
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl leading-[1.15]">
                WE ARE INTRODUCING VASTRAPATH
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-8 text-slate-600 dark:text-slate-400">
                A product which helps you go online for your clothing store, while we manage the development, hosting, and backend security.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <span className="rounded-xl bg-slate-100 dark:bg-white/5 p-3 text-slate-800 dark:text-slate-200 shrink-0">
                    <Building2 className="h-6 w-6" />
                  </span>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">Store Management System</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Consolidates products, catalog variants, stock log histories, discount campaigns, and multi-store settings in a single unified system.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="rounded-xl bg-slate-100 dark:bg-white/5 p-3 text-slate-800 dark:text-slate-200 shrink-0">
                    <Shield className="h-6 w-6" />
                  </span>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">Complete Backend & Security</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Fully managed architecture including custom domain SSL certificates, standard automated server backups, and audit security layers.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Button onClick={onExploreProductsClick} href="/products">
                  View VastraPath Pricing
                </Button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* What we do / Services overview */}
      <section className="section-spacing">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="What We Do"
            title="Build, launch, and grow without technical friction"
            copy="NeutralStack brings the essentials of an excellent online business together: premium design, modern development, mobile-ready delivery, and dependable ongoing support."
            centered
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ title, copy, icon: Icon }, index) => (
              <article key={title} className={`service-card rounded-2xl p-6 reveal-on-scroll delay-${(index % 4) * 75}`}>
                <Icon className="mb-5 h-6 w-6 text-slate-800 dark:text-slate-200" />
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works / Process overview */}
      <section className="section-spacing pt-4 border-t border-slate-200/50 dark:border-white/[0.05]">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="How It Works"
            title="A clear process from idea to lasting growth"
            copy="Our process is built to keep decisions clear, timelines focused, and your digital experience supported after it becomes part of your business."
            centered
          />
          <div className="mt-14 space-y-6">
            {processSteps.map(({ title, copy, outcome }, index) => (
              <article key={title} className={`process-row reveal-on-scroll grid gap-5 rounded-3xl p-6 sm:grid-cols-[72px_1fr_auto] sm:items-center sm:p-8 delay-${index * 100}`}>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#18181b] dark:bg-white text-lg font-semibold text-white dark:text-[#18181b] shadow-sm">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
                  <p className="mt-2 leading-7 text-slate-500 dark:text-slate-400">{copy}</p>
                </div>
                <span className="rounded-full border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                  {outcome}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// PRODUCTS PAGE - Showcase VastraPath details, pricing, and feature comparison matrix
function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="VastraPath Clothing SaaS"
        title="The Unified Business Control Center for"
        accent="Clothing Stores."
        copy="A cloud-based SaaS platform that helps apparel retail owners manage product catalogs, variants, stocks, orders, campaigns, and staff across single or multiple stores from a single secured dashboard."
      />

      {/* Features Overview */}
      <section className="section-spacing">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="Core Product Capabilities"
            title="Everything you need to operate digitally"
            copy="VastraPath simplifies standard retail tasks by consolidating frontend sales and back-end warehouse administration."
            centered
          />
          
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Product Cataloging", desc: "Define standard categories, apparel collections, and custom sizing/color variants.", icon: Globe },
              { title: "Smart Stock Control", desc: "Log stock history adjustments, low inventory alerts, and transfers between multiple stores.", icon: BarChart3 },
              { title: "Order Dispatch Center", desc: "Receive storefront web orders, update status triggers, and handle returns/exchanges.", icon: CalendarCheck },
              { title: "Customer Database", desc: "Store purchase history trends, segment loyalty campaigns, and record notes.", icon: ShoppingBag },
              { title: "Role-Based Permissions", desc: "Manage employee shifts, roles, and action history logs in one secure portal.", icon: ShieldCheck },
              { title: "AI Retail Assistant", desc: "Auto-generate product descriptions and forecast sales trends based on past demand.", icon: Sparkles },
            ].map(({ title, desc, icon: Icon }, index) => (
              <article key={title} className={`glass-card reveal-on-scroll rounded-2xl p-7 delay-${index * 75}`}>
                <Icon className="mb-5 h-6 w-6 text-slate-800 dark:text-slate-200" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
                <p className="text-sm leading-6 text-slate-500 dark:text-slate-400 mt-2.5">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Matrix Cards */}
      <section className="section-spacing pt-4 border-t border-slate-200/50 dark:border-white/[0.05] bg-white/[0.15] dark:bg-transparent">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="Pricing Options"
            title="Flexible pricing scaled for your business size"
            copy="Choose the plan that fits your current operational scale. Upgrade or downgrade as your branches grow."
            centered
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {vastrapathPricing.map(({ plan, price, userCharge, pos, features }, index) => (
              <article key={plan} className={`glass-card reveal-on-scroll rounded-3xl p-8 flex flex-col justify-between border ${plan === "Growth" ? "border-slate-800 dark:border-white ring-1 ring-slate-800/10 dark:ring-white/10 shadow-md relative" : "border-slate-200 dark:border-slate-800"} delay-${index * 100}`}>
                {plan === "Growth" && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[0.65rem] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm">
                    Most Popular
                  </span>
                )}
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{plan}</h3>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">{pos}</p>
                  
                  <div className="mt-6 border-b border-slate-200/60 dark:border-white/5 pb-6">
                    <span className="text-4xl font-extrabold text-slate-900 dark:text-white">{price}</span>
                    <span className="text-sm font-medium text-slate-400">/month</span>
                    <p className="text-xs text-slate-505 mt-2 font-medium bg-slate-100 dark:bg-white/5 px-2.5 py-1 rounded inline-block">
                      +{userCharge} per additional staff user
                    </p>
                  </div>

                  <ul className="mt-8 space-y-4 text-sm text-slate-600 dark:text-slate-400">
                    {features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3">
                        <Check className="h-4.5 w-4.5 text-slate-800 dark:text-slate-200 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Matrix Table */}
      <section className="section-spacing pt-4 border-t border-slate-200/50 dark:border-white/[0.05]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="Detailed Feature Matrix"
            title="Compare plans in depth"
            copy="Evaluate the complete VastraPath feature matrix to pick the right administrative features for your staff."
            centered
          />

          <div className="mt-14 comparison-table-wrapper reveal-on-scroll">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Feature Category & Items</th>
                  <th>Starter</th>
                  <th>Growth</th>
                  <th>Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {vastrapathMatrix.map((cat) => (
                  <Fragment key={cat.category}>
                    {/* Category Title Row */}
                    <tr className="category-row">
                      <td colSpan="4">{cat.category}</td>
                    </tr>
                    
                    {/* Features under category */}
                    {cat.features.map((feat) => (
                      <tr key={feat.name}>
                        <td>{feat.name}</td>
                        <td className="font-semibold text-center">
                          {feat.starter ? (
                            <span className="text-slate-800 dark:text-slate-200">✅</span>
                          ) : (
                            <span className="text-slate-305 dark:text-slate-700">❌</span>
                          )}
                        </td>
                        <td className="font-semibold text-center">
                          {feat.growth ? (
                            <span className="text-slate-800 dark:text-slate-200">✅</span>
                          ) : (
                            <span className="text-slate-305 dark:text-slate-700">❌</span>
                          )}
                        </td>
                        <td className="font-semibold text-center">
                          {feat.enterprise ? (
                            <span className="text-slate-800 dark:text-slate-200">✅</span>
                          ) : (
                            <span className="text-slate-305 dark:text-slate-700">❌</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}

// GOAL PAGE - aim, why we are doing it (kept distinct and clean)
function GoalPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Goal & Mission"
        title="Make digital transformation"
        accent="simple and practical."
        copy="Businesses should be able to access excellent websites and applications without assembling expensive teams or managing technical complexity."
      />
      <section className="section-spacing">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="reveal-on-scroll">
              <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white mb-6">
                Why We Built NeutralStack
              </h2>
              <div className="space-y-6 text-slate-600 dark:text-slate-400">
                <p className="text-base sm:text-lg leading-8">
                  Most startup solutions or local business sites get caught between two extremes: expensive full-service development agencies, or cheap freelancers that offer no guarantee of stability and disappear after launch.
                </p>
                <p className="text-base sm:text-lg leading-8">
                  We founded NeutralStack to provide a balanced path: a digital ecosystem that handles design, custom development, support, and updates under one affordable partner, helping businesses grow systematically.
                </p>
              </div>
            </div>
            
            <div className="glass-card rounded-3xl p-8 sm:p-10 reveal-on-scroll delay-100">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">
                Our Core Aims
              </h3>
              <div className="space-y-4">
                {[
                  "Clear planning and direct business communication.",
                  "Zero technical friction: hosting, support, and backups handled.",
                  "Upgradable, layered design architecture ('neutral' base, 'powerful' custom stack).",
                  "Accessible pricing designed to grow with your client volume."
                ].map((aim, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5.5 w-5.5 shrink-0 text-slate-800 dark:text-slate-200" />
                    <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-200">{aim}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-20">
            <SectionIntro eyebrow="Core Values" title="The standard behind every project" centered />
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {goals.map(({ title, copy, icon: Icon }, index) => (
                <article key={title} className={`glass-card reveal-on-scroll rounded-2xl p-7 delay-${index * 100}`}>
                  <div className="mb-6 inline-flex rounded-xl bg-slate-100 dark:bg-white/5 p-3 text-slate-800 dark:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-500 dark:text-slate-400">{copy}</p>
                </article>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

// ABOUT US PAGE - consolidated comparison and why us features
function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A digital partner built for businesses ready to"
        accent="move forward."
        copy="NeutralStack helps modern businesses establish, improve, and scale their online presence through premium websites, mobile applications, and ongoing technical support."
      >
        <LogoStatement />
      </PageHero>

      {/* Why Us section */}
      <section className="section-spacing">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="Why Choose Us"
            title="The advantages of a managed digital stack"
            copy="A good digital partner should simplify delivery, remain accountable, and give your business room to evolve. That is the difference NeutralStack provides."
            centered
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map(({ title, copy, icon: Icon }, index) => (
              <article key={title} className={`glass-card reveal-on-scroll rounded-2xl p-7 delay-${(index % 3) * 75}`}>
                <div className="mb-6 inline-flex rounded-xl bg-slate-100 dark:bg-white/5 p-3 text-slate-800 dark:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-3 leading-7 text-slate-500 dark:text-slate-400">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison section */}
      <section className="section-spacing pt-4 border-t border-slate-200/50 dark:border-white/[0.05]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="Comparison"
            title="Traditional delivery versus a managed partner"
            copy="A launch should begin the value of your digital investment, not leave you alone with maintenance, hosting, and the next feature request."
            centered
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-7 sm:p-9 shadow-sm reveal-on-scroll">
              <p className="mb-8 text-xs font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">Traditional Freelancer</p>
              <div className="space-y-5">
                {traditional.map((item) => (
                  <p key={item} className="flex items-start gap-3 text-slate-500 dark:text-slate-400">
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300 dark:text-slate-600" />
                    {item}
                  </p>
                ))}
              </div>
            </article>
            <article className="comparison-premium rounded-3xl p-[1px] reveal-on-scroll delay-100">
              <div className="h-full rounded-[calc(1.5rem-1px)] bg-[#1c1c19] p-7 sm:p-9">
                <p className="mb-8 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-300">
                  <Layers3 className="h-4.5 w-4.5" />
                  NeutralStack
                </p>
                <div className="space-y-5">
                  {modern.map((item) => (
                    <p key={item} className="flex items-start gap-3 font-medium text-white">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-white" />
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

// HELP & SUPPORT PAGE - FAQ Accordion and technical resources
function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 dark:border-slate-800/80 py-4.5">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between text-left font-semibold text-slate-900 dark:text-white hover:text-slate-500 transition"
      >
        <span className="text-base sm:text-lg">{q}</span>
        <span className="ml-4 shrink-0 text-slate-800 dark:text-slate-200 font-bold text-lg">
          {open ? "−" : "+"}
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? "max-h-40 mt-3" : "max-h-0"}`}>
        <p className="text-sm sm:text-base leading-7 text-slate-500 dark:text-slate-400">{a}</p>
      </div>
    </div>
  );
}

function SupportPage() {
  return (
    <>
      <PageHero
        eyebrow="Help & Support"
        title="We are here to help your business"
        accent="succeed."
        copy="Access support documentation, manage your current project tickets, or get answers to common questions about deployment, custom modules, and hosting."
      />
      <section className="section-spacing">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <SectionIntro eyebrow="FAQs" title="Frequently Asked Questions" centered />
          <div className="mt-10 glass-card rounded-3xl p-6 sm:p-8 shadow-sm reveal-on-scroll">
            {faqs.map((faq, index) => (
              <FaqItem key={index} q={faq.q} a={faq.a} />
            ))}
          </div>
          
          <div className="mt-14 grid gap-6 sm:grid-cols-2 reveal-on-scroll">
            <div className="glass-card rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Technical Support</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-6">
                  Need to check server status or report a bug? Send a detailed request directly through our floating contact portal at the bottom right.
                </p>
              </div>
            </div>
            
            <div className="glass-card rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Client Admin Panel Guidance</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-6">
                  Learn how to manage employee cards, check booking trends, or add salary logs on your customized dashboard control panel.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// STANDALONE CONTACT PAGE - just in case of direct route hit
function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Send a message to our core team"
        copy="Tell us about your upcoming launch, project details, or questions, and we will get back to you shortly."
      />
      <section className="pb-24 pt-6 sm:pb-28">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 reveal-on-scroll">
          <ContactForm />
        </div>
      </section>
    </>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-white/[0.07] bg-white dark:bg-[#121210] transition-colors duration-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.25fr_1fr_0.9fr]">
        <div>
          <Link href="/" aria-label="NeutralStack home">
            <BrandMark />
          </Link>
          <p className="mt-5 max-w-sm leading-7 text-slate-500 dark:text-slate-400">
            Premium websites and mobile apps for modern businesses, built and managed by a long-term digital partner.
          </p>
        </div>
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-wider text-slate-955 dark:text-white">Pages</p>
          <div className="grid grid-cols-2 gap-y-3">
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href} className="text-sm text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-wider text-slate-955 dark:text-white">Contact</p>
          <p className="mb-5 text-sm leading-7 text-slate-500 dark:text-slate-400">Have an idea? Launch it with a modern managed partner.</p>
        </div>
      </div>
      <div className="border-t border-slate-200 dark:border-white/[0.06] px-5 py-6 text-center text-sm text-slate-400 dark:text-slate-500">
        &copy; {new Date().getFullYear()} NeutralStack. All rights reserved.
      </div>
    </footer>
  );
}

const routes = {
  "/": HomePage,
  "/products": ProductsPage,
  "/goal": GoalPage,
  "/about": AboutPage,
  "/support": SupportPage,
  "/contact": ContactPage,
};

const pageTitles = {
  "/": "NeutralStack | Premium Websites and Mobile Apps",
  "/products": "Our Products | NeutralStack",
  "/goal": "Our Aim & Mission | NeutralStack",
  "/about": "About Us | NeutralStack",
  "/support": "Help & Support | NeutralStack",
  "/contact": "Contact Us | NeutralStack",
};

export default function App() {
  const [path, setPath] = useState(window.location.pathname.replace(/\/+$/, "") || "/");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayPath, setDisplayPath] = useState(path);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "light";
    }
    return "light";
  });

  // Apply theme class to <html> element
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  // Handle SPA path transitions
  useEffect(() => {
    const handlePopState = () => {
      const newPath = window.location.pathname.replace(/\/+$/, "") || "/";
      setIsTransitioning(true);
      setTimeout(() => {
        setPath(newPath);
        setDisplayPath(newPath);
        window.scrollTo({ top: 0, behavior: "smooth" });
        setIsTransitioning(false);
      }, 220);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Update page title based on active path
  useEffect(() => {
    document.title = pageTitles[path] || pageTitles["/"];
  }, [path]);

  // 5-6 seconds Pop-up Toast trigger
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!sessionStorage.getItem("popupDismissed")) {
        setIsPopupOpen(true);
      }
    }, 5500);
    return () => clearTimeout(timer);
  }, []);

  // Scroll reveal Intersection Observer hook
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
    );

    const elements = document.querySelectorAll(".reveal-on-scroll");
    elements.forEach((el) => observer.observe(el));
    
    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [displayPath]);

  const handleExploreProductsClick = (e) => {
    e.preventDefault();
    window.history.pushState({}, "", "/products");
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  const CurrentPage = routes[displayPath] || HomePage;

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 transition-colors duration-300">
      <Navbar
        currentPath={path}
        theme={theme}
        setTheme={setTheme}
        onContactClick={() => setIsContactOpen(true)}
        onRegisterClick={() => setIsRegisterOpen(true)}
      />
      
      <main className={`pt-20 transition-opacity duration-200 ${isTransitioning ? "opacity-0" : "opacity-100"}`}>
        <CurrentPage onExploreProductsClick={handleExploreProductsClick} />
      </main>

      <NewsletterSection />

      <Footer />

      {/* Floating Circular Contact Button */}
      <button
        onClick={() => setIsContactOpen(true)}
        className="contact-float"
        aria-label="Contact NeutralStack"
      >
        <Mail className="h-6 w-6" />
      </button>

      {/* Global Sliding Contact Drawer */}
      <div
        onClick={() => setIsContactOpen(false)}
        className={`contact-overlay ${isContactOpen ? "open" : ""}`}
      />
      <div className={`contact-drawer ${isContactOpen ? "open" : ""}`}>
        <div className="p-6 sm:p-8 flex flex-col h-full justify-between">
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Get in Touch</h2>
              <button
                onClick={() => setIsContactOpen(false)}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 dark:text-slate-400 transition"
                aria-label="Close drawer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">
              Tell us about your business idea or support needs. We will review your message and reply within 24 hours.
            </p>
            <ContactForm onClose={() => setIsContactOpen(false)} />
          </div>
          
          <div className="mt-8 border-t border-slate-200/50 dark:border-white/5 pt-6 text-xs text-slate-400 dark:text-slate-500">
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-slate-800 dark:text-slate-200" />
              adminneutralstack@gmail.com
            </p>
          </div>
        </div>
      </div>

      {/* Global Sliding Pre-register Drawer */}
      <div
        onClick={() => setIsRegisterOpen(false)}
        className={`contact-overlay ${isRegisterOpen ? "open" : ""}`}
      />
      <div className={`contact-drawer ${isRegisterOpen ? "open" : ""}`}>
        <div className="p-6 sm:p-8 flex flex-col h-full justify-between">
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Pre-Register for VastraPath</h2>
              <button
                onClick={() => setIsRegisterOpen(false)}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 dark:text-slate-400 transition"
                aria-label="Close drawer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">
              Register your business details today to secure a 15% discount on our Growth and Enterprise plans when VastraPath launches.
            </p>
            <RegisterForm onClose={() => setIsRegisterOpen(false)} />
          </div>
          <div className="mt-8 border-t border-slate-200/50 dark:border-white/5 pt-6 text-xs text-slate-400 dark:text-slate-500">
            <p>Secured early access queue.</p>
          </div>
        </div>
      </div>

      {/* Floating Promo Pop-up Toast */}
      {isPopupOpen && (
        <div className="fixed bottom-6 left-6 z-40 max-w-sm rounded-2xl border border-slate-200 dark:border-white/10 bg-[#faf8f0] dark:bg-[#141412] p-5 shadow-2xl transition-all duration-300 translate-y-0 opacity-100 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1.5 mb-1">
                <Sparkles className="h-3.5 w-3.5 text-slate-800 dark:text-white" /> Early Access Launch
              </span>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Pre-Register for VastraPath</h4>
            </div>
            <button
              onClick={() => {
                setIsPopupOpen(false);
                sessionStorage.setItem("popupDismissed", "true");
              }}
              className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 dark:text-slate-500"
              aria-label="Close notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
            Secure a 15% discount on Growth or Enterprise plans. Get your clothing store online faster.
          </p>
          <div className="flex gap-2.5 mt-1.5">
            <button
              onClick={() => {
                setIsPopupOpen(false);
                setIsRegisterOpen(true);
              }}
              className="rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2 text-xs font-semibold transition"
            >
              Pre-Register Now
            </button>
            <button
              onClick={() => {
                setIsPopupOpen(false);
                sessionStorage.setItem("popupDismissed", "true");
              }}
              className="rounded-full border border-slate-200 dark:border-white/10 px-4 py-2 text-xs font-semibold text-slate-650 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 transition"
            >
              Maybe Later
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
