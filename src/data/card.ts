// Fees are annual USD. Outside FarmKit each point is worth one cent.
export const tiers = [
  {
    name: "Harvest",
    annual: 0,
    visa: 1,
    amex: 2,
    freeItems: 0,
    finish: "Champagne steel",
  },
  {
    name: "Lavender",
    annual: 95,
    visa: 2,
    amex: 3,
    freeItems: 0,
    finish: "Lavender steel",
  },
  {
    name: "Reserve",
    annual: 249,
    visa: 3,
    amex: 4,
    freeItems: 10,
    finish: "Black titanium",
  },
] as const;
export type Tier = (typeof tiers)[number];
export const reserve = tiers[2];
export const deliveryCents = 250;
export const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
export const money = (cents: number) => dollars.format(cents / 100);
export const feeCents = (cents: number) => Math.round((cents * 29) / 1000);
export const points = (cents: number, rate: number) =>
  Math.round((cents * rate) / 100);
export function coveredItems(items: number, tier: Tier, used = 0) {
  return Math.min(items, Math.max(0, tier.freeItems - used));
}
export function yearlyValue(
  tier: Tier,
  farm: number,
  visa: number,
  amex: number,
  items: number,
) {
  const feeSavings = feeCents(farm) * 12;
  const visaPoints = points(visa, tier.visa) * 12;
  const amexPoints = points(amex, tier.amex) * 12;
  const shipping = coveredItems(items, tier) * deliveryCents * 12;
  const net =
    feeSavings + visaPoints + amexPoints + shipping - tier.annual * 100;
  return { feeSavings, visaPoints, amexPoints, shipping, net };
}
