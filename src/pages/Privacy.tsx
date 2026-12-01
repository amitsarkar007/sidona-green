import Layout from "@/components/Layout";
import PageHead from "@/components/PageHead";
import { useSeo } from "@/lib/useSeo";
import { pages, site } from "@/content/site";

const crumbs = [{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" }];

const Privacy = () => {
  const p = pages.find((x) => x.path === "/privacy")!;
  useSeo({ title: p.title, description: p.description, path: "/privacy", crumbs });
  return (
    <Layout>
      <PageHead eyebrow="Privacy" crumbs={crumbs} title="Privacy notice">How this website handles your information.</PageHead>
      <section className="sg-section">
        <div className="sg-wrap sg-prose max-w-3xl">
          <h2 className="sg-display mb-3 text-[1.5rem]">Enquiries</h2>
          <p>If you use the contact form, the details you enter (name, email address, organisation, phone number, subject and message) are sent by email to {site.email} through the FormSubmit service, so that Sidona Green can reply. They are used only to respond to your enquiry.</p>
          <h2 className="sg-display mb-3 mt-8 text-[1.5rem]">Cookies and tracking</h2>
          <p>This website does not use analytics, advertising or tracking cookies. If you choose a light or dark theme, that choice is saved in your browser's local storage on your device only.</p>
          <h2 className="sg-display mb-3 mt-8 text-[1.5rem]">Third-party content</h2>
          <p>The Media page embeds YouTube videos (using YouTube's privacy-enhanced domain) and shows images from news sites. Those providers may receive your IP address when you load the page.</p>
          <h2 className="sg-display mb-3 mt-8 text-[1.5rem]">Contact</h2>
          <p>Sidona Green Consulting, {site.addressLine}. Company number {site.companyNumber}. Email <a className="sg-link" href={`mailto:${site.email}`}>{site.email}</a>.</p>
          <p className="text-sm">This notice describes how the site works today. It is not legal advice and should be reviewed by the company.</p>
        </div>
      </section>
    </Layout>
  );
};
export default Privacy;
