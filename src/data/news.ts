export const articles = [
  {
    slug: "farm-pickup",
    date: "2026-12-08",
    topic: "Distribution",
    image: "aisle",
    alt: "A long aisle between stocked warehouse shelves",
    title: "What happens after a farm closes its last box?",
    deck: "Follow a Monday order from Marathon County to a front door in Madison, with a stop at the charging canopy along the way.",
    by: "Distribution desk",
    related: "farmkit-distribution",
    body: [
      [
        "Monday, 7:30 a.m.",
        "The first decision about a delivery happens on the farm. A grower looks at the work still to do, from washing roots to sorting eggs, and chooses when an AAC driver should pull in. A truck arriving before the last box is ready can cost the packing crew an hour at its busiest time.",
        "In this example, a customer in Madison has ordered apples, honey and eggs. The grower uses the equipment we supply on site to test and verify the products, then packs them for the afternoon collection.",
      ],
      [
        "Monday afternoon",
        "The driver takes the boxes into FarmKit Distribution. At the receiving center the next question is which outbound load can take them south. The trip shares space with orders from other farms bound for the same part of Wisconsin.",
        "The network includes 35 hubs and more than 350 distribution centers. Hubs bring together longer routes. The centers handle the local work at either end.",
      ],
      [
        "Wednesday in Madison",
        "An electric vehicle takes the order on the final leg. At the center, the parking canopy that shelters the vehicle also collects energy for charging. AAC owns and operates the fleet and builds its electric vehicles in partnership with Scout Motors.",
        "Three products cost $7.50 to deliver. A customer just down the road from the farm pays the same fee for the same order. For customers who prefer to make the drive, farm pickup is still an option on Market.",
      ],
    ],
  },
  {
    slug: "ownership-at-aac",
    date: "2026-10-16",
    topic: "Company",
    image: "team",
    alt: "Colleagues discussing work at a meeting table",
    title: "Who owns American Agriculture Corporation?",
    deck: "Employees hold 90% of the company. Here’s how that ownership works alongside founder voting rights.",
    by: "People & benefits",
    related: "careers",
    body: [
      [
        "A question we hear in interviews",
        "If employees own 90% of AAC, do they cast 90% of its votes? No. Economic ownership and shareholder voting rights are separate at our privately held Wisconsin company.",
      ],
      [
        "After the first year",
        "Employees become eligible for ownership benefits after one year of employment. The 90% figure describes the share employees hold together. It doesn’t specify the size of any individual employee’s stake.",
        "For an individual calculation, the details that matter include the employment start date and the terms of the employee’s ownership benefit. Employees should use their own plan documents when making personal financial decisions.",
      ],
      [
        "The remaining share",
        "Ethan Reimann holds the other 10% of the company and 100% of its voting shares. Decisions that require a shareholder vote rest with him. You won’t find AAC shares on a public exchange.",
      ],
    ],
  },
  {
    slug: "wisconsin-harvest",
    date: "2026-08-21",
    topic: "Market",
    image: "tomatoes",
    alt: "A bowl of ripe tomatoes handed from a grower to a shopper",
    title: "The late-summer pickup guide",
    deck: "A field guide to shopping by the dozen, the pound and the box during Wisconsin’s busiest weeks.",
    by: "FarmKit Market editors",
    related: "farmkit-market",
    body: [
      [
        "Start with the unit",
        "A price beside a photograph can only tell you so much. A dozen ears of sweet corn, a mixed box of tomatoes and a pound of carrots each take up a different amount of space. Read the unit before multiplying the quantity.",
      ],
      [
        "Work backward from supper",
        "For a Saturday cookout, pick a time when someone can bring the order straight home. Bring a cooler for eggs and dairy and a shallow crate for tomatoes. Keep the heavier roots and melons underneath softer produce.",
        "If you’re putting up sauce for winter, ask about processing tomatoes. A slightly uneven crop can be just right for the pot. Find out how much the box weighs before committing to several.",
      ],
      [
        "Know which stop is yours",
        "Check the farm name, pickup address and collection window before leaving. A town can have several farms with roadside stands. The grower listed on the order is the one packing your food.",
      ],
    ],
  },
  {
    slug: "solar-at-work",
    date: "2026-06-04",
    topic: "Energy",
    image: "solar",
    alt: "Rows of photovoltaic panels in a field",
    title: "The second job of a parking lot",
    deck: "Why our distribution centers put solar panels above parked vehicles as well as on site.",
    by: "Facilities team",
    related: "responsibility",
    body: [
      [
        "Between routes",
        "A delivery vehicle spends part of its day in a marked space waiting for its next run. Putting solar panels over those spaces lets a distribution center collect energy without taking a second piece of land out of use.",
        "Shade is useful on a summer afternoon. The larger benefit comes from serving two loads at once. The facility needs power for sorting and handling orders, and the fleet needs power to get back on the road.",
      ],
      [
        "What the crew watches",
        "A facilities technician compares the power coming from the system with the building load and the charging schedule. A vehicle leaving in an hour needs a different plan from one parked overnight. A blocked charging bay can matter just as much as a cloudy afternoon.",
      ],
      [
        "Where the claim stops",
        "All of our distribution centers run on solar power. Our Wisconsin and Michigan dairy processing plants do too. Those statements describe specific operations. They don’t measure the full footprint of producing food on independent farms or bringing it home from a store.",
      ],
    ],
  },
  {
    slug: "first-market",
    date: "2026-03-12",
    topic: "Company",
    image: "stand",
    alt: "Flowers and vegetables arranged at a market stall",
    title: "Twelve years after the first pickup",
    deck: "The idea behind Farm Kit took shape in Wausau in 2014. The first question was what shoppers would do after the stand closed.",
    by: "Company archive",
    related: "company",
    body: [
      [
        "The hours nobody kept",
        "A farm stand could be open on a Saturday morning while a customer worked a shift across town. Both might be free on Tuesday, with no easy way to arrange a pickup. That small scheduling problem was where Ethan Reimann started.",
      ],
      [
        "An order at any hour",
        "At 17, Ethan built the first version of Farm Kit through Reimann Labs LLC. A customer could find a local farm and order food at night. The grower could set a time to hand it over. Online payment came later.",
        "By 2016 the software earned Ethan a living. At 19 he formed Farm Kit Corporation. Farms across Wisconsin joined, followed by growers in neighboring states.",
      ],
      [
        "Today",
        "FarmKit Market now operates in all 50 states. Midwest farms can also arrange a collection by an AAC driver. Even after twelve years, the starting point is a grower deciding what’s ready to sell and when it can leave the farm.",
      ],
    ],
  },
];
export function newsDate(date: string) {
  return new Date(date + "T12:00:00Z").toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
