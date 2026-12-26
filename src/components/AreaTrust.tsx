import { BUSINESS, SERVICE_CITIES } from "../data";

export function AreaTrust() {
  return (
    <section id="area" className="bg-paper" aria-labelledby="area-heading">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:gap-16 md:py-20">
        <div>
          <h2
            id="area-heading"
            className="m-0 font-serif text-[1.9rem] leading-tight font-medium text-cedar"
          >
            Federal Way and nearby cities
          </h2>
          <p className="mt-4 mb-0 max-w-xl text-ink-soft">
            Nature Breeze Landscaping is based in Federal Way, WA {BUSINESS.zip}{" "}
            and serves South King County and North Pierce County.
          </p>
          <ul className="mt-8 mb-0 grid list-none grid-cols-2 gap-x-6 gap-y-3 p-0 text-[1.15rem] sm:grid-cols-3">
            {SERVICE_CITIES.map((city) => (
              <li key={city} className="text-ink">
                {city}
              </li>
            ))}
          </ul>
          <p className="mt-6 mb-0 text-ink-soft">
            Also serving South King / North Pierce County.
          </p>
        </div>

        <aside
          className="bg-paper-warm px-6 py-8"
          aria-labelledby="reviews-heading"
        >
          <h2
            id="reviews-heading"
            className="m-0 font-serif text-[1.45rem] font-medium text-cedar"
          >
            Google Maps rating
          </h2>
          <p className="mt-5 mb-0 font-serif text-[3.4rem] leading-none text-cedar">
            {BUSINESS.rating}
          </p>
          <p className="mt-3 mb-0 text-[1.1rem] text-ink">
            stars across {BUSINESS.reviewCount} Google Maps reviews
          </p>
          <p className="mt-5 mb-0 text-ink-soft">
            This rating is the public Google Maps score for Nature Breeze
            Landscaping.
          </p>
        </aside>
      </div>
    </section>
  );
}
