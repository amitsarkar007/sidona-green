import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "@/components/Layout";
import { usePageMeta } from "@/lib/usePageMeta";

const NotFound = () => {
  const location = useLocation();
  usePageMeta("Page not found", "This page does not exist.", location.pathname);

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <section className="sg-section">
        <div className="sg-wrap text-center">
          <p className="sg-num mb-4">404</p>
          <h1 className="sg-display mb-4 text-4xl">Page not found</h1>
          <p className="sg-lead mb-8">The page you are looking for does not exist.</p>
          <Link to="/" className="sg-btn">Return to home</Link>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
