import { ExternalLink } from "lucide-react";
import Layout from "@/components/Layout";
import PageHead from "@/components/PageHead";
import { useSeo } from "@/lib/useSeo";
import { pages, site } from "@/content/site";
import { publications, videos } from "@/content/media";

const crumbs = [{ name: "Home", path: "/" }, { name: "Media", path: "/media" }];
const monthYear = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

const Media = () => {
  const p = pages.find((x) => x.path === "/media")!;
  useSeo({ title: p.title, description: p.description, path: "/media", crumbs });
  return (
    <Layout>
      <PageHead eyebrow="Media" crumbs={crumbs} title={<>Insights, research and <span className="sg-mark">media coverage</span></>}>
        Discover my latest insights, research, and media coverage on sustainable finance and ESG practices.
      </PageHead>

      <section className="sg-section">
        <div className="sg-wrap">
          <h2 className="sg-display sg-h2 mb-8">Videos</h2>
          <div className="grid gap-8 lg:grid-cols-2">
            {videos.map((v) => (
              <div key={v.videoId} className="sg-card overflow-hidden !p-0">
                <div className="aspect-video border-b border-[var(--sg-line)]">
                  <iframe src={`https://www.youtube-nocookie.com/embed/${v.videoId}`} title={v.title} className="h-full w-full" loading="lazy" allowFullScreen />
                </div>
                <div className="p-6">
                  <h3 className="sg-display mb-2 text-[1.25rem]">{v.title}</h3>
                  <p className="mb-4 text-[var(--sg-muted)]">{v.description}</p>
                  <a href={v.url} target="_blank" rel="noopener noreferrer" className="sg-link inline-flex items-center gap-1.5">Watch on YouTube<span className="sr-only"> (opens in a new tab)</span> <ExternalLink size={16} aria-hidden="true" /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sg-section alt">
        <div className="sg-wrap">
          <h2 className="sg-display sg-h2 mb-10">Press coverage</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {publications.map((pub) => (
              <article key={pub.url} className="sg-card flex flex-col overflow-hidden !p-0">
                <div className="aspect-video overflow-hidden border-b border-[var(--sg-line)] bg-white">
                  <img src={pub.image} alt="" loading="lazy" width={400} height={225} className="h-full w-full object-cover"
                    onError={(e) => { const t = e.currentTarget; t.onerror = null; t.src = site.logo; t.className = "h-full w-full object-contain p-6"; }} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="sg-eyebrow mb-2">{monthYear(pub.date)}</p>
                  <h3 className="sg-display mb-3 text-[1.15rem] leading-snug">{pub.title}</h3>
                  <p className="mb-5 text-[0.95rem] text-[var(--sg-muted)]">{pub.description}</p>
                  <a href={pub.url} target="_blank" rel="noopener noreferrer" className="sg-btn small mt-auto self-start">Read article<span className="sr-only">: {pub.title} (opens in a new tab)</span> <ExternalLink size={15} aria-hidden="true" /></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};
export default Media;
