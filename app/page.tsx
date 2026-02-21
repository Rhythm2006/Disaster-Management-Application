import Link from "next/link";
import { Shield, Zap, Radio, Activity, MapPin, Bell, BarChart3, ChevronRight } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "AI Verification",
    description: "Every report is cross-referenced with live news and validated by AI for credibility scoring.",
  },
  {
    icon: Radio,
    title: "Real-Time Intel",
    description: "10-second polling delivers near-instant visibility into disaster events as they unfold.",
  },
  {
    icon: MapPin,
    title: "Location Search",
    description: "Search any location on the map, submit reports with a click, and see nearby shelters instantly.",
  },
  {
    icon: Activity,
    title: "Cluster Detection",
    description: "Spatial algorithms detect emerging disaster zones when correlated reports cluster together.",
  },
  {
    icon: Bell,
    title: "Panic Detection",
    description: "AI flags panic-driven false reports to keep intelligence feeds accurate and actionable.",
  },
  {
    icon: BarChart3,
    title: "Credibility Scoring",
    description: "Each report gets a 1–10 credibility score based on news verification and AI analysis.",
  },
];

export default function LandingPage() {
  return (
    <main className="relative min-h-screen bg-white text-neutral-900">
      {/* ─── Navigation ─── */}
      <nav className="animate-stagger-1 relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6 md:px-10">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-900">
            <Shield size={16} className="text-white" />
          </div>
          <span className="text-sm font-semibold tracking-wide text-neutral-800">DDIG</span>
        </div>

        <div className="flex items-center gap-4">
          <a href="#features" className="hidden text-sm font-medium text-neutral-500 transition hover:text-neutral-900 sm:block">
            Features
          </a>
          <Link
            href="/dashboard"
            className="rounded-full bg-neutral-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-neutral-700"
          >
            Open Dashboard
          </Link>
        </div>
      </nav>

      {/* ─── Hero Section ─── */}
      <section className="relative z-10 mx-auto flex min-h-[75vh] max-w-4xl flex-col items-center justify-center px-6 text-center">
        <p className="animate-stagger-2 mb-5 font-[var(--font-playfair)] text-sm italic text-neutral-400 md:text-base">
          Intelligence in every signal.
        </p>

        <h1 className="animate-stagger-3 font-[var(--font-playfair)] text-4xl font-bold leading-tight tracking-tight text-neutral-900 md:text-6xl md:leading-[1.1]">
          Citizen Disaster Reports.
          <br />
          AI-Verified in Real Time.
        </h1>

        <p className="animate-stagger-4 mt-6 max-w-xl text-base leading-relaxed text-neutral-500 md:text-lg">
          Transform raw citizen signals into verified disaster intelligence.
          Credibility scoring, live news verification, and emerging zone
          alerts — all in one grid.
        </p>

        <div className="animate-stagger-5 mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/dashboard"
            className="group flex items-center gap-2 rounded-full bg-neutral-900 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-neutral-900/20 transition hover:bg-neutral-700 hover:shadow-xl"
          >
            Enter Command Grid
            <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href="#features"
            className="rounded-full border border-neutral-200 px-6 py-3.5 text-sm font-medium text-neutral-600 transition hover:border-neutral-400 hover:text-neutral-900"
          >
            See how it works
          </a>
        </div>
      </section>

      {/* ─── Info Cards ─── */}
      <section className="animate-stagger-6 relative z-10 mx-auto max-w-3xl px-6 pb-16">
        <div className="overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-xl shadow-neutral-100/80">
          {[
            { icon: Shield, title: "Submit Reports", subtitle: "Click anywhere on the map to report a disaster" },
            { icon: Zap, title: "AI Verification", subtitle: "Reports validated against live Google News" },
            { icon: Activity, title: "Emerging Zones", subtitle: "Auto-detected when multiple reports cluster" },
            { icon: MapPin, title: "Nearest Shelters", subtitle: "Location-aware shelter suggestions" },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`flex items-center gap-4 px-7 py-5 transition hover:bg-neutral-50 ${i > 0 ? "border-t border-neutral-100" : ""}`}
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-neutral-50">
                  <Icon size={18} className="text-neutral-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-800">{item.title}</p>
                  <p className="text-xs text-neutral-400">{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── Features Section ─── */}
      <section id="features" className="relative z-10 mx-auto max-w-6xl px-6 py-20">
        <div className="mb-14 text-center">
          <p className="font-[var(--font-playfair)] text-sm italic text-neutral-400">What makes it powerful</p>
          <h2 className="mt-3 font-[var(--font-playfair)] text-3xl font-bold text-neutral-900 md:text-4xl">
            Built for Real Disaster Response
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-neutral-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-neutral-200 hover:shadow-xl hover:shadow-neutral-100/80"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-50 transition-colors group-hover:bg-neutral-900">
                  <Icon size={20} className="text-neutral-600 transition-colors group-hover:text-white" />
                </div>
                <h3 className="text-base font-semibold text-neutral-800">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-500">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── CTA Section ─── */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 py-20 text-center">
        <div className="rounded-3xl border border-neutral-100 bg-neutral-50 px-8 py-16">
          <h2 className="font-[var(--font-playfair)] text-2xl font-bold text-neutral-900 md:text-3xl">
            Start monitoring now
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-neutral-500">
            The dashboard is free and requires no login. Submit reports, track clusters, and see AI verdicts in real time.
          </p>
          <Link
            href="/dashboard"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-neutral-900/20 transition hover:bg-neutral-700 hover:shadow-xl"
          >
            Open Dashboard
            <ChevronRight size={16} />
          </Link>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="relative z-10 border-t border-neutral-100 px-6 py-8 text-center">
        <p className="text-xs text-neutral-400">
          © 2026 DDIG — Decentralized Disaster Intelligence Grid · AI-Validated Citizen Reports
        </p>
      </footer>

      {/* ─── Decorative bottom illustrations (colorful doodle effect) ─── */}
      <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-0 h-48 overflow-hidden opacity-20">
        <svg viewBox="0 0 1440 200" className="w-full" preserveAspectRatio="none">
          <circle cx="100" cy="150" r="60" fill="#FF6B6B" opacity="0.5" />
          <circle cx="300" cy="120" r="40" fill="#4ECDC4" opacity="0.4" />
          <circle cx="500" cy="160" r="50" fill="#FFE66D" opacity="0.5" />
          <circle cx="700" cy="130" r="35" fill="#A8E6CF" opacity="0.4" />
          <circle cx="900" cy="155" r="45" fill="#FF8B94" opacity="0.5" />
          <circle cx="1100" cy="125" r="55" fill="#6C5CE7" opacity="0.3" />
          <circle cx="1300" cy="145" r="38" fill="#00CDAC" opacity="0.4" />
          <path d="M0,150 Q200,80 400,150 T800,150 T1200,150 T1440,150" stroke="#FF6B6B" strokeWidth="2" fill="none" opacity="0.3" />
          <path d="M0,170 Q250,100 500,170 T1000,170 T1440,170" stroke="#4ECDC4" strokeWidth="2" fill="none" opacity="0.3" />
        </svg>
      </div>
    </main>
  );
}
