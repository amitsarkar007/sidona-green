import type { ReactNode } from "react";

const PageHead = ({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) => (
  <section className="border-b border-[var(--sg-line)]">
    <div className="sg-wrap py-16 md:py-20">
      <p className="sg-eyebrow mb-4">{eyebrow}</p>
      <h1 className="sg-display max-w-3xl text-[clamp(2.3rem,5.5vw,4rem)]">{title}</h1>
      {children && <p className="sg-lead mt-6 max-w-2xl">{children}</p>}
    </div>
  </section>
);

export default PageHead;
