import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, MapPin, TrendingUp, Users, FileText } from "lucide-react";
import Layout from "@/components/Layout";
import { usePageMeta } from "@/lib/usePageMeta";
import { services, site } from "@/lib/site";

const icons = [BarChart3, Users, TrendingUp, FileText, MapPin];
const audiences = ["Banks", "Impact investors", "Microfinance institutions", "Non-banking financial companies", "Corporations"];
const stats = [
  { n: "20+", l: "years in financial services and strategy consulting" },
  { n: "27", l: "countries across five continents" },
  { n: "5", l: "major donors and DFIs supported on proposals: FCDO, SDC, BII, FMO, World Bank" },
];

const Index = () => {
  usePageMeta("Home", site.description, "/");
  return (
    <Layout>
      <section className="sg-hero border-b border-[var(--sg-line)]">
        <div className="sg-wrap grid items-center gap-12 pb-20 pt-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="sg-eyebrow mb-5">ESG and climate finance consultancy</p>
            <h1 className="sg-display text-[clamp(2.6rem,6.2vw,4.8rem)]">
              Sustainable finance and <span className="sg-mark">climate solutions</span>.
            </h1>
            <p className="sg-lead mt-7 max-w-xl">
              Sidona Green helps financial institutions and corporations bring environmental, social and governance principles into core business and investment strategy.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/contact" className="sg-btn">Book a consultation <ArrowRight size={18} /></Link>
              <Link to="/services" className="sg-btn ghost">Our services</Link>
            </div>
          </div>
          <div className="sg-photo aspect-[4/5] lg:aspect-[5/6]">
            <img src="/images/hero-tree.jpg" alt="Sunlight through the canopy of a large tree" width={1200} height={1400} fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="bg-[#17202e] text-white">
        <div className="sg-wrap sg-statwrap grid gap-8 py-12 md:grid-cols-3">
          {stats.map((s) => (
            <div key={s.n}>
              <p className="sg-stat">{s.n}</p>
              <p className="mt-3 max-w-xs text-[0.98rem] leading-snug text-gray-300">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="sg-section">
        <div className="sg-wrap">
          <p className="sg-eyebrow mb-3">What we do</p>
          <h2 className="sg-display sg-h2 mb-10 max-w-2xl">Services</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = icons[i];
              return (
                <Link key={s.id} to={`/services#${s.id}`} className="sg-card group block no-underline" style={{ color: "inherit" }}>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="sg-num">{String(i + 1).padStart(2, "0")}</span>
                    <Icon size={30} className="text-[var(--sg-green-deep)]" aria-hidden="true" />
                  </div>
                  <h3 className="sg-display mb-2 text-[1.35rem]">{s.title}</h3>
                  <p className="mb-5 text-[0.98rem] leading-relaxed text-[var(--sg-muted)]">{s.short}</p>
                  <span className="sg-link inline-flex items-center gap-1.5">Read more <ArrowRight size={16} /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sg-section alt">
        <div className="sg-wrap grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="sg-eyebrow mb-3">Who we work with</p>
            <h2 className="sg-display sg-h2 mb-5">Partners for the move to sustainable finance</h2>
            <p className="sg-lead">
              We support banks, impact investors, microfinance institutions and non-banking financial companies on their Net-Zero transitions, from climate risk assessment and measuring financed emissions to building green portfolios.
            </p>
            <Link to="/about" className="sg-link mt-6 inline-flex items-center gap-1.5">About Sidona Green <ArrowRight size={16} /></Link>
          </div>
          <ul className="flex flex-wrap gap-3" aria-label="Clients we work with">
            {audiences.map((a) => (
              <li key={a} className="rounded-full border-2 border-[var(--sg-ink)] bg-[var(--sg-cream)] px-5 py-2.5 font-semibold">{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sg-section">
        <div className="sg-wrap">
          <div className="rounded-[28px] border-2 border-[var(--sg-ink)] bg-[var(--sg-green-deep)] p-10 text-white md:p-16" style={{ boxShadow: "10px 10px 0 var(--sg-orange)" }}>
            <h2 className="sg-display max-w-2xl text-[clamp(1.9rem,4vw,3rem)]">A track record that speaks for itself.</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-green-50">
              Sidona Green's smart, industry-leading business solutions are preferred by professionals across the world.
            </p>
            <Link to="/contact" className="sg-btn mt-8" style={{ background: "#fff", color: "var(--sg-ink)" }}>Book consultation now <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
