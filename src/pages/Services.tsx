import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import PageHead from "@/components/PageHead";
import { useSeo } from "@/lib/useSeo";
import { pages, services } from "@/content/site";

const crumbs = [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }];

const Services = () => {
  const p = pages.find((x) => x.path === "/services")!;
  useSeo({ title: p.title, description: p.description, path: "/services", crumbs });
  return (
    <Layout>
      <PageHead eyebrow="Services" crumbs={crumbs} title={<>ESG and sustainability services for a <span className="sg-mark">changing world</span></>}>
        Explore our range of ESG and sustainability services designed to help your organization thrive in a changing world.
      </PageHead>
      {services.map((s, i) => (
        <section key={s.slug} id={s.slug} className={`sg-section ${i % 2 === 1 ? "alt" : ""}`} style={{ scrollMarginTop: "5rem" }}>
          <div className={`sg-wrap grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] ${i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""}`}>
            <div className="sg-photo aspect-[4/3]">
              <img src={s.image} alt={s.imageAlt} loading={i === 0 ? "eager" : "lazy"} width={900} height={675} />
            </div>
            <div>
              <p className="sg-num mb-3" aria-hidden="true">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="sg-display sg-h2 mb-5">{s.title}</h2>
              <p className="sg-lead mb-6">{s.intro}</p>
              <Link to={`/services/${s.slug}`} className="sg-btn ghost">Details and enquiries <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
      ))}
    </Layout>
  );
};
export default Services;
