import { type FormEvent, useId, useState } from "react";
import { BUSINESS, SERVICE_CITIES, SERVICES } from "../data";

type FieldName = "name" | "phone" | "email" | "city" | "service" | "details";

const emptyErrors: Record<FieldName, string> = {
  name: "",
  phone: "",
  email: "",
  city: "",
  service: "",
  details: "",
};

function validate(form: HTMLFormElement): Record<FieldName, string> {
  const data = new FormData(form);
  const next = { ...emptyErrors };
  const name = String(data.get("name") ?? "").trim();
  const phone = String(data.get("phone") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const city = String(data.get("city") ?? "").trim();
  const service = String(data.get("service") ?? "").trim();
  const details = String(data.get("details") ?? "").trim();

  if (!name) next.name = "Enter your name.";
  if (!phone) next.phone = "Enter a phone number.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    next.email = "Enter a valid email address, or leave this blank.";
  }
  if (!city) next.city = "Choose a city.";
  if (!service) next.service = "Choose a service.";
  if (!details) next.details = "Describe the work you need.";

  return next;
}

export function EstimateForm() {
  const formId = useId();
  const [errors, setErrors] = useState(emptyErrors);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const next = validate(form);
    setErrors(next);

    const firstInvalid = (Object.keys(next) as FieldName[]).find(
      (key) => next[key],
    );
    if (firstInvalid) {
      const field = form.elements.namedItem(firstInvalid);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    setSubmitted(true);
  }

  function clearError(name: FieldName) {
    setErrors((current) =>
      current[name] ? { ...current, [name]: "" } : current,
    );
  }

  return (
    <section
      id="estimate"
      className="bg-paper-warm"
      aria-labelledby="estimate-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-14 md:py-20">
        <div>
          <h2
            id="estimate-heading"
            className="m-0 font-serif text-[1.9rem] leading-tight font-medium text-cedar"
          >
            Request an estimate
          </h2>
          <p className="mt-4 mb-0 text-ink-soft">
            Use this preview form to outline the work. To reach the business
            now, call {BUSINESS.phoneDisplay} or email {BUSINESS.email}.
          </p>
        </div>

        {submitted ? (
          <div
            className="bg-paper px-6 py-8"
            role="status"
            aria-live="polite"
            data-testid="estimate-confirmation"
          >
            <h3 className="m-0 font-serif text-[1.45rem] font-medium text-cedar">
              Preview request recorded on this page
            </h3>
            <p className="mt-4 mb-0 text-ink-soft">
              This form is a client-side preview and did not send your details.
              Call{" "}
              <a className="text-cedar" href={BUSINESS.phoneHref}>
                {BUSINESS.phoneDisplay}
              </a>{" "}
              or email{" "}
              <a className="text-cedar [overflow-wrap:anywhere]" href={BUSINESS.emailHref}>
                {BUSINESS.email}
              </a>{" "}
              to contact Nature Breeze Landscaping directly.
            </p>
          </div>
        ) : (
          <form
            className="bg-paper px-5 py-6 sm:px-7 sm:py-8"
            aria-labelledby="estimate-heading"
            method="post"
            action="#estimate"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="grid gap-5">
              <div>
                <label className="mb-1.5 block font-semibold" htmlFor={`${formId}-name`}>
                  Name
                </label>
                <input
                  id={`${formId}-name`}
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? `${formId}-name-error` : undefined}
                  onInput={() => clearError("name")}
                />
                {errors.name ? (
                  <p className="field-error" id={`${formId}-name-error`}>
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label className="mb-1.5 block font-semibold" htmlFor={`${formId}-phone`}>
                  Phone
                </label>
                <input
                  id={`${formId}-phone`}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                  aria-invalid={errors.phone ? true : undefined}
                  aria-describedby={errors.phone ? `${formId}-phone-error` : undefined}
                  onInput={() => clearError("phone")}
                />
                {errors.phone ? (
                  <p className="field-error" id={`${formId}-phone-error`}>
                    {errors.phone}
                  </p>
                ) : null}
              </div>

              <div>
                <label className="mb-1.5 block font-semibold" htmlFor={`${formId}-email`}>
                  Email <span className="font-normal text-ink-soft">(optional)</span>
                </label>
                <input
                  id={`${formId}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? `${formId}-email-error` : undefined}
                  onInput={() => clearError("email")}
                />
                {errors.email ? (
                  <p className="field-error" id={`${formId}-email-error`}>
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label className="mb-1.5 block font-semibold" htmlFor={`${formId}-city`}>
                  City
                </label>
                <select
                  id={`${formId}-city`}
                  name="city"
                  required
                  defaultValue=""
                  aria-invalid={errors.city ? true : undefined}
                  aria-describedby={errors.city ? `${formId}-city-error` : undefined}
                  onChange={() => clearError("city")}
                >
                  <option value="" disabled>
                    Select a city
                  </option>
                  {SERVICE_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                  <option value="South King / North Pierce County">
                    South King / North Pierce County
                  </option>
                </select>
                {errors.city ? (
                  <p className="field-error" id={`${formId}-city-error`}>
                    {errors.city}
                  </p>
                ) : null}
              </div>

              <div>
                <label className="mb-1.5 block font-semibold" htmlFor={`${formId}-service`}>
                  Service
                </label>
                <select
                  id={`${formId}-service`}
                  name="service"
                  required
                  defaultValue=""
                  aria-invalid={errors.service ? true : undefined}
                  aria-describedby={
                    errors.service ? `${formId}-service-error` : undefined
                  }
                  onChange={() => clearError("service")}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {SERVICES.map((service) => (
                    <option key={service.id} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
                {errors.service ? (
                  <p className="field-error" id={`${formId}-service-error`}>
                    {errors.service}
                  </p>
                ) : null}
              </div>

              <div>
                <label className="mb-1.5 block font-semibold" htmlFor={`${formId}-details`}>
                  Work needed
                </label>
                <textarea
                  id={`${formId}-details`}
                  name="details"
                  required
                  aria-invalid={errors.details ? true : undefined}
                  aria-describedby={
                    errors.details ? `${formId}-details-error` : undefined
                  }
                  onInput={() => clearError("details")}
                />
                {errors.details ? (
                  <p className="field-error" id={`${formId}-details-error`}>
                    {errors.details}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-start">
              <button
                className="inline-flex min-h-12 shrink-0 items-center justify-center bg-cedar px-5 font-semibold text-paper"
                type="submit"
              >
                Preview Request
              </button>
              <p className="m-0 text-[0.98rem] text-ink-soft">
                This form is a client-side preview. Call {BUSINESS.phoneDisplay}{" "}
                or email {BUSINESS.email} directly.
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
