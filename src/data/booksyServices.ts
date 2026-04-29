/** SKILLZ Hair Studio — Seattle, WA · theCut booking */
export const BOOKSY_BUSINESS_URL =
  "https://app.thecut.co/barbers/Clipperskillz";

export type BooksyService = {
  title: string;
  description: string;
  price: string;
  listPrice: string;
  duration: string;
};

export const BOOKSY_SERVICES: BooksyService[] = [
  {
    title: "Men's Haircut",
    description:
      "Clipper and shear work, shape-up, and style. Message on Booksy if you have questions.",
    price: "$40.50",
    listPrice: "$45",
    duration: "35 min",
  },
  {
    title: "Men's Haircut with Beard",
    description:
      "Haircut with beard — fade, beard blended and lined up for a sharp, finished look.",
    price: "$45.00",
    listPrice: "$50",
    duration: "40 min",
  },
  {
    title: "Beard Shaping",
    description:
      "Beard fades, line-up, and detail work — keeps facial hair crisp between full cuts.",
    price: "$22.50",
    listPrice: "$25",
    duration: "20 min",
  },
  {
    title: "Full Service",
    description:
      "Haircut, beard work, eyebrows, and facial — complete grooming in one visit.",
    price: "$58.50",
    listPrice: "$65",
    duration: "50 min",
  },
];

/** @deprecated use BOOKSY_SERVICES */
export const BOOKSY_POPULAR_SERVICES = BOOKSY_SERVICES.slice(0, 3);
/** @deprecated use BOOKSY_SERVICES */
export const BOOKSY_OTHER_SERVICES = BOOKSY_SERVICES;
