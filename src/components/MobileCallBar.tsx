import { BUSINESS } from "../data";

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-cedar px-4 py-3 md:hidden">
      <a
        className="flex min-h-12 items-center justify-center bg-paper px-4 text-[1.05rem] font-semibold text-cedar no-underline"
        href={BUSINESS.phoneHref}
      >
        Call {BUSINESS.phoneDisplay}
      </a>
    </div>
  );
}
