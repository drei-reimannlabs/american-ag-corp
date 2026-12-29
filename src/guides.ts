import { tiers } from "./data/card";
import type { businesses } from "./businesses";
export type Slug = (typeof businesses)[number]["slug"];
type Guide = {
  hero: string;
  intro: string;
  heading: string;
  photo: string;
  alt: string;
  steps: [string, string][];
  feature: string;
  story: string;
  questions: [string, string][];
  related: Slug[];
};
type CardGuide = Pick<Guide, "hero" | "intro" | "questions" | "related">;
export const guides: Record<Exclude<Slug, "farmkit-card">, Guide> & {
  "farmkit-card": CardGuide;
} = {
  "farmkit-market": {
    hero: "market",
    intro:
      "Shop directly from farms in all 50 states. Find what’s in season, pay online and pick up on the farm’s schedule.",
    heading: "A Saturday market, seven days a week.",
    photo: "corn",
    alt: "Sunlight between rows of growing corn",
    steps: [
      [
        "Find a grower",
        "Start close to home. Look for farms within a drive you’d be happy to make and check what each has ready for harvest. The market stays open around the clock, even when the farm stand closes.",
      ],
      [
        "Plan your order",
        "Compare the amount of food in each listing. A bunch, a pound and a full box of the same crop can suit very different households. Check the farm’s pickup times before paying online.",
      ],
      [
        "Choose how to get it",
        "Collect your order directly from the grower or choose delivery where a participating Midwest farm serves your address. The marketplace reaches all 50 states. The delivery fleet operates in the Midwest.",
      ],
    ],
    feature: "Selling your first harvest",
    story:
      "Start with what you can reliably pack. For a first crop of sweet corn, decide how many dozens you can pick, set aside time to fill orders and choose pickup hours around fieldwork. If you join FarmKit Distribution, you also choose when our trucks collect your orders.",
    questions: [
      [
        "How many people use the market?",
        "More than 150,000 sellers are active on FarmKit Market. We serve 35 million active customers daily and 120 million active customer accounts each month.",
      ],
      [
        "Can I order after the farm closes?",
        "Yes. Order and pay online at any hour, then collect your purchase during the farm’s pickup window.",
      ],
      [
        "What fees should I plan for?",
        "FarmKit Card purchases carry no FarmKit transaction fee. Other cards carry a 2.9% fee. Midwest delivery is $2.50 per item. FarmKit Card Reserve includes the first ten delivered items each month.",
      ],
    ],
    related: ["farmkit-distribution", "farmkit-card"],
  },
  "farmkit-distribution": {
    hero: "warehouse",
    intro:
      "Midwest farms choose when we collect their orders. We deliver to customers in 2–3 business days for $2.50 per product.",
    heading: "From Monday’s sale to the front door.",
    photo: "solar",
    alt: "Solar panels in an open field",
    steps: [
      [
        "Prepare orders on the farm",
        "Participating farms sign up for on-site hardware to test, verify and package products before pickup. Build packing time into the harvest schedule so orders are ready when the truck arrives.",
      ],
      [
        "Set a pickup schedule",
        "The farm sets the collection schedule. Our team picks up packed orders and brings them into the Midwest network of 35 large hubs and more than 350 distribution centers.",
      ],
      [
        "Deliver to the customer",
        "A Monday sale can reach a customer on Wednesday or Thursday in a typical business week. The same per-product fee applies throughout our Midwest delivery area, regardless of distance.",
      ],
    ],
    feature: "Solar power from the hub to the road",
    story:
      "AAC owns and runs every distribution center and vehicle in the network. More than 75,000 employees keep it moving. We build our all-electric fleet in partnership with Scout Motors. Solar power runs the centers and charges the vehicles, with solar canopies over every parking lot.",
    questions: [
      [
        "Does nationwide shopping mean nationwide delivery?",
        "FarmKit Market serves all 50 states. FarmKit Distribution serves the Midwest only. Outside that network, look for farm pickup on Market.",
      ],
      [
        "Who handles packing?",
        "The farm tests, verifies and packages the product on site with the supplied hardware. AAC handles collection, transport and delivery.",
      ],
      [
        "Will a longer route cost more?",
        "No. Each item costs $2.50 to deliver anywhere in our Midwest network. Pay with FarmKit Card Reserve for free delivery on up to ten items per month.",
      ],
    ],
    related: ["farmkit-market", "farmkit-growth"],
  },
  "farmkit-capital": {
    hero: "wheat",
    intro:
      "Lines of credit for active FarmKit farms, with interest rates as low as 1.99%. Cover costs that arrive before your crop sells.",
    heading: "When seed comes before sales.",
    photo: "tractor",
    alt: "A tractor working across a field of grain",
    steps: [
      [
        "Map the gap",
        "Write down when you need to pay for seed, feed, fuel and labor. Next, place expected sales on the same calendar. Look for the weeks when expenses come due before sales bring cash in.",
      ],
      [
        "Estimate what you need",
        "If supplies cost $12,000 and you have $4,000 available after reserves, the gap is $8,000. Use that gap as a starting point when comparing the cost of a credit line.",
      ],
      [
        "Test a late harvest",
        "Run the numbers again with sales arriving a month later. A longer borrowing period increases interest even if you buy exactly the same amount of seed.",
      ],
    ],
    feature: "One season or a new building?",
    story:
      "A credit line can cover a short wait between a supplier invoice and a harvest payment. A new packing shed may take several seasons to earn back its cost. FarmKit Growth offers planning, grants and larger term loans for that kind of expansion.",
    questions: [
      [
        "Who is Capital for?",
        "FarmKit Capital offers lines of credit to farms active on the FarmKit platform.",
      ],
      [
        "Is 1.99% the rate every farm pays?",
        "It’s the lowest stated rate. Use the rate and repayment terms offered to your farm when deciding how much to borrow.",
      ],
      [
        "What should I compare?",
        "Compare the cost over the same borrowing period, including fees, when payments fall due and what happens if you need to carry the balance longer.",
      ],
    ],
    related: ["farmkit-growth", "farmkit-market"],
  },
  "farmkit-card": {
    hero: "payment",
    intro:
      "Compare Harvest, Lavender and Reserve. Pay through FarmKit Payments, earn cash back on Visa and American Express and explore Reserve delivery benefits.",
    questions: [
      [
        "Who can get a FarmKit Card?",
        "Farms and shoppers can choose a metal debit or credit card in any tier. Debit draws on available funds. Credit uses a line of credit you repay later. Both earn the same rewards within a tier.",
      ],
      [
        "Does the card cover delivery?",
        "Reserve covers delivery on up to ten items each calendar month within FarmKit Distribution’s Midwest network. Multiple orders count toward the same ten items. After that, delivery is $2.50 per item. Unused items don’t carry over. Harvest and Lavender pay the standard rate.",
      ],
      [
        "How does the card choose a payment network?",
        "FarmKit Payments handles purchases on FarmKit. Elsewhere, the merchant’s category determines the network. American Express handles dining and travel. Visa handles other purchases, including groceries, fuel and farm supplies.",
      ],
      [
        "How do I earn cash back points?",
        tiers
          .map(
            (t) =>
              t.name +
              " earns " +
              t.visa +
              "× on Visa and " +
              t.amex +
              "× on American Express.",
          )
          .join(" ") +
          " Redeem 100 points for $1 cash back. FarmKit Payments purchases skip the 2.9% transaction fee and earn no points.",
      ],
      [
        "What does each tier cost?",
        tiers
          .map(
            (t) =>
              t.name +
              (t.annual
                ? " costs $" + t.annual + " a year."
                : " has no annual fee."),
          )
          .join(" ") +
          " Paid tiers increase the points earned on both outside networks. Interest on a credit balance is separate from the annual fee.",
      ],
    ],
    related: ["farmkit-market", "farmkit-capital"],
  },
  "farmkit-growth": {
    hero: "seedlings",
    intro:
      "FarmKit Growth makes large term loans for buildings and equipment, offers grants and helps farms plan expansions.",
    heading: "From a construction quote to a term loan",
    photo: "fields",
    alt: "Long rows of farmland at sunset",
    steps: [
      [
        "Start with a constraint",
        "Name the problem first. If you turn away orders because the cooler is full, record how much produce goes unsold each week. Compare the value of those orders with the cost of adding cold storage.",
      ],
      [
        "Build the full budget",
        "Growth planning covers more than the equipment price. For a walk-in cooler, include site work, electrical upgrades and installation. Estimate ongoing electricity, maintenance and extra packing hours separately.",
      ],
      [
        "Size the loan",
        "FarmKit Growth lends for larger projects that take years to pay for themselves. Subtract your cash contribution and any grant already awarded. Compare the remaining principal across loan terms. A longer term can lower each payment while increasing total interest.",
      ],
    ],
    feature: "Plan for the first slow season",
    story:
      "A larger cooler may let you fill more orders in July while sitting nearly empty in January. Compare monthly sales with operating costs and loan payments through winter. If the numbers depend on a perfect harvest, price a smaller first phase.",
    questions: [
      [
        "What does FarmKit Growth offer?",
        "Farms can use growth planning services, pursue grants and explore large-scale loans for expansion.",
      ],
      [
        "Do I need a grant to apply for a large loan?",
        "No. You can pursue a term loan on its own. For example, a farm can use $250,000 in cash and a $1 million loan to build a $1.25 million barn. A grant, if awarded, could reduce the principal.",
      ],
      [
        "What happens in a loan review?",
        "Bring construction or equipment quotes, a project timeline and records of seasonal income and expenses. Our team reviews how the farm would cover payments while the work is underway and after the expansion opens.",
      ],
      [
        "How is Growth different from Capital?",
        "Growth focuses on expansion projects. Capital offers a line of credit for farms active on FarmKit, which can help with shorter seasonal gaps.",
      ],
      [
        "What figures are useful for planning?",
        "Gather current sales by season, supplier estimates, available cash and expected operating costs. Separate confirmed grant funding from applications still under review.",
      ],
    ],
    related: ["farmkit-capital", "farmkit-distribution"],
  },
  bestwest: {
    hero: "cattle",
    intro:
      "Dairy from FarmKit farms, processed in Wisconsin and Michigan and sold at Target stores across the Midwest.",
    heading: "A regional route to the dairy case.",
    photo: "solar",
    alt: "Solar array collecting sunlight",
    steps: [
      [
        "It starts on FarmKit farms",
        "The milk behind BestWest comes from farms on the same platform where families buy directly from growers. BestWest gives those farms another way to reach households through grocery stores.",
      ],
      [
        "Processed in the Great Lakes region",
        "AAC operates the Wisconsin and Michigan plants that process all BestWest dairy. Both states are part of the regional supply chain, from the farms supplying milk to the stores carrying the finished products.",
      ],
      [
        "Find BestWest at Target",
        "Look for the BestWest name in the refrigerated dairy section at Target locations across the Midwest. Check your preferred store’s selection before making a special trip.",
      ],
    ],
    feature: "Sunlight powers the plants",
    story:
      "All BestWest dairy processing takes place at fully solar-powered AAC plants. That commitment covers the processing facilities in Wisconsin and Michigan. Our separate FarmKit Distribution network also uses solar energy to run its centers and charge its electric fleet.",
    questions: [
      [
        "Where can I buy BestWest?",
        "Target locations across the Midwest carry BestWest dairy. The store locator can help you find a nearby branch. Check with that location for specific products.",
      ],
      [
        "Where does the milk come from?",
        "FarmKit farms supply the milk. AAC operates the plants where the milk is processed into BestWest dairy products.",
      ],
      [
        "Can I buy directly from a local farm instead?",
        "FarmKit Market lets you shop by farm and choose pickup. Check the individual farm’s listings for current availability. BestWest is the retail brand sold through Target.",
      ],
    ],
    related: ["farmkit-market", "farmkit-distribution"],
  },
};
