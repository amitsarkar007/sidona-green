import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import Layout from "@/components/Layout";
import PageHead from "@/components/PageHead";
import { Link } from "react-router-dom";
import { useSeo } from "@/lib/useSeo";
import { pages, site } from "@/content/site";

const Contact = () => {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }];
  const pg = pages.find((x) => x.path === "/contact")!;
  useSeo({ title: pg.title, description: pg.description, path: "/contact", crumbs });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    for (const [k, label] of [["firstName", "first name"], ["lastName", "last name"], ["email", "email address"], ["subject", "subject"], ["message", "message"]] as const) {
      if (!String(fd.get(k) ?? "").trim()) next[k] = `Please enter your ${label}.`;
    }
    const em = String(fd.get("email") ?? "").trim();
    if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) next.email = "Please enter a valid email address, for example name@example.com.";
    setErrors(next);
    if (Object.keys(next).length) { (document.getElementById(Object.keys(next)[0]) as HTMLElement | null)?.focus(); return; }
    setIsSubmitting(true);
    setFailed(false);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(`https://formsubmit.co/${site.email}`, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setIsSubmitted(true);
        form.reset();
      } else {
        throw new Error("Form submission failed");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setFailed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <PageHead eyebrow="Contact" crumbs={crumbs} title={<>Let's talk about your <span className="sg-mark">ESG and climate goals</span></>}>
        Get in touch to discuss how Sidona Green can help your organization achieve its ESG and climate goals.
      </PageHead>

      <section className="sg-section">
        <div className="sg-wrap grid items-start gap-10 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="sg-card">
            <p className="mb-8 text-[var(--sg-muted)]">
              Ready to transform your business with sustainable finance solutions? Contact me today to discuss how I can help your organization achieve its ESG and climate goals.
            </p>

            {isSubmitted ? (
              <div className="py-6 text-center" role="status">
                <p className="mb-5 rounded-md border border-[var(--sg-green-deep)] bg-[var(--sg-cream)] px-4 py-4 font-semibold text-[var(--sg-green-deep)]">
                  Thank you for your message! We'll get back to you soon.
                </p>
                <button className="sg-btn" onClick={() => setIsSubmitted(false)}>Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <input type="text" name="_honey" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" />
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="sg-field">
                    <label htmlFor="firstName">First name *</label>
                    <input id="firstName" name="firstName" aria-invalid={errors.firstName ? "true" : "false"} aria-describedby={errors.firstName ? "firstName-err" : undefined} type="text" required autoComplete="given-name" />
                    {errors.firstName && <p id="firstName-err" className="sg-err">{errors.firstName}</p>}
                  </div>
                  <div className="sg-field">
                    <label htmlFor="lastName">Last name *</label>
                    <input id="lastName" name="lastName" aria-invalid={errors.lastName ? "true" : "false"} aria-describedby={errors.lastName ? "lastName-err" : undefined} type="text" required autoComplete="family-name" />
                    {errors.lastName && <p id="lastName-err" className="sg-err">{errors.lastName}</p>}
                  </div>
                </div>
                <div className="sg-field">
                  <label htmlFor="email">Email address *</label>
                  <input id="email" name="email" aria-invalid={errors.email ? "true" : "false"} aria-describedby={errors.email ? "email-err" : undefined} type="email" required autoComplete="email" />
                    {errors.email && <p id="email-err" className="sg-err">{errors.email}</p>}
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="sg-field">
                    <label htmlFor="company">Company or organization</label>
                    <input id="company" name="company" type="text" autoComplete="organization" />
                  </div>
                  <div className="sg-field">
                    <label htmlFor="phone">Phone number</label>
                    <input id="phone" name="phone" type="tel" autoComplete="tel" />
                  </div>
                </div>
                <div className="sg-field">
                  <label htmlFor="subject">Subject *</label>
                  <input id="subject" name="subject" aria-invalid={errors.subject ? "true" : "false"} aria-describedby={errors.subject ? "subject-err" : undefined} type="text" required />
                    {errors.subject && <p id="subject-err" className="sg-err">{errors.subject}</p>}
                </div>
                <div className="sg-field">
                  <label htmlFor="message">Message *</label>
                  <textarea id="message" name="message" aria-invalid={errors.message ? "true" : "false"} aria-describedby={errors.message ? "message-err" : undefined} required rows={6} placeholder="Tell us about your ESG and sustainability goals..." />
                    {errors.message && <p id="message-err" className="sg-err">{errors.message}</p>}
                </div>
                {failed && (
                  <p role="alert" className="rounded-md border border-red-700 px-4 py-3 text-[#b3261e] dark:text-[#ff9b91]">
                    Sorry, that did not send. Please try again or email <a className="sg-link" href={`mailto:${site.email}`}>{site.email}</a>.
                  </p>
                )}
                <p className="text-sm text-[var(--sg-muted)]">We use your details only to reply to your enquiry. See the <Link className="sg-link" to="/privacy">privacy notice</Link>.</p>
                <button type="submit" disabled={isSubmitting} className="sg-btn">
                  {isSubmitting ? "Sending..." : "Send message"}
                </button>
              </form>
            )}
          </div>

          <aside className="sg-card plain">
            <p className="sg-eyebrow mb-4">Details</p>
            <ul className="space-y-4">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--sg-green-deep)]" /> {site.addressLine}</li>
              <li className="flex gap-3"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-[var(--sg-green-deep)]" /> <a className="sg-link break-all" href={`mailto:${site.email}`}>{site.email}</a></li>
              <li className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-[var(--sg-green-deep)]" /> <a className="sg-link" href={site.phoneHref}>{site.phone}</a></li>
            </ul>
          </aside>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
