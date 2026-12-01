import { useEffect, useRef } from "react";
import type L from "leaflet";
import Layout from "@/components/Layout";
import PageHead from "@/components/PageHead";
import { usePageMeta } from "@/lib/usePageMeta";

declare global {
  interface Window {
    L: typeof L;
  }
}

const continents = [
  {
    "title": "Europe (1 country)",
    "countries": [
      {
        "code": "gb",
        "name": "United Kingdom"
      }
    ]
  },
  {
    "title": "Asia (10 countries)",
    "countries": [
      {
        "code": "in",
        "name": "India"
      },
      {
        "code": "np",
        "name": "Nepal"
      },
      {
        "code": "bt",
        "name": "Bhutan"
      },
      {
        "code": "lk",
        "name": "Sri Lanka"
      },
      {
        "code": "mm",
        "name": "Myanmar"
      },
      {
        "code": "af",
        "name": "Afghanistan"
      },
      {
        "code": "am",
        "name": "Armenia"
      },
      {
        "code": "bd",
        "name": "Bangladesh"
      },
      {
        "code": "qa",
        "name": "Qatar"
      },
      {
        "code": "tm",
        "name": "Turkmenistan"
      }
    ]
  },
  {
    "title": "Africa (11 countries)",
    "countries": [
      {
        "code": "ml",
        "name": "Mali"
      },
      {
        "code": "ng",
        "name": "Nigeria"
      },
      {
        "code": "ug",
        "name": "Uganda"
      },
      {
        "code": "et",
        "name": "Ethiopia"
      },
      {
        "code": "ke",
        "name": "Kenya"
      },
      {
        "code": "tz",
        "name": "Tanzania"
      },
      {
        "code": "ma",
        "name": "Morocco"
      },
      {
        "code": "sh",
        "name": "Saint Helena, Ascension and Tristan da Cunha"
      },
      {
        "code": "bj",
        "name": "Benin"
      },
      {
        "code": "gh",
        "name": "Ghana"
      },
      {
        "code": "za",
        "name": "South Africa"
      }
    ]
  },
  {
    "title": "North America (4 countries)",
    "countries": [
      {
        "code": "bb",
        "name": "Barbados"
      },
      {
        "code": "tt",
        "name": "Trinidad and Tobago"
      },
      {
        "code": "us",
        "name": "United States"
      },
      {
        "code": "lc",
        "name": "Saint Lucia"
      }
    ]
  },
  {
    "title": "South America (1 country)",
    "countries": [
      {
        "code": "gy",
        "name": "Guyana"
      }
    ]
  }
];

const About = () => {
  usePageMeta("About", "Sidona Green helps financial institutions and corporations integrate ESG principles into core strategy. Founded by Kongkona Sarma, with work in 27 countries.", "/about");
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!document.querySelector('link[href*="leaflet"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet/dist/leaflet.css";
      document.head.appendChild(link);
    }

    if (!window.L && !document.querySelector('script[src*="leaflet"]')) {
      const script = document.createElement("script");
      script.src = "https://unpkg.com/leaflet/dist/leaflet.js";
      script.onload = initMap;
      document.head.appendChild(script);
    } else if (window.L) {
      initMap();
    }

    function initMap() {
      if (!mapContainer.current || map.current) return;

      map.current = window.L.map(mapContainer.current, { scrollWheelZoom: false }).setView([20, 0], 2);
      window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
      }).addTo(map.current);

      const locations = [
              { name: "United Kingdom", lat: 54.7023545, lng: -3.2765753 },
              { name: "India", lat: 22.3511148, lng: 78.6677428 },
              { name: "Nepal", lat: 28.3780464, lng: 83.9999901 },
              { name: "Bhutan", lat: 27.549511, lng: 90.5119273 },
              { name: "Sri Lanka", lat: 7.873054, lng: 80.771797 },
              { name: "Myanmar", lat: 17.1750495, lng: 95.9999652 },
              { name: "Afghanistan", lat: 33.7680065, lng: 66.2385139 },
              { name: "Armenia", lat: 40.7696272, lng: 44.6736646 },
              { name: "Mali", lat: 16.3700359, lng: -2.2900239 },
              { name: "Nigeria", lat: 9.6000359, lng: 7.9999721 },
              { name: "Uganda", lat: 1.5333554, lng: 32.2166578 },
              { name: "Ethiopia", lat: 10.2116702, lng: 38.6521203 },
              { name: "Kenya", lat: 1.4419683, lng: 38.4313975 },
              { name: "Tanzania", lat: -6.5247123, lng: 35.7878438 },
              { name: "Morocco", lat: 31.1728205, lng: -7.3362482 },
              { name: "Barbados", lat: 13.1500331, lng: -59.5250305 },
              { name: "Trinidad and Tobago", lat: 10.7466905, lng: -61.0840075 },
              { name: "Guyana", lat: 4.8417097, lng: -58.6416891 },
              { name: "United States", lat: 39.7837304, lng: -100.445882 },
              { name: "Saint Helena, Ascension and Tristan da Cunha", lat: -37.2465, lng: -12.4870385 },
              { name: "Benin", lat: 9.5293472, lng: 2.2584408 },
              { name: "Bangladesh", lat: 24.4769288, lng: 90.2934413 },
              { name: "Ghana", lat: 8.0300284, lng: -1.0800271 },
              { name: "Qatar", lat: 25.3336984, lng: 51.2295295 },
              { name: "Saint Lucia", lat: 13.8250489, lng: -60.975036 },
              { name: "South Africa", lat: -28.8166236, lng: 24.991639 },
              { name: "Turkmenistan", lat: 39.3763807, lng: 59.3924609 }
            ];

      locations.forEach(function (location) {
        window.L.circleMarker([location.lat, location.lng], { radius: 7, color: "#1b2433", weight: 2, fillColor: "#ea580c", fillOpacity: 0.95 }).addTo(map.current!).bindPopup(location.name);
      });
    }

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, []);

  return (
    <Layout>
      <PageHead eyebrow="About" title={<>Helping finance move to <span className="sg-mark">ESG and climate</span> resilience</>} />

      <section className="sg-section">
        <div className="sg-wrap grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="sg-prose">
            <p>
              Sidona Green is dedicated to helping financial institutions and corporations navigate the evolving landscape of
              ESG and climate finance. With a deep commitment to sustainability and resilience, our work centers on integrating
              environmental, social, and governance (ESG) principles into core business and investment strategies.
            </p>
            <p>
              We support banks, impact investors, microfinance institutions (MFIs) and non-banking financial companies (NBFCs) in
              their Net-Zero transitions including climate risk assessments, and the measurement of financial emissions and
              developing strategies to build their green portfolios. Sidona Green also offers bespoke training and workshops on ESG
              integration and climate measurement/reporting teams with the knowledge and tools to drive meaningful change in
              their organisations.
            </p>
            <p>
              With deep expertise and a hands-on approach, Sidona Green is your partner on the journey toward sustainable
              finance and climate resilience.
            </p>
          </div>
          <aside className="sg-card self-start">
            <p className="sg-eyebrow mb-3">In numbers</p>
            <p className="sg-num">27</p>
            <p className="mb-5 mt-1 text-[var(--sg-muted)]">countries of engagement</p>
            <p className="sg-num">20+</p>
            <p className="mt-1 text-[var(--sg-muted)]">years of founder experience</p>
          </aside>
        </div>
      </section>

      <section className="sg-section alt">
        <div className="sg-wrap">
          <p className="sg-eyebrow mb-3">Founder</p>
          <h2 className="sg-display sg-h2 mb-10">Kongkona Sarma</h2>
          <div className="grid items-start gap-10 md:grid-cols-[0.7fr_1.3fr]">
            <div className="sg-photo aspect-[4/5] max-w-sm">
              <img src="/images/profile.png" alt="Kongkona Sarma" width={600} height={750} loading="lazy" />
            </div>
            <div className="sg-prose">
              <p>
                Sidona Green was founded by Kongkona Sarma, a seasoned expert with over 20 years of experience in the financial services industry and strategy consulting. It brings a global perspective grounded in practical, on-the-ground implementation.
              </p>
              <p>
                With extensive experience in sustainable finance and impact measurement, Kongkona has worked with a diverse range of financial institutions including impact investors, MFIs, sovereign wealth funds, and asset management firms to integrate ESG considerations into their core strategies and investment decisions. Her expertise encompasses ESG reporting standards, climate taxonomies, and impact management frameworks, helping organizations navigate their sustainability journeys with practical, actionable insights.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sg-section">
        <div className="sg-wrap">
          <p className="sg-eyebrow mb-3">Where we have worked</p>
          <h2 className="sg-display sg-h2 mb-8">International engagements</h2>
          <div className="sg-map">
            <div ref={mapContainer} className="h-[420px] w-full rounded-[18px] border-2 border-[var(--sg-ink)]" role="region" aria-label="Map of countries where Sidona Green has worked" />
          </div>
          <div className="mt-10 grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
            {continents.map((c) => (
              <div key={c.title} className="sg-card plain">
                <h3 className="sg-display mb-4 text-[1.25rem] text-[var(--sg-orange-deep)]">{c.title}</h3>
                <ul>
                  {c.countries.map((k) => (
                    <li key={k.code} className="mb-2 flex items-center gap-2.5 text-[0.98rem]">
                      <img src={`https://flagcdn.com/24x18/${k.code}.png`} alt="" width={24} height={18} loading="lazy" />
                      {k.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
