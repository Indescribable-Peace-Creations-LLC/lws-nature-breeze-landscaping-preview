export const BUSINESS = {
  name: "Nature Breeze Landscaping",
  phoneDisplay: "(253) 332-5707",
  phoneHref: "tel:+12533325707",
  email: "naturebreezelandscaping@gmail.com",
  emailHref: "mailto:naturebreezelandscaping@gmail.com",
  city: "Federal Way",
  state: "WA",
  zip: "98003",
  rating: "4.5",
  reviewCount: "32",
} as const;

export const SERVICE_CITIES = [
  "Federal Way",
  "Auburn",
  "Kent",
  "Milton",
  "Tacoma",
] as const;

export const SERVICES = [
  {
    id: "landscaping",
    title: "Residential landscaping",
    summary: "Landscaping work for residential properties.",
  },
  {
    id: "lawn",
    title: "Lawn maintenance",
    summary: "Lawn care for homes in the service area.",
  },
  {
    id: "cleanup",
    title: "Yard cleanups",
    summary: "Cleanup work for residential yards.",
  },
  {
    id: "mulching",
    title: "Mulching",
    summary: "Mulching for residential yards.",
  },
  {
    id: "pruning",
    title: "Pruning",
    summary: "Pruning as part of residential yard care.",
  },
  {
    id: "outdoor",
    title: "Outdoor care",
    summary: "General outdoor care around the home.",
  },
] as const;
