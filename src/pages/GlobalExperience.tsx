import Layout from "@/components/Layout";
import PageHead from "@/components/PageHead";
import WorldMap from "@/components/WorldMap";
import Regions from "@/components/Regions";
import { useSeo } from "@/lib/useSeo";
import { pages } from "@/content/site";
import { locations, regions } from "@/content/experience";

const crumbs = [{ name: "Home", path: "/" }, { name: "Global Experience", path: "/global-experience" }];

const GlobalExperience = () => {
  const p = pages.find((x) => x.path === "/global-experience")!;
  useSeo({ title: p.title, description: p.description, path: "/global-experience", crumbs });
  return (
    <Layout>
      <PageHead eyebrow="Global experience" crumbs={crumbs} title={<>International <span className="sg-mark">engagements</span></>}>
        Sidona Green has engaged in {locations.length} countries and territories across {regions.length} continents.
      </PageHead>
      <section className="sg-section">
        <div className="sg-wrap">
          <WorldMap count={locations.length} />
          <p className="mt-4 text-sm text-[var(--sg-muted)]">Countries of engagement are shaded green. Each location is marked with a dot. The full list by region follows.</p>
        </div>
      </section>
      <section className="sg-section alt">
        <div className="sg-wrap">
          <p className="sg-eyebrow mb-3">By region</p>
          <h2 className="sg-display sg-h2 mb-8">Countries and territories</h2>
          <Regions />
        </div>
      </section>
    </Layout>
  );
};
export default GlobalExperience;
