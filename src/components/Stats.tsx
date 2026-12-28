import { stats } from "../data/portfolio";

const Stats = () => (
  <section aria-labelledby="stats-title" className="py-10 md:py-12">
    <div className="shell grid gap-10 lg:grid-cols-[1fr_2.4fr] lg:items-center">
      <h2
        id="stats-title"
        className="text-2xl leading-snug font-bold tracking-tight md:text-3xl"
      >
        The work in numbers
      </h2>
      <dl className="grid gap-8 sm:grid-cols-3">
        {stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 max-w-52">{label}</dt>
            <dd className="text-6xl leading-none font-bold tracking-tight text-accent-text">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Stats;
