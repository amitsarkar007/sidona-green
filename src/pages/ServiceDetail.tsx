import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import PageHead from "@/components/PageHead";
import NotFound from "./NotFound";
import { useSeo } from "@/lib/useSeo";
import { pages, services, site } from "@/content/site";
import { serviceEntity } from "@/content/jsonld";

const ServiceDetail = () => {
  const { slug = "" } = useParams();
  const s = services.find((x) => x.slug === slug);
  const path = `/services/${slug}`;
  const page = pages.find((p) => p.path === path);
  const crumbs = [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: s?.title ?? "", path }];
  useSeo({ title: s?.title ?? "", description: page?.description ?? "", path, crumbs, extra: s ? [serviceEntity(slug)] : [], noindex: !s });
  if (!s) return <NotFound />;
  const others = services.filter((x) => x.slug !== slug);
  return (
    <Layout>
      <PageHead eyebrow="Service" crumbs={crumbs} title={s.title}>{s.short}</PageHead>
      <section className="sg-section">
        <div className="sg-wrap grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="sg-lead mb-8">{s.intro}</p>
            <h2 className="sg-display mb-4 text-[1.5rem]">{s.scopeHeading}</h2>
            <ul className="sg-list mb-8">{s.scope.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="sg-lead">{s.closing}</p>
            {s.link && (
              <p className="mt-4"><a className="sg-link" href={s.link.url} target="_blank" rel="noopener noreferrer">{s.link.label}<span className="sr-only"> (opens in a new tab)</span></a></p>
            )}
            {s.experience && <p className="mt-6 text-[var(--sg-muted)]">{s.experience}</p>}
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/contact" className="sg-btn">Enquire about this service <ArrowRight size={17} aria-hidden="true" /></Link>
              <a className="sg-btn ghost" href={`mailto:${site.email}?subject=${encodeURIComponent("Enquiry: " + s.title)}`}>Email us</a>
            </div>
          </div>
          <div className="sg-photo aspect-[4/3]">
            <img src={s.image} alt={s.imageAlt} width={900} height={675} />
          </div>
        </div>
      </section>
      <section className="sg-section alt">
        <div className="sg-wrap">
          <h2 className="sg-display mb-6 text-[1.5rem]">Our other services</h2>
          <ul className="flex flex-wrap gap-3 p-0">
            {others.map((o) => (
              <li key={o.slug} className="list-none"><Link to={`/services/${o.slug}`} className="inline-block rounded-md border border-[var(--sg-line)] bg-[var(--sg-cream)] px-4 py-2.5 font-medium">{o.title}</Link></li>
            ))}
          </ul>
        </div>
      </section>
    </Layout>
  );
};
export default ServiceDetail;
