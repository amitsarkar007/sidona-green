import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHead from "@/components/PageHead";
import { useSeo } from "@/lib/useSeo";
import { pages } from "@/content/site";

const crumbs = [{ name: "Home", path: "/" }, { name: "Sitemap", path: "/sitemap" }];

const SitemapPage = () => {
  const p = pages.find((x) => x.path === "/sitemap")!;
  useSeo({ title: p.title, description: p.description, path: "/sitemap", crumbs });
  return (
    <Layout>
      <PageHead eyebrow="Sitemap" crumbs={crumbs} title="All pages" />
      <section className="sg-section">
        <div className="sg-wrap">
          <ul className="sg-list max-w-2xl">
            {pages.map((x) => (
              <li key={x.path}><Link to={x.path} className="sg-link">{x.path === "/" ? "Home" : x.title}</Link>{x.path.startsWith("/services/") ? <span className="text-[var(--sg-muted)]"> (service)</span> : null}</li>
            ))}
          </ul>
        </div>
      </section>
    </Layout>
  );
};
export default SitemapPage;
