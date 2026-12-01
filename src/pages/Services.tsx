import Layout from "@/components/Layout";
import PageHead from "@/components/PageHead";
import { usePageMeta } from "@/lib/usePageMeta";

const rows = [
  {
    id: "esg-consultancy", title: "ESG Consultancy", img: "/images/esg.jpg", alt: "ESG Consultancy",
    body: (
      <>
        <p>We help you conceptualize, coordinate, and implement impactful ESG initiatives tailored to your industry and goals. Services include:</p>
        <ul>
          <li>Building your ESG framework aligned with global standards (e.g., GRI, SASB, TCFD)</li>
          <li>Crafting a future-ready ESG strategy that drives long-term value and resilience</li>
          <li>Enabling robust ESG reporting with clear metrics, disclosures, and stakeholder alignment</li>
          <li>Supporting your Net Zero journey, including carbon accounting, reduction roadmaps, and transition planning</li>
        </ul>
        <p>Whether you're at the beginning of your sustainability journey or looking to elevate your impact, we bring expertise, insight, and care to every step.</p>
      </>
    ),
  },
  {
    id: "trainings", title: "Climate and ESG Trainings", img: "/images/training.jpg", alt: "Climate and ESG training workshop",
    body: (
      <>
        <p>We empower your teams to drive real change through expert-led, hands-on learning. Our customized training programs are designed to embed sustainability thinking into every part of your organization.</p>
        <p><strong>Key focus areas include:</strong></p>
        <ul>
          <li>ESG Strategy &amp; Integration</li>
          <li>Climate Risk &amp; Resilience Assessment</li>
          <li>Sustainable Finance Fundamentals</li>
          <li>Net-Zero Transition Planning</li>
          <li>Impact Measurement &amp; Reporting</li>
        </ul>
        <p>Tailored to your industry and challenges, our workshops turn ESG from a checklist into a lived capability.</p>
      </>
    ),
  },
  {
    id: "impact-measurement", title: "Impact Measurement", img: "/images/impact.jpeg", alt: "Impact Measurement",
    body: (
      <>
        <p>We will help you move beyond good intentions by measuring the real-world outcomes of your sustainability efforts.</p>
        <ul>
          <li>Track the social and environmental impact of your investments</li>
          <li>Evaluate how your core business operations align with ESG goals</li>
          <li>Design tailored frameworks, metrics, and tools for clarity and accountability</li>
        </ul>
        <p>Whether it's carbon reduction, community upliftment, or governance reform, we turn your data into meaningful insights, bringing confidence and credibility to your impact story.</p>
      </>
    ),
  },
  {
    id: "proposal-development", title: "Proposal Development & Pipeline Strategy", img: "/images/proposals.jpg", alt: "Team working on proposals",
    body: (
      <>
        <p>At Sidona, we bring deep experience in leading end-to-end proposal development, from pipeline oversight to technical writing, for major donors and DFIs including FCDO, SDC, BII, FMO and the World Bank. We’ve helped secure and deliver complex, multi-million-pound programmes across economic growth, ESG, impact measurement, and sustainable finance. Our team has led technical inputs, coordinated bid teams, and navigated key donor frameworks such as the UK’s EACDS.</p>
        <p>We understand what it takes to win: sharp strategy, compelling narratives, and seamless&nbsp;collaboration.</p>
      </>
    ),
  },
  {
    id: "responsible-tourism", title: "Responsible Tourism", img: "/images/tourism.jpg", alt: "Travel map, camera and backpack",
    body: (
      <>
        <p>We can support you design sustainable and ethical, community-led tourism programmes.</p>
        <p>
          Visit our tourism initiative:{" "}
          <a href="https://gypsyfeettravels.wordpress.com/" target="_blank" rel="noopener noreferrer" className="sg-link">Gypsy Feet Travels</a>
        </p>
      </>
    ),
  },
];

const Services = () => {
  usePageMeta("Services", "ESG consultancy, climate and ESG training, impact measurement, proposal development and responsible tourism from Sidona Green.", "/services");
  return (
    <Layout>
      <PageHead eyebrow="Services" title={<>ESG and sustainability services for a <span className="sg-mark">changing world</span></>}>
        Explore our range of ESG and sustainability services designed to help your organization thrive in a changing world.
      </PageHead>
      {rows.map((r, i) => (
        <section key={r.id} id={r.id} className={`sg-section ${i % 2 === 1 ? "alt" : ""}`} style={{ scrollMarginTop: "5rem" }}>
          <div className={`sg-wrap grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] ${i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""}`}>
            <div className="sg-photo aspect-[4/3]">
              <img src={r.img} alt={r.alt} loading={i === 0 ? "eager" : "lazy"} width={900} height={675} />
            </div>
            <div>
              <p className="sg-num mb-3">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="sg-display sg-h2 mb-5">{r.title}</h2>
              <div className="sg-prose">{r.body}</div>
            </div>
          </div>
        </section>
      ))}
    </Layout>
  );
};

export default Services;
