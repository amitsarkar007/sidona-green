import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import PageHead from "@/components/PageHead";
import { useSeo } from "@/lib/useSeo";
import { about, founder, pages, site } from "@/content/site";
import { locations } from "@/content/experience";

const crumbs = [{ name: "Home", path: "/" }, { name: "About", path: "/about" }];

const About = () => {
  const p = pages.find((x) => x.path === "/about")!;
  useSeo({ title: p.title, description: p.description, path: "/about", crumbs });
  return (
    <Layout>
      <PageHead eyebrow="About" crumbs={crumbs} title={<>Helping finance move to <span className="sg-mark">ESG and climate</span> resilience</>} />

      <section className="sg-section">
        <div className="sg-wrap grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="sg-prose">{about.paragraphs.map((t) => <p key={t}>{t}</p>)}</div>
          <aside className="sg-card self-start" aria-label="Sidona Green at a glance">
            <p className="sg-eyebrow mb-4">At a glance</p>
            <dl className="space-y-5">
              <div><dt className="sg-num">{locations.length}</dt><dd className="mt-1 text-[var(--sg-muted)]">countries and territories of engagement</dd></div>
              <div><dt className="sg-num">20+</dt><dd className="mt-1 text-[var(--sg-muted)]">years of experience of the founder in financial services and strategy consulting</dd></div>
              <div><dt className="sr-only">Company number</dt><dd className="text-[var(--sg-muted)]">Company number {site.companyNumber}, registered in England and Wales</dd></div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="sg-section alt">
        <div className="sg-wrap">
          <p className="sg-eyebrow mb-3">Founder</p>
          <h2 className="sg-display sg-h2 mb-10">{founder.name}</h2>
          <div className="grid items-start gap-10 md:grid-cols-[0.7fr_1.3fr]">
            <div className="sg-photo aspect-[4/5] max-w-sm">
              <img src={founder.image} alt={founder.imageAlt} width={600} height={750} loading="lazy" />
            </div>
            <div>
              <div className="sg-prose">{founder.bio.map((t) => <p key={t}>{t}</p>)}</div>
              <h3 className="sg-display mb-3 mt-8 text-[1.25rem]">Areas of expertise</h3>
              <ul className="sg-list">{founder.expertise.map((e) => <li key={e}>{e}</li>)}</ul>
              <a className="sg-link" href={site.linkedin} target="_blank" rel="noopener noreferrer">Kongkona Sarma on LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
            </div>
          </div>
        </div>
      </section>

      <section className="sg-section">
        <div className="sg-wrap flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="sg-display sg-h2 mb-2">International engagements</h2>
            <p className="sg-lead max-w-xl">Work in {locations.length} countries and territories across Europe, Asia, Africa, North America and South America.</p>
          </div>
          <Link to="/global-experience" className="sg-btn ghost">Global experience <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
    </Layout>
  );
};
export default About;
