import map from "@/content/worldmap.json";

/** Static SVG map: no third-party requests, works without JavaScript. The country lists below it carry the same information. */
const WorldMap = ({ count }: { count: number }) => (
  <svg className="sg-map" viewBox={map.viewBox} role="img" aria-label={`World map highlighting the ${count} countries and territories of engagement. The same list is given by region below.`}>
    <path className="land" d={map.land} />
    <path className="engaged" d={map.engaged} />
    {map.dots.map((d) => (
      <circle key={d.name} className="dot" cx={d.x} cy={d.y} r={d.polygon ? 2.6 : 4.5} />
    ))}
  </svg>
);
export default WorldMap;
