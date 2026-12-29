import { businesses } from "../businesses";
import { articles } from "./news";
import { jobs } from "./jobs";
import { guides } from "../guides";
export const company = [
  ["/company/", "Our company", "History, voting shares and employee ownership"],
  [
    "/responsibility/",
    "Energy & operations",
    "Solar facilities, fleet and dairy processing",
  ],
  ["/visit/", "Visit headquarters", "102 Fulton St, Wausau, Wisconsin"],
  ["/careers/", "Careers", "Open positions, pay and employee benefits"],
  ["/newsroom/", "Newsroom", "News and stories from AAC"],
  ["/for-farms/", "For farmers", "Start selling, pickup and financing"],
  ["/help/", "Help center", "Shopping, cards, delivery and farm support"],
  [
    "/careers/benefits/",
    "Employee benefits",
    "Pay caps, family leave, retirement contributions 401(k) Roth HSA medical insurance and ownership",
  ],
  ["/privacy/", "Privacy", "Site preferences, storage and data"],
  ["/accessibility/", "Accessibility", "Keyboard controls and reduced motion"],
  [
    "/newsroom/fact-sheet/",
    "Company fact sheet",
    "Press media resources company facts data download PDF",
  ],
  [
    "/for-farms/#listing",
    "Preview a listing",
    "FarmKit seller pricing product availability gross sales pickup",
  ],
];
export const businessLinks = businesses.map((b) => [
  "/businesses/" + b.slug + "/",
  b.name,
  guides[b.slug].intro,
]);
export const directory = [
  ...company.map((row) => [...row, "Company"]),
  ...businessLinks.map((row) => [...row, "Business"]),
  ...articles.map((a) => [
    "/newsroom/" + a.slug + "/",
    a.title,
    a.deck,
    "Newsroom",
  ]),
  ...jobs.map((j) => [
    "/careers/" + j.id.toLowerCase() + "/",
    j.title,
    j.location + " " + j.team + " " + j.id,
    "Careers",
  ]),
  ...businesses.flatMap((b) =>
    guides[b.slug].questions.map(([q, a], i) => [
      "/businesses/" + b.slug + "/#answer-" + i,
      q,
      a,
      b.name,
    ]),
  ),
];
