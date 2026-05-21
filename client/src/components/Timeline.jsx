import { timeline } from "../data/portfolio";

const Timeline = () => {
  return (
    <section id="journey" className="py-24">
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="section-label">Experience</p>
          <h2 className="section-title">A simple timeline of engineering growth.</h2>
        </div>

        <div className="mt-14 border-l border-neutral-200 dark:border-neutral-800">
          {timeline.map((item) => (
            <article key={`${item.year}-${item.title}`} className="relative pb-12 pl-8 last:pb-0">
              <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-neutral-950 dark:bg-white" />
              <p className="text-sm font-medium text-neutral-500">{item.year}</p>
              <h3 className="mt-2 text-xl font-medium tracking-tight text-neutral-950 dark:text-white">{item.title}</h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-500 dark:text-neutral-400">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
