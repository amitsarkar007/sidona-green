import { regions } from "@/content/experience";

const Regions = () => (
  <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
    {regions.map((r) => (
      <section key={r.title} aria-labelledby={`r-${r.title.split(" ")[0]}`}>
        <h3 id={`r-${r.title.split(" ")[0]}`} className="sg-display mb-3 text-[1.25rem] text-[var(--sg-orange-deep)]">{r.title}</h3>
        <ul className="sg-list">
          {r.countries.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </section>
    ))}
  </div>
);
export default Regions;
