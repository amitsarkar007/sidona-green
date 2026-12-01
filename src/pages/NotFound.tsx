import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { useSeo } from "@/lib/useSeo";
import { services } from "@/content/site";

const NotFound = () => {
  useSeo({ title: "Page not found", description: "This page does not exist on the Sidona Green website.", path: "/404", noindex: true });
  return (
    <Layout>
      <section className="sg-section">
        <div className="sg-wrap max-w-2xl">
          <p className="sg-num mb-4">404</p>
          <h1 className="sg-display mb-4 text-4xl">That page could not be found</h1>
          <p className="sg-lead mb-8">The address may have changed or been typed incorrectly. These pages may help:</p>
          <ul className="sg-list mb-8">
            <li><Link to="/" className="sg-link">Home</Link></li>
            <li><Link to="/services" className="sg-link">Services</Link>: {services.map((s) => s.title).join(", ")}</li>
            <li><Link to="/about" className="sg-link">About</Link></li>
            <li><Link to="/global-experience" className="sg-link">Global Experience</Link></li>
            <li><Link to="/contact" className="sg-link">Contact</Link></li>
            <li><Link to="/sitemap" className="sg-link">Sitemap</Link></li>
          </ul>
          <Link to="/" className="sg-btn">Return to home</Link>
        </div>
      </section>
    </Layout>
  );
};
export default NotFound;
