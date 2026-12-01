// Single source of truth for company, founder, services and navigation.
// Pages, JSON-LD, sitemap.xml, llms.txt and llms-full.txt are all generated from this folder.
// All wording below comes from the original sidonaconsulting.co.uk site.

export const site = {
  name: "Sidona Green",
  legalName: "Sidona Green Consulting",
  url: "https://sidonaconsulting.co.uk",
  tagline: "Sustainable finance and climate solutions",
  description:
    "Sidona Green is an ESG consultancy for financial institutions and corporations: ESG strategy, climate and ESG training, impact measurement, proposal development and responsible tourism.",
  strapline:
    "We are a niche consulting advisory company providing advisory services to help your company to be sustainable.",
  address: { street: "20-22 Wenlock Road", postcode: "N1 7GU", city: "London", country: "UK", countryCode: "GB" },
  addressLine: "20-22 Wenlock Road, N1 7GU, London, UK",
  email: "kongkona@sidonaconsulting.co.uk",
  phone: "+44 7736 497010",
  phoneHref: "tel:+447736497010",
  linkedin: "https://uk.linkedin.com/in/kongkonasarma",
  whatsapp: "https://wa.me/447736497010",
  companyNumber: "14679269",
  companyUrl: "https://find-and-update.company-information.service.gov.uk/company/14679269",
  credit: { name: "A2JS Technologies", url: "https://a2js.tech" },
  logo: "/images/logo.png",
  ogImage: "/images/og-image.jpg",
  formEndpoint: "https://formsubmit.co/ajax/kongkona@sidonaconsulting.co.uk",
  buildDate: "2026-12-01",
};

export const founder = {
  name: "Kongkona Sarma",
  jobTitle: "Founder",
  image: "/images/profile.png",
  imageAlt: "Kongkona Sarma, founder of Sidona Green",
  bio: [
    "Sidona Green was founded by Kongkona Sarma, a seasoned expert with over 20 years of experience in the financial services industry and strategy consulting. It brings a global perspective grounded in practical, on-the-ground implementation.",
    "With extensive experience in sustainable finance and impact measurement, Kongkona has worked with a diverse range of financial institutions including impact investors, MFIs, sovereign wealth funds, and asset management firms to integrate ESG considerations into their core strategies and investment decisions. Her expertise encompasses ESG reporting standards, climate taxonomies, and impact management frameworks, helping organizations navigate their sustainability journeys with practical, actionable insights.",
  ],
  expertise: ["ESG reporting standards", "Climate taxonomies", "Impact management frameworks", "Sustainable finance", "Impact measurement"],
};

export const about = {
  paragraphs: [
    "Sidona Green is dedicated to helping financial institutions and corporations navigate the evolving landscape of ESG and climate finance. With a deep commitment to sustainability and resilience, our work centers on integrating environmental, social, and governance (ESG) principles into core business and investment strategies.",
    "We support banks, impact investors, microfinance institutions (MFIs) and non-banking financial companies (NBFCs) in their Net-Zero transitions including climate risk assessments, and the measurement of financial emissions and developing strategies to build their green portfolios. Sidona Green also offers bespoke training and workshops on ESG integration and climate measurement/reporting teams with the knowledge and tools to drive meaningful change in their organisations.",
    "With deep expertise and a hands-on approach, Sidona Green is your partner on the journey toward sustainable finance and climate resilience.",
  ],
  audiences: ["Banks", "Impact investors", "Microfinance institutions", "Non-banking financial companies", "Corporations"],
};

export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  scopeHeading: string;
  scope: string[];
  closing: string;
  image: string;
  imageAlt: string;
  link?: { label: string; url: string };
  experience?: string;
};

export const services: Service[] = [
  {
    slug: "esg-consultancy",
    title: "ESG Consultancy",
    short: "ESG strategy development and implementation, tailored to your industry and goals.",
    intro: "We help you conceptualize, coordinate, and implement impactful ESG initiatives tailored to your industry and goals.",
    scopeHeading: "Services include",
    scope: [
      "Building your ESG framework aligned with global standards (e.g., GRI, SASB, TCFD)",
      "Crafting a future-ready ESG strategy that drives long-term value and resilience",
      "Enabling robust ESG reporting with clear metrics, disclosures, and stakeholder alignment",
      "Supporting your Net Zero journey, including carbon accounting, reduction roadmaps, and transition planning",
    ],
    closing: "Whether you're at the beginning of your sustainability journey or looking to elevate your impact, we bring expertise, insight, and care to every step.",
    image: "/images/esg.jpg",
    imageAlt: "ESG Consultancy",
  },
  {
    slug: "climate-and-esg-trainings",
    title: "Climate and ESG Trainings",
    short: "Expert-led, hands-on workshops that embed sustainability thinking across your organisation.",
    intro: "We empower your teams to drive real change through expert-led, hands-on learning. Our customized training programs are designed to embed sustainability thinking into every part of your organization.",
    scopeHeading: "Key focus areas",
    scope: [
      "ESG Strategy & Integration",
      "Climate Risk & Resilience Assessment",
      "Sustainable Finance Fundamentals",
      "Net-Zero Transition Planning",
      "Impact Measurement & Reporting",
    ],
    closing: "Tailored to your industry and challenges, our workshops turn ESG from a checklist into a lived capability.",
    image: "/images/training.jpg",
    imageAlt: "Climate and ESG training workshop",
    experience: "Workshops delivered include a workshop on sustainability and climate-related financial disclosures, reported by The Financial Express (Bangladesh) in January 2025.",
  },
  {
    slug: "impact-measurement",
    title: "Impact Measurement",
    short: "Measuring and reporting the real-world environmental and social outcomes of your work.",
    intro: "We will help you move beyond good intentions by measuring the real-world outcomes of your sustainability efforts.",
    scopeHeading: "What this covers",
    scope: [
      "Track the social and environmental impact of your investments",
      "Evaluate how your core business operations align with ESG goals",
      "Design tailored frameworks, metrics, and tools for clarity and accountability",
    ],
    closing: "Whether it's carbon reduction, community upliftment, or governance reform, we turn your data into meaningful insights, bringing confidence and credibility to your impact story.",
    image: "/images/impact.jpeg",
    imageAlt: "Impact Measurement",
    experience: "A webinar on measuring financed emissions, \"Measuring Emissions: The Caspian Debt Experience\", is on the Insights page.",
  },
  {
    slug: "proposal-development",
    title: "Proposal Development & Pipeline Strategy",
    short: "End-to-end proposal development for major donors and development finance institutions.",
    intro: "At Sidona, we bring deep experience in leading end-to-end proposal development, from pipeline oversight to technical writing, for major donors and DFIs including FCDO, SDC, BII, FMO and the World Bank.",
    scopeHeading: "Experience",
    scope: [
      "Helped secure and deliver complex, multi-million-pound programmes across economic growth, ESG, impact measurement, and sustainable finance",
      "Led technical inputs and coordinated bid teams",
      "Navigated key donor frameworks such as the UK's EACDS",
    ],
    closing: "We understand what it takes to win: sharp strategy, compelling narratives, and seamless collaboration.",
    image: "/images/proposals.jpg",
    imageAlt: "Team working on proposals",
  },
  {
    slug: "responsible-tourism",
    title: "Responsible Tourism",
    short: "Sustainable, ethical, community-led tourism programmes.",
    intro: "We can support you design sustainable and ethical, community-led tourism programmes.",
    scopeHeading: "What this covers",
    scope: ["Sustainable and ethical tourism programme design", "Community-led tourism"],
    closing: "To see our tourism initiative in practice, visit Gypsy Feet Travels.",
    image: "/images/tourism.jpg",
    imageAlt: "Travel map, camera and backpack",
    link: { label: "Gypsy Feet Travels", url: "https://gypsyfeettravels.wordpress.com/" },
  },
];

export const stats = [
  { value: "20+", label: "years of founder experience in financial services and strategy consulting" },
  { value: "27", label: "countries and territories of engagement across five continents" },
  { value: "5", label: "major donors and DFIs named in our proposal experience: FCDO, SDC, BII, FMO, World Bank" },
];

export type Page = { path: string; title: string; description: string; nav?: string; priority: number; lastmod?: string };

export const pages: Page[] = [
  { path: "/", title: "Sidona Green: ESG and climate finance consultancy", description: site.description, nav: "Home", priority: 1 },
  { path: "/services", title: "Services", description: "ESG consultancy, climate and ESG training, impact measurement, proposal development and pipeline strategy, and responsible tourism from Sidona Green.", nav: "Services", priority: 0.9 },
  ...services.map((s) => ({ path: `/services/${s.slug}`, title: s.title, description: `${s.intro} ${s.short}`.slice(0, 158), priority: 0.8 })),
  { path: "/about", title: "About", description: "Sidona Green helps financial institutions and corporations integrate ESG principles into core strategy. Founded by Kongkona Sarma, with over 20 years of experience in financial services and strategy consulting.", nav: "About", priority: 0.8 },
  { path: "/global-experience", title: "Global Experience", description: "Sidona Green has engaged in 27 countries and territories across Europe, Asia, Africa, North America and South America.", nav: "Global Experience", priority: 0.8 },
  { path: "/media", title: "Media and Insights", description: "Videos, articles and press coverage on sustainable finance, ESG and climate from Sidona Green and its founder.", nav: "Media", priority: 0.6 },
  { path: "/contact", title: "Contact", description: "Get in touch to discuss how Sidona Green can help your organisation achieve its ESG and climate goals.", nav: "Contact", priority: 0.8 },
  { path: "/privacy", title: "Privacy", description: "How Sidona Green handles enquiries sent through this website.", priority: 0.2 },
  { path: "/sitemap", title: "Sitemap", description: "All public pages on the Sidona Green website.", priority: 0.1 },
];

export const nav = pages.filter((p) => p.nav);
export const redirects: { from: string; to: string; status: number; note: string }[] = [];
