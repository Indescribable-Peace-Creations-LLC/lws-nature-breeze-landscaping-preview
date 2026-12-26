import { BUSINESS } from "../data";

export function Header() {
  return (
    <header className="bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 sm:px-8 md:flex-row md:items-center md:justify-between">
        <a
          href="#main"
          className="font-serif text-[1.2rem] leading-tight text-cedar no-underline"
        >
          {BUSINESS.name}
        </a>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <nav aria-label="Page">
            <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-[16px]">
              <li>
                <a className="text-ink no-underline hover:text-cedar" href="#services">
                  Services
                </a>
              </li>
              <li>
                <a className="text-ink no-underline hover:text-cedar" href="#area">
                  Service area
                </a>
              </li>
              <li>
                <a className="text-ink no-underline hover:text-cedar" href="#estimate">
                  Estimate
                </a>
              </li>
            </ul>
          </nav>
          <a
            className="inline-flex min-h-12 w-full items-center justify-center bg-cedar px-4 text-[16px] font-semibold text-paper no-underline sm:w-auto"
            href={BUSINESS.phoneHref}
          >
            Call {BUSINESS.phoneDisplay}
          </a>
        </div>
      </div>
    </header>
  );
}
