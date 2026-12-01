import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import Layout from "@/components/Layout";
import WorldMap from "@/components/WorldMap";
import { useSeo } from "@/lib/useSeo";
import { about, founder, pages, services, site, stats } from "@/content/site";
import { locations } from "@/content/experience";
import { publications } from "@/content/media";

const monthYear = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

const Index = () => {
  const home = pages[0];
  useSeo({ title: home.title, description: home.description, path: "/", home: true });
  return (
    <Layout>
      <section className="sg-hero border-b border-[var(--sg-line)]">
        <div className="sg-wrap grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="sg-eyebrow mb-5">ESG and climate finance consultancy</p>
            <h1 className="sg-display text-[clamp(2.5rem,6vw,4.6rem)]">
              Building a more <span className="sg-mark">sustainable</span> financial future.
            </h1>
            <p className="sg-lead mt-6 max-w-xl">
              We help financial institutions and corporations integrate ESG and climate considerations into core strategy: ESG consultancy, climate and ESG training, impact measurement, and proposal development.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact" className="sg-btn">Get in touch <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link to="/services" className="sg-btn ghost">Explore our services</Link>
            </div>
          </div>
          <div className="sg-photo aspect-[4/5] lg:aspect-[5/6]">
            <img src="/images/hero-tree.jpg" alt="Sunlight through the branches of a very large tree" width={900} height={1080} fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="bg-[var(--sg-footer)] text-white" aria-label="Experience in numbers">
        <dl className="sg-wrap sg-statwrap grid gap-8 md:grid-cols-3">
          {stats.map((s) => (
            <div key={s.value}>
              <dt className="sg-stat">{s.value}</dt>
              <dd className="mt-3 max-w-xs text-[0.98rem] leading-snug text-gray-200">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="sg-section">
        <div className="sg-wrap">
          <p className="sg-eyebrow mb-3">What we do</p>
          <h2 className="sg-display sg-h2 mb-10 max-w-2xl">Services</h2>
          <ol className="list-none p-0">
            {services.map((s, i) => (
              <li key={s.slug} className="sg-row grid items-baseline gap-4 md:grid-cols-[4rem_1fr_1.3fr_auto]">
                <span className="sg-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="sg-display text-[1.4rem]">{s.title}</h3>
                <p className="text-[var(--sg-muted)]">{s.short}</p>
                <Link to={`/services/${s.slug}`} className="sg-link inline-flex items-center gap-1.5">Read more<span className="sr-only"> about {s.title}</span> <ArrowRight size={16} aria-hidden="true" /></Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sg-section alt">
        <div className="sg-wrap grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="sg-eyebrow mb-3">Who we work with</p>
            <h2 className="sg-display sg-h2 mb-5">Partners for the move to sustainable finance</h2>
            <p className="sg-lead">{about.paragraphs[1].split(". Sidona")[0]}.</p>
            <Link to="/about" className="sg-link mt-6 inline-flex items-center gap-1.5">About Sidona Green <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <ul className="flex flex-wrap gap-3 p-0" aria-label="Clients we work with">
            {about.audiences.map((a) => (
              <li key={a} className="list-none rounded-md border border-[var(--sg-line)] bg-[var(--sg-cream)] px-5 py-2.5 font-medium">{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sg-section">
        <div className="sg-wrap grid items-start gap-12 md:grid-cols-[0.7fr_1.3fr]">
          <div className="sg-photo aspect-[4/5] max-w-sm">
            <img src={founder.image} alt={founder.imageAlt} width={600} height={750} loading="lazy" />
          </div>
          <div>
            <p className="sg-eyebrow mb-3">Founder</p>
            <h2 className="sg-display sg-h2 mb-6">{founder.name}</h2>
            <div className="sg-prose"><p>{founder.bio[0]}</p><p>{founder.bio[1]}</p></div>
            <Link to="/about" className="sg-link inline-flex items-center gap-1.5">Read the full About page <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="sg-section alt">
        <div className="sg-wrap">
          <p className="sg-eyebrow mb-3">Where we have worked</p>
          <h2 className="sg-display sg-h2 mb-8">{locations.length} countries and territories, five continents</h2>
          <WorldMap count={locations.length} />
          <Link to="/global-experience" className="sg-link mt-6 inline-flex items-center gap-1.5">See the full list by region <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="sg-section">
        <div className="sg-wrap">
          <p className="sg-eyebrow mb-3">In the media</p>
          <h2 className="sg-display sg-h2 mb-8">Recent coverage</h2>
          <ul className="list-none p-0">
            {publications.slice(0, 3).map((p) => (
              <li key={p.url} className="sg-row grid gap-2 md:grid-cols-[10rem_1fr_auto] md:items-baseline">
                <span className="sg-eyebrow">{monthYear(p.date)}</span>
                <span className="sg-display text-[1.15rem]">{p.title}</span>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="sg-link inline-flex items-center gap-1.5">Read<span className="sr-only"> {p.title} (opens in a new tab)</span> <ExternalLink size={15} aria-hidden="true" /></a>
              </li>
            ))}
          </ul>
          <Link to="/media" className="sg-link mt-6 inline-flex items-center gap-1.5">All videos and press coverage <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="sg-section pt-0">
        <div className="sg-wrap">
          <div className="rounded-lg bg-[var(--sg-footer)] p-10 text-white md:p-16">
            <h2 className="sg-display max-w-2xl text-[clamp(1.9rem,4vw,3rem)]">Let's work together towards a more sustainable financial future.</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-200">Tell us about your ESG and climate goals and we will come back to you.</p>
            <Link to="/contact" className="sg-btn mt-8" style={{ background: "#fff", color: "#1b2433", borderColor: "#fff" }}>Get in touch <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};
export default Index;
