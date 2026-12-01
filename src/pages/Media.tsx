import { ExternalLink } from "lucide-react";
import Layout from "@/components/Layout";
import PageHead from "@/components/PageHead";
import { usePageMeta } from "@/lib/usePageMeta";

const monthYear = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

const Media = () => {
  usePageMeta("Media", "Videos, articles and press coverage on sustainable finance, ESG and climate from Sidona Green and its founder.", "/media");
  // Publications are sorted by date, latest first.
  const publications = [
        {
          title: "Mobilizing Together: Sustainable Finance Conference 2025",
          url: "https://www.linkedin.com/posts/sri-lanka-sustainable-banking-initiative_sustainablefinance-sustainablefinance-sdgs-activity-7386033037249056768-_InQ/",
          image: "/images/1760967429542.jpeg",
          description: "Sri Lanka Sustainable Banking Initiative LinkedIn post",
          date: "2025-10-09"
        },
        {
          title: "ICC Biz Live - Indian Chamber of Commerce Live Show",
          url: "https://www.linkedin.com/posts/indianchamber_iccbizlive-indianchamberofcommerce-liveshow-activity-7335993503350431744-qVPp/",
          image: "/images/1749037146453.jpeg",
          description: "Indian Chamber of Commerce BizLive show coverage",
          date: "2025-06-06"
        },
        {
          title: "ESG Standards and Their Importance for Turkmen Business",
          url: "https://orient.tm/en/post/84749/itse-british-expert-presented-esg-standards-and-their-importance-turkmen-business",
          image: "https://orient.tm/storage/app/uploads/public/4e1/6de/fbf/thumb__693_0_0_0_auto.jpg",
          description: "British expert presentation on ESG standards in Turkmenistan",
          date: "2025-05-01"
        },
        {
          title: "Practical Results: QACIS 2025 Agreements Implementation, International Standards Were Signed",
          url: "https://orient.tm/en/post/84751/practical-results-qacis-2025-agreements-implementation-international-standards-were-signed",
          image: "/images/68129dc39794f911762367.jpg",
          description: "Coverage of QACIS 2025 agreements and the signing of international standards",
          date: "2025-04-30"
        },
        {
          title: "SIBM Bangalore LinkedIn Post",
          url: "https://www.linkedin.com/posts/sibm-bangalore_lifeatsibmb-sibmbengaluru-mbalife-activity-7298650165920378880-7gJS/",
          image: "/images/1740131153413.jpeg",
          description: "SIBM Bangalore professional engagement",
          date: "2025-02-22"
        },
        {
          title: "Workshop on Sustainability and Climate-related Financial Disclosures",
          url: "https://today.thefinancialexpress.com.bd/trade-market/workshop-on-sustainability-and-climate-related-financial-disclosures-1737217229",
          image: "https://today.thefinancialexpress.com.bd/public/uploads/P20_EBL_Press_Release-Pic.jpg",
          description: "Financial Express coverage of sustainability workshop",
          date: "2025-01-19"
        },
        {
          title: "Opinion: Promoting gender and climate-smart investment",
          url: "https://www.devex.com/news/sponsored/opinion-promoting-gender-and-climate-smart-investment-102072",
          image: "https://res.cloudinary.com/devex/image/fetch/c_scale,f_auto,q_auto,w_720/https://lh6.googleusercontent.com/3yGOnppggX9az_6hL_P5fivyCrsRRfKryfHV9K358SAG7SyhfsF80YxSLpljJA5mLpXE12RF7x5CcoKAHQ44Nzj0eKlaC8O4ypuCliZrWBmbjAetA4WX3TDyApMnZZVFdgQA6e5_",
          description: "Exploring gender-smart investment approaches in climate finance",
          date: "2021-11-16"
        },
        {
          title: "Investment Climate Review - St Helena",
          url: "https://www.gov.uk/research-for-development-outputs/investment-climate-review-st-helena",
          image: "/images/govuk.jpg",
          description: "Government research on investment climate in St Helena",
          date: "2019-03-06"
        },
        {
          title: "Pack a punch",
          url: "https://bangaloremirror.indiatimes.com/opinion/you/pack-a-punch/articleshow/21747987.cms",
          image: "https://static.toiimg.com/thumb/msid-21747988,width-400,resizemode-4/21747988.jpg",
          description: "Opinion piece on making impactful changes",
          date: "2013-08-11"
        },
        {
          title: "Sounds a bit off track",
          url: "https://bangaloremirror.indiatimes.com/opinion/sunday-read/sounds-a-bit-off-track/articleshow/21750795.cms",
          image: "/images/bangmirror1.jpg",
          description: "Opinion piece on transportation and urban planning",
          date: "2010-11-07"
        },
        {
          title: "Hidden from plain sight",
          url: "https://www.hindustantimes.com/travel/hidden-from-plain-sight/story-I96Wc6eSBC6vF32PmFUSIP.html",
          image: "/images/ht.jpg",
          description: "Travel article exploring hidden destinations",
          date: "2009-12-07"
        },
      ];

  const youtubeVideos = [
    {
      title: "Webinar - Measuring Emissions: The Caspian Debt Experience",
      url: "https://www.youtube.com/watch?v=_5E9ZO5n-x4",
      videoId: "_5E9ZO5n-x4",
      description: "In this insightful webinar, we explore the critical aspects of assessing financed emissions"
    },
    {
      title: "ICC Biz Live - Episode 17",
      url: "https://www.youtube.com/watch?v=BOwNLayYKf0",
      videoId: "BOwNLayYKf0",
      description: "ICC Biz Live, a knowledge series by Indian Chamber of Commerce, Episode 17"
    }
  ];

  return (
    <Layout>
      <PageHead eyebrow="Media" title={<>Insights, research and <span className="sg-mark">media coverage</span></>}>
        Discover my latest insights, research, and media coverage on sustainable finance and ESG practices.
      </PageHead>

      <section className="sg-section">
        <div className="sg-wrap">
          <h2 className="sg-display sg-h2 mb-8">Videos</h2>
          <div className="grid gap-8 lg:grid-cols-2">
            {youtubeVideos.map((video) => (
              <div key={video.videoId} className="sg-card overflow-hidden !p-0">
                <div className="aspect-video border-b-2 border-[var(--sg-ink)]">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.videoId}`}
                    title={video.title}
                    className="h-full w-full"
                    loading="lazy"
                    allowFullScreen
                  />
                </div>
                <div className="p-6">
                  <h3 className="sg-display mb-2 text-[1.25rem]">{video.title}</h3>
                  <p className="mb-4 text-[var(--sg-muted)]">{video.description}</p>
                  <a href={video.url} target="_blank" rel="noopener noreferrer" className="sg-link inline-flex items-center gap-1.5">
                    Watch on YouTube <ExternalLink size={16} />
                  </a>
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
            {publications.map((p) => (
              <article key={p.url} className="sg-card plain flex flex-col overflow-hidden !p-0">
                <div className="aspect-video overflow-hidden border-b border-[var(--sg-line)] bg-white">
                  <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover" onError={(e) => { const t = e.currentTarget; t.onerror = null; t.src = "/images/logo.png"; t.className = "h-full w-full object-contain p-8"; }} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="sg-eyebrow mb-2">{monthYear(p.date)}</p>
                  <h3 className="sg-display mb-3 text-[1.15rem] leading-snug">{p.title}</h3>
                  <p className="mb-5 text-[0.95rem] text-[var(--sg-muted)]">{p.description}</p>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="sg-btn small mt-auto self-start" style={{ color: "#fff" }}>
                    Read article <ExternalLink size={15} />
                  </a>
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
