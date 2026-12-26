import { BUSINESS } from "../data";

export function Hero() {
  return (
    <section className="bg-paper" aria-labelledby="hero-heading">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-[minmax(0,1.35fr)_minmax(16rem,0.85fr)] md:items-stretch md:gap-10 md:py-16">
        <div className="flex flex-col justify-center">
          <h1
            id="hero-heading"
            className="m-0 max-w-xl font-serif text-[2.15rem] leading-[1.15] font-medium text-cedar sm:text-[2.7rem]"
          >
            Lawn and yard care for homes in Federal Way
          </h1>
          <p className="mt-5 mb-0 max-w-xl text-[1.125rem] text-ink-soft">
            Nature Breeze Landscaping handles residential landscaping, lawn
            maintenance, yard cleanups, mulching, pruning, and outdoor care in
            Federal Way and nearby cities.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              className="inline-flex min-h-12 items-center justify-center bg-cedar px-5 text-[1.05rem] font-semibold text-paper no-underline"
              href={BUSINESS.phoneHref}
            >
              Call {BUSINESS.phoneDisplay}
            </a>
            <a
              className="inline-flex min-h-12 items-center justify-center border border-cedar px-5 text-[1.05rem] font-semibold text-cedar no-underline"
              href="#estimate"
            >
              Request an estimate
            </a>
          </div>
        </div>

        <aside className="hero-panel flex flex-col justify-between px-6 py-7 text-paper md:min-h-[22rem]">
          <div>
            <p className="m-0 font-serif text-[1.45rem] leading-snug">
              Based in Federal Way, WA {BUSINESS.zip}
            </p>
            <p className="mt-3 mb-0 text-[1.05rem] text-sage-soft">
              Serving Federal Way, Auburn, Kent, Milton, Tacoma, and South King
              / North Pierce County.
            </p>
          </div>
          <div className="mt-8">
            <p className="m-0 text-[1.05rem]">
              <a className="text-paper underline" href={BUSINESS.phoneHref}>
                {BUSINESS.phoneDisplay}
              </a>
            </p>
            <p className="mt-2 mb-0 text-[1.05rem] [overflow-wrap:anywhere]">
              <a className="text-paper underline" href={BUSINESS.emailHref}>
                {BUSINESS.email}
              </a>
            </p>
            <p className="mt-5 mb-0 text-[1.05rem] text-sage-soft">
              {BUSINESS.rating} stars from {BUSINESS.reviewCount} Google Maps
              reviews
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
