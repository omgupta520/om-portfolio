import { techGroups } from "../data/portfolio";

const TechBento = () => {
  return (
    <section id="stack" className="py-24">
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="section-label">Tech Stack</p>
          <h2 className="section-title">A focused stack for modern product engineering.</h2>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {techGroups.map((group, index) => (
            <article key={group.title} className={`card card-hover p-6 ${index === 1 ? "md:col-span-2" : ""} ${index === 3 ? "md:col-span-2" : ""}`}>
              <h3 className="text-xl font-medium tracking-tight text-neutral-950 dark:text-white">{group.title}</h3>
              <p className="mt-3 text-sm leading-6 text-neutral-500 dark:text-neutral-400">{group.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-600 dark:border-neutral-800 dark:text-neutral-300">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechBento;
