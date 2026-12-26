import { BUSINESS } from "../data";

export function Footer() {
  return (
    <footer className="bg-cedar-deep text-paper">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="m-0 font-serif text-[1.35rem]">{BUSINESS.name}</p>
          <p className="mt-3 mb-0 text-sage-soft">
            Residential landscaping in Federal Way, WA {BUSINESS.zip}
          </p>
          <p className="mt-5 mb-0">
            <a className="text-paper" href={BUSINESS.phoneHref}>
              {BUSINESS.phoneDisplay}
            </a>
          </p>
          <p className="mt-2 mb-0 [overflow-wrap:anywhere]">
            <a className="text-paper" href={BUSINESS.emailHref}>
              {BUSINESS.email}
            </a>
          </p>
        </div>
        <p className="m-0 max-w-sm text-[0.98rem] text-sage-soft md:justify-self-end">
          This is a working website preview prepared for Nature Breeze
          Landscaping.
        </p>
      </div>
    </footer>
  );
}
