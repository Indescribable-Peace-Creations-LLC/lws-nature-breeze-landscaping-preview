import { SERVICES } from "../data";

export function Services() {
  const featured = SERVICES[0];
  const pair = SERVICES.slice(1, 3);
  const rest = SERVICES.slice(3);

  return (
    <section
      id="services"
      className="bg-paper-warm"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
        <div className="max-w-2xl">
          <h2
            id="services-heading"
            className="m-0 font-serif text-[1.9rem] leading-tight font-medium text-cedar"
          >
            Work around the yard
          </h2>
          <p className="mt-4 mb-0 text-ink-soft">
            These are the services Nature Breeze Landscaping offers for
            residential properties.
          </p>
        </div>

        <article className="mt-10 bg-cedar px-6 py-8 text-paper md:px-10 md:py-10">
          <h3 className="m-0 font-serif text-[1.7rem] font-medium">
            {featured.title}
          </h3>
          <p className="mt-3 mb-0 max-w-2xl text-[1.1rem] text-sage-soft">
            {featured.summary}
          </p>
        </article>

        <div className="mt-5 grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
          {pair.map((service, index) => (
            <article
              key={service.id}
              className={
                index === 0
                  ? "bg-paper px-6 py-7"
                  : "bg-sage-soft px-6 py-7"
              }
            >
              <h3 className="m-0 font-serif text-[1.4rem] font-medium text-cedar">
                {service.title}
              </h3>
              <p className="mt-3 mb-0 text-ink-soft">{service.summary}</p>
            </article>
          ))}
        </div>

        <ul className="mt-8 mb-0 list-none space-y-0 p-0">
          {rest.map((service) => (
            <li
              key={service.id}
              className="grid gap-1 py-5 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8"
            >
              <h3 className="m-0 text-[1.15rem] font-semibold text-cedar">
                {service.title}
              </h3>
              <p className="m-0 text-ink-soft">{service.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
