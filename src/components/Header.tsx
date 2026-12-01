import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { nav } from "@/lib/site";

const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const current = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--sg-line)] bg-[var(--sg-cream)]/95 backdrop-blur">
      <a href="#main" className="sg-skip">Skip to main content</a>
      <div className="sg-wrap flex h-20 items-center justify-between">
        <Link to="/" aria-label="Sidona Green home">
          <img src="/images/logo.png" alt="Sidona Green Consulting" className="h-12 w-auto" width={222} height={48} />
        </Link>

        <nav className="sg-nav hidden items-center gap-8 lg:flex" aria-label="Main">
          {nav.filter((n) => n.href !== "/contact").map((n) => (
            <Link key={n.href} to={n.href} aria-current={current(n.href) ? "page" : undefined}>{n.name}</Link>
          ))}
          <Link to="/contact" className="sg-btn small" style={{ color: "#fff" }}>Contact</Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-full border-2 border-[var(--sg-ink)] p-2 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="sg-nav sg-wrap flex flex-col gap-1 border-t border-[var(--sg-line)] pb-4 pt-2 lg:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <Link key={n.href} to={n.href} onClick={() => setOpen(false)} aria-current={current(n.href) ? "page" : undefined}
              className="py-2 text-lg" style={{ display: "block" }}>
              {n.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
