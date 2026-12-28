import { issue, address, numbers, facts } from "../data/facts";

export function GET() {
  const contents = [
    "American Agriculture Corporation | Company facts | " + issue,
    address,
    "",
    "FarmKit Market",
    ...numbers.map(([n, label]) => n + " " + label.toLowerCase()),
    ...facts.map(([title, copy]) => "\n" + title + "\n" + copy),
  ].join("\n");
  return new Response(contents + "\n", {
    headers: { "Content-Type": "text/plain; charset=UTF-8" },
  });
}
