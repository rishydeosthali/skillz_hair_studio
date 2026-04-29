/**
 * Client review snippets adapted for the site (same reviewers & barbers as Google).
 * Tone: North Seattle / SKILLZ voice — not verbatim listing copy.
 */
export type ClientReview = {
  id: string;
  name: string;
  rating: 5;
  text: string;
  date: string;
  context?: string | null;
  /** Optional line under the name (e.g. Local Guide stats) */
  meta: string | null;
};

export const GOOGLE_REVIEWS_SEARCH_URL =
  "https://www.google.com/maps/search/?api=1&query=SKILLZ+Hair+Studio+Seattle+WA";

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: "valerie-casper",
    name: "Valerie Casper",
    rating: 5,
    date: "3 months ago",
    context: "Kid's haircut",
    meta: "Local Guide · 29 reviews · 2 photos",
    text: "Ethan has cut my son's hair twice now and both times it came out exactly how we asked. He listens, takes his time, and my son actually likes going in.",
  },
  {
    id: "david-evans",
    name: "David Evans",
    rating: 5,
    date: "2 months ago",
    context: "Fade",
    meta: "Local Guide · 23 reviews · 3 photos",
    text: "First time here and DJ got me right. Clean fade, easy atmosphere, and the shop didn't feel rushed. I'll definitely come back.",
  },
  {
    id: "zeth-peterka",
    name: "Zeth Peterka",
    rating: 5,
    date: "4 months ago",
    context: "Men's haircut",
    meta: "1 review",
    text: "A friend told me to try this place and I'm glad I did. They don't rush you, and the cut matched the reference I showed way better than most spots I've tried.",
  },
  {
    id: "n-g",
    name: "N G",
    rating: 5,
    date: "1 month ago",
    context: "Lineup and taper",
    meta: null,
    text: "DJ always gets the lines sharp. I appreciate that he checks in during the cut instead of just assuming. Already booked my next appointment.",
  },
  {
    id: "david-tandara",
    name: "david tandara",
    rating: 5,
    date: "5 months ago",
    context: "Regular haircut",
    meta: null,
    text: "Price is in line with other shops nearby, but the attention to detail here is better. It felt like they cared more about the result than getting me out of the chair fast.",
  },
  {
    id: "mikhail-fedorov",
    name: "Mikhail Fedorov",
    rating: 5,
    date: "6 months ago",
    context: "Buzz cut",
    meta: null,
    text: "Got my first buzz cut here and JR did a great job. Even all the way around, clean fade, and no patchy spots. Simple cut but not as easy as it looks.",
  },
  {
    id: "traevon-blocker",
    name: "Traevon Blocker",
    rating: 5,
    date: "2 months ago",
    context: "Fade and beard",
    meta: "Local Guide · 22 reviews · 1 photo",
    text: "JR Reyes did my fade and beard and both were on point. Good conversation too. Solid experience every time I've been in.",
  },
  {
    id: "alex-johnson",
    name: "Alex Johnson",
    rating: 5,
    date: "7 months ago",
    context: "Taper",
    meta: "9 reviews",
    text: "Ronel gave me a taper before going out that night and it held up really well. Clean work and one of the few spots in North Seattle I'd recommend without hesitation.",
  },
  {
    id: "nader-ali-kaifa",
    name: "nader ali kaifa",
    rating: 5,
    date: "3 months ago",
    context: "Repeat client",
    meta: "3 reviews",
    text: "This was my third visit and they've been consistent every time. The shape grows out clean and still looks good after a week or two.",
  },
];

/** @deprecated use CLIENT_REVIEWS */
export const BOOKSY_PUBLIC_REVIEWS = CLIENT_REVIEWS;

export type BooksyPublicReview = ClientReview;
