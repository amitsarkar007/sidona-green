import type { ReactNode } from "react";
import { Link } from "react-router-dom";

const PageHead = ({ eyebrow, title, children, crumbs }: { eyebrow: string; title: ReactNode; children?: ReactNode; crumbs?: { name: string; path: string }[] }) => (
  <section className="border-b border-[var(--sg-line)]">
    <div className="sg-wrap py-14 md:py-20">
      {crumbs && crumbs.length > 1 && (
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[var(--sg-muted)]">
          <ol className="flex flex-wrap items-center gap-2">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i < crumbs.length - 1 ? <Link to={c.path} className="underline underline-offset-2">{c.name}</Link> : <span aria-current="page">{c.name}</span>}
              </li>
            ))}
          </ol>
        </nav>
      )}
      <p className="sg-eyebrow mb-4">{eyebrow}</p>
      <h1 className="sg-display max-w-3xl text-[clamp(2.2rem,5.2vw,3.9rem)]">{title}</h1>
      {children && <p className="sg-lead mt-6 max-w-2xl">{children}</p>}
    </div>
  </section>
);
export default PageHead;
