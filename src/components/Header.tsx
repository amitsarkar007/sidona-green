import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { nav, site } from "@/content/site";
import ThemeToggle from "./ThemeToggle";

const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const current = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  const links = nav.filter((n) => n.path !== "/contact");

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--sg-line)] bg-[var(--sg-cream)]/95 backdrop-blur">
      <a href="#main" className="sg-skip">Skip to main content</a>
      <div className="sg-wrap flex h-20 items-center justify-between gap-4">
        <Link to="/" aria-label="Sidona Green home" className="shrink-0 rounded bg-white px-1.5 py-1">
          <img src={site.logo} alt="Sidona Green Consulting" className="h-11 w-auto" width={222} height={48} />
        </Link>

        <nav className="sg-nav hidden items-center gap-6 xl:gap-8 lg:flex" aria-label="Main">
          {links.map((n) => (
            <Link key={n.path} to={n.path} aria-current={current(n.path) ? "page" : undefined}>{n.nav}</Link>
          ))}
          <ThemeToggle />
          <Link to="/contact" className="sg-btn small">Get in touch</Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--sg-line)] lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="sg-nav sg-wrap flex flex-col gap-1 border-t border-[var(--sg-line)] pb-5 pt-3 lg:hidden" aria-label="Mobile">
          {links.map((n) => (
            <Link key={n.path} to={n.path} aria-current={current(n.path) ? "page" : undefined} className="py-2.5 text-lg" style={{ display: "block" }}>
              {n.nav}
            </Link>
          ))}
          <div className="mt-3 flex items-center justify-between gap-4">
            <Link to="/contact" className="sg-btn">Get in touch</Link>
            <ThemeToggle />
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
