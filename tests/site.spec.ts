import { expect, test } from "@playwright/test";
import { readdirSync, readFileSync } from "node:fs";

const routes = readdirSync("dist", { recursive: true, encoding: "utf8" })
  .filter((path) => path.endsWith(".html"))
  .map((path) => "/" + path.replace("index.html", ""));
for (const width of [320, 390, 960, 1024, 1440]) {
  test("Static pages at " + width + "px", async ({ page }) => {
    test.setTimeout(100000);
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await page.setViewportSize({ width, height: 870 });
    expect(routes.length).toBeGreaterThanOrEqual(30);
    const links = new Set<string>();
    const targets = new Set<string>();
    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.ok(), route).toBe(true);
      await expect(page.locator("h1:visible")).toHaveCount(1);
      const data = await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          Array.from(document.images, (img) => {
            img.loading = "eager";
            return img.decode();
          }),
        );
        return {
          over: document.body.scrollWidth - innerWidth,
          anchors: Array.from(
            document.querySelectorAll("[id]"),
            (a) => location.pathname + "#" + a.id,
          ),
          links: Array.from(document.links)
            .filter(
              (a) =>
                a.origin === location.origin && !a.hasAttribute("download"),
            )
            .map((a) => a.pathname + a.hash),
        };
      });
      expect.soft(data.over, route).toBeLessThanOrEqual(1);
      expect
        .soft(data.anchors.length, route)
        .toEqual(new Set(data.anchors).size);
      targets.add(route);
      data.anchors.forEach((a) => targets.add(a));
      data.links.forEach((a) => links.add(a));
    }
    expect([...links].filter((a) => !targets.has(a))).toEqual([]);
    expect(errors).toEqual([]);
  });
}
test("Market pickup, delivery and card fees", async ({ page }) => {
  await page.goto("/businesses/farmkit-market/");
  await page.locator(".review").click();
  await expect(page.locator(".no-items")).toBeVisible();
  await page.locator(".review").click();
  for (const name of ["Honeycrisp", "Pasture-raised", "Wildflower"])
    await page
      .getByRole("button", { name: new RegExp("Add one " + name) })
      .click();
  await expect(page.locator(".basket-bottom b")).toHaveText("$20.75");
  await page.locator(".review").click();
  await page.selectOption("#collection", "250");
  await expect(page.locator(".basket-bottom b")).toHaveText("$28.25");
  await page.selectOption("#method", "other");
  await expect(page.locator("#surcharge")).toHaveText("$0.60");
  await expect(page.locator(".basket-bottom b")).toHaveText("$28.85");
  await page.locator(".seasons button").first().click();
  await expect(page.locator(".harvest:visible")).toContainText("Rhubarb");
});
test("Distribution route and day selection", async ({ page }) => {
  await page.goto("/businesses/farmkit-distribution/");
  await page.selectOption("#orderday", "Friday");
  await expect(page.locator(".ticket strong")).toHaveText(
    "Tuesday – Wednesday",
  );
  for (let n = 0; n < 3; n++) await page.locator(".next-scan").click();
  await expect(page.locator(".scan:visible")).toContainText("$7.50");
  await page.locator(".next-scan").click();
  await expect(page.locator(".scan:visible")).toContainText("Picked up");
});
test("Credit, card statements and CSV files", async ({ page }) => {
  for (const [type, filter, n] of [
    ["card", "FarmKit", 3],
    ["capital", "Draw", 3],
  ] as const) {
    await page.goto("/businesses/farmkit-" + type + "/");
    const statement = page.locator(".statement");
    await statement.locator("select").selectOption(filter);
    await expect(statement.locator("details:visible")).toHaveCount(n);
    await statement.locator("summary:visible").first().click();
    await expect(statement.locator("details[open] p")).toBeVisible();
    const downloaded = page.waitForEvent("download");
    await statement.locator("[download]").click();
    const csv = readFileSync(await (await downloaded).path(), "utf8");
    expect(csv.split("\r\n")).toHaveLength(type === "card" ? 6 : 5);
    expect(csv).toContain(type === "card" ? "FK-0712" : "IR-80");
  }
});
test("Project costs transfer, checklists and lot lookup", async ({ page }) => {
  await page.goto("/businesses/farmkit-growth/");
  await page.locator(".plan input").first().check();
  await expect(page.locator(".plan small")).toContainText("1 of 5");
  await page.getByRole("button", { name: "Greenhouse" }).click();
  await page.locator(".quote:visible a").click();
  await expect(page.locator(".planner output")).toHaveText("$37,500.00");
  await page.goto("/businesses/bestwest/");
  await page.selectOption("#lot", { index: 1 });
  await expect(page.locator(".lot:visible")).toContainText("Michigan");
});
test("Calculators validate edits and update examples", async ({ page }) => {
  for (const [slug, amount, result] of [
    ["distribution", "4", "$10.00"],
    ["growth", "25000", "$0.00"],
    ["capital", "10000", "$49.07"],
  ]) {
    await page.goto("/businesses/farmkit-" + slug + "/");
    await page.click("#tool-link");
    const input = page.locator(".inputs input").first();
    await input.fill(amount);
    await expect(page.locator("output")).toHaveText(result);
    await input.fill("-1");
    await expect(page.locator("output")).toHaveText("—");
    await page.locator(".examples button").last().click();
    await expect(page.locator(".examples p")).toBeVisible();
    await expect(page.locator("output")).not.toHaveText("—");
  }
});
test("Story archive, search, saved positions and clear filters", async ({
  page,
}) => {
  await page.goto("/newsroom/");
  await page.getByLabel("Topic").selectOption("Company");
  await expect(page.locator(".story-row:visible")).toHaveCount(2);
  await page.locator(".filterbar input").fill("no such headline");
  await expect(page.locator(".empty")).toBeVisible();
  await page.locator(".clear").click();
  await expect(page.locator(".story-row:visible")).toHaveCount(5);
  await page.locator('#nav a[href="/careers/"]').click();
  await page.getByLabel("Location").selectOption("Madison, WI");
  await expect(page.locator(".job-row:visible")).toHaveCount(1);
  await page.locator(".job-row:visible").click();
  await page.locator(".save").click();
  await page.locator(".back").click();
  await page.getByLabel("Saved roles only").check();
  await expect(page.locator(".job-row:visible")).toHaveCount(1);
  await page.locator(".job-row:visible").click();
  await page.getByRole("button", { name: "Remove saved role" }).click();
  await page.locator(".back").click();
  await page.getByLabel("Saved roles only").check();
  await expect(page.locator(".empty")).toBeVisible();
});
test("Mobile navigation, search and links to answers", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator("#menu").click();
  await page.locator("[aria-controls=products]").click();
  await page.locator("#products a").first().click();
  await expect(page.locator(".market-window")).toBeVisible();
  await page.locator(".open-search").click();
  await page.locator("#query").fill("nationwide delivery");
  await page
    .locator(".matches a:visible")
    .filter({ hasText: "nationwide delivery" })
    .first()
    .click();
  await expect(page.locator("#questions details[open]")).toHaveCount(1);
  await page.locator(".open-search").click();
  await page.keyboard.press("Escape");
  await expect(page.locator("#find")).not.toBeVisible();
});
test("Motion, quick edits, back navigation and card configuration", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator(".hero h1")).toContainText("A farmers market");
  await page.locator("[aria-controls=products]").click();
  await page.locator('a[href="/businesses/farmkit-card/"]').first().click();
  await page.getByRole("button", { name: "Lavender", exact: true }).click();
  await page.getByRole("button", { name: "Credit", exact: true }).click();
  await expect(page.locator(".wallet .level")).toHaveText("Lavender");
  await page.locator(".turn").click();
  await expect(page.locator(".flip")).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".wallet [data-type]")).toHaveText("Credit");
  await page.locator(".spending input").first().fill("250");
  await page.locator(".spending input").first().fill("350");
  await expect(
    page.locator("[data-for=Lavender][data-value=feeSavings]"),
  ).toHaveText("$121.80");
  const q = page.locator("#questions summary").first();
  await q.click();
  await expect(page.locator("#questions details[open]")).toHaveCount(1);
  await q.click();
  await expect(page.locator("#questions details[open]")).toHaveCount(0);
  await page.goBack();
  await expect(page.locator(".hero h1")).toContainText("A farmers market");
});
test("Capital draw updates all time periods and the detailed planner", async ({
  page,
}) => {
  await page.goto("/businesses/farmkit-capital/");
  const range = page.getByRole("slider");
  await range.press("End");
  await expect(page.locator(".duration b")).toHaveText([
    "$32.71",
    "$65.42",
    "$98.14",
    "$130.85",
  ]);
  await expect(page.locator(".planner input").first()).toHaveValue("20000");
  await expect(page.locator("output")).toHaveText("$98.14");
  await expect(range).toHaveAttribute("aria-valuetext", "20000 dollars");
  await expect(
    page
      .locator(".duration b")
      .first()
      .evaluate((b) => b.getAnimations().length),
  ).resolves.toBe(0);
});
test("Article and role search, press sheet and farmer navigation", async ({
  page,
}) => {
  await page.goto("/company/");
  const sheet = page.waitForEvent("download");
  await page.locator("a[download]").click();
  expect(readFileSync(await (await sheet).path(), "utf8")).toContain("150,000");
  await page.goto("/for-farms/");
  await page.getByRole("button", { name: "Supply milk" }).click();
  await page.getByRole("link", { name: "Explore BestWest" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("BestWest");
  for (const [query, path] of [
    ["ownership", "/newsroom/"],
    ["Madison", "/careers/"],
  ]) {
    await page.locator(".open-search").click();
    await page.locator("#query").fill(query);
    await page
      .locator('.matches a[href^="' + path + '"]:visible')
      .first()
      .click();
    await expect(page).toHaveURL(new RegExp(path + ".+/"));
  }
});
test("Grower edits, rounding, invalid stock and reset", async ({ page }) => {
  await page.goto("/for-farms/#listing");
  const editor = page.locator("#listing");
  await editor.getByLabel("Product").selectOption({ index: 1 });
  await expect(editor.locator(".price")).toContainText("1 dozen");
  await expect(editor.locator("output")).toHaveText("$126.00");
  await editor.getByLabel("Price per pack").fill("2.49");
  await editor.getByLabel("Packs available").fill("3");
  await expect(editor.locator("output")).toHaveText("$7.47");
  await editor.getByLabel("Packs available").fill("1.5");
  await expect(editor.locator("output")).toHaveText("—");
  await editor.getByRole("button", { name: "Reset example" }).click();
  await expect(editor.locator("output")).toHaveText("$156.00");
  await expect(editor.locator("h3")).toHaveText("Honeycrisp apples");
});
test("Homepage keyboard controls and recovery from a broken link", async ({
  page,
}) => {
  await page.goto("/404.html");
  await page.getByRole("button", { name: "Search AAC" }).click();
  await page.locator("#query").fill("preview a listing");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/for-farms\/#listing/);
  await page.locator("header .brand").click();
  await expect(page.locator(".hero img")).toHaveCount(1);
  await expect(page.locator(".hero a")).toHaveCount(1);
  await page.locator(".hero a").press("Enter");
  await expect(page).toHaveURL(/#work$/);
  await page.locator('.learn[href*="farmkit-card"]').focus();
  await expect(page.locator(".card-tile")).toHaveClass(/selected/);
});
test("Answers animate in both directions and honor an interrupted close", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/help/");
  const question = page.locator("details").first();
  const frames = await question.evaluate((el: HTMLDetailsElement) => {
    const summary = el.querySelector("summary")!;
    summary.click();
    const opening = el.getAnimations()[0] as Animation;
    opening.currentTime = 100;
    const expandedHeight = el.getBoundingClientRect().height;
    summary.click();
    const closing = el.getAnimations()[0] as Animation;
    const active = closing.playState;
    closing.currentTime = 125;
    const closingHeight = el.getBoundingClientRect().height;
    summary.click();
    return { active, expandedHeight, closingHeight };
  });
  expect(frames.active).toBe("running");
  expect(frames.closingHeight).toBeLessThan(frames.expandedHeight);
  await question.evaluate(async (el) =>
    Promise.all(el.getAnimations().map((a) => a.finished)).then(() => {}),
  );
  await expect(question).toHaveJSProperty("open", true);
});
test("Metal finishes, network points and annual value across all tiers", async ({
  page,
}) => {
  await page.goto("/businesses/farmkit-card/");
  const metal = page.locator(".wallet .metal");
  await expect(metal.locator("img,svg")).toHaveCount(0);
  await expect(metal.locator(".front")).not.toHaveCSS(
    "background-image",
    /url\(/,
  );
  for (const [name, fee, points, total] of [
    ["Harvest", "No annual fee", "96 pts", "$160.20"],
    ["Lavender", "$95 annual fee", "169 pts", "$149.20"],
    ["Reserve", "$249 annual fee", "242 pts", "$319.20"],
  ]) {
    await page.locator("[data-choice=" + name + "]").click();
    await expect(metal).toHaveAttribute("data-metal", name);
    await expect(metal.locator(".level")).toHaveText(name);
    await expect(page.locator(".tier-copy")).toContainText(fee);
    await expect(page.locator(".balances b").last()).toHaveText(points);
    await expect(
      page.locator("[data-value=net][data-for=" + name + "]"),
    ).toHaveText(total);
  }
  await page.getByLabel("Items delivered by FarmKit").fill("16");
  await expect(
    page.locator("[data-value=shipping][data-for=Reserve]"),
  ).toHaveText("$300.00");
  await expect(
    page.locator("[data-value=shipping][data-for=Lavender]"),
  ).toHaveText("$0.00");
  await page.getByLabel("Items delivered by FarmKit").fill("-1");
  await expect(page.locator("[data-value=net][data-for=Reserve]")).toHaveText(
    "—",
  );
  for (const input of await page.locator(".spending input").all())
    await input.fill("0");
  await expect(page.locator("[data-value=net][data-for=Reserve]")).toHaveText(
    "-$249.00",
  );
  await page.selectOption("#statement-tier", "Harvest");
  await expect(page.locator(".balances b").first()).toHaveText("$206.95");
  await page.selectOption("#statement-tier", "Reserve");
  await expect(page.locator(".balances b").first()).toHaveText("$199.45");
  const downloaded = page.waitForEvent("download");
  await page.locator(".statement [download]").click();
  const csv = readFileSync(await (await downloaded).path(), "utf8");
  expect(csv).toContain("148 points");
  expect(csv).toContain("94 points");
  expect(csv).toContain("Free delivery on 3 items");
});
test("Reserve allowance applies only to remaining delivered items", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/businesses/farmkit-card/");
  await page.locator(".reserve-benefit a").click();
  await expect(page.locator("#method")).toHaveValue("Reserve");
  await expect(page.locator("#network")).toHaveText(
    "Processed by FarmKit Payments",
  );
  await expect(page.locator(".basket-bottom b")).toHaveText("$20.75");
  await page.selectOption("#used", "9");
  await expect(page.locator("#shipping")).toHaveText("$5.00");
  await expect(page.locator(".basket-bottom b")).toHaveText("$25.75");
  await page.selectOption("#used", "10");
  await expect(page.locator("#shipping")).toHaveText("$7.50");
  await page.selectOption("#used", "0");
  await page.selectOption("#method", "Lavender");
  await expect(page.locator("#shipping")).toHaveText("$7.50");
  await page.selectOption("#collection", "0");
  await expect(page.locator("#shipping")).toHaveText("$0.00");
  await expect(page.locator("#delivery-credit")).toBeHidden();
  await page.goto("/businesses/farmkit-distribution/");
  await page.locator(".inputs input").fill("12");
  await page.selectOption(".remaining", "10");
  await expect(page.locator("output")).toHaveText("$5.00");
});
test("Large loan monthly repayment, cash and grant offsets", async ({
  page,
}) => {
  await page.goto("/businesses/farmkit-growth/");
  await page.getByRole("button", { name: "Dairy barn" }).first().click();
  await page.locator(".quote:visible a").click();
  await expect(page.locator(".planner output")).toHaveText("$1,000,000.00");
  await expect(page.locator("[data-payment]")).toHaveText("$8,304.10");
  await page.getByLabel("Annual rate (%)").fill("0");
  await page.getByLabel("Term (years)").fill("10");
  await expect(page.locator("[data-payment]")).toHaveText("$8,333.33");
  await expect(page.locator("[data-interest]")).toHaveText("$0.00");
  await page.getByLabel("Confirmed grants ($)").fill("100000");
  await expect(page.locator("[data-repaid]")).toHaveText("$900,000.00");
  await expect(page.locator("[data-payment]")).toHaveText("$7,500.00");
  await page.getByLabel("Term (years)").fill("0");
  await expect(page.locator("[data-payment]")).toHaveText("—");
});
test("Job seekers can reach the benefits guide and calculate their retirement match", async ({
  page,
}) => {
  await page.goto("/careers/");
  await page.locator(".job-row").first().click();
  await page.locator('article a[href="/careers/benefits/"]').click();
  await page.locator('aside a[href="#retirement"]').click();
  await page.locator("#saving").press("ArrowRight");
  await expect(page.locator("#employer")).toHaveText("$210");
  await expect(page.locator("#combined")).toHaveText("$315");
  await page.locator("#saving").press("Home");
  await expect(page.locator("#combined")).toHaveText("$0");
  await expect(page.locator("#health")).toContainText("$5,000");
});

test("The monthly delivery allowance follows the estimate and stops at ten", async ({
  page,
}) => {
  await page.goto("/businesses/farmkit-card/");
  await page.locator('[data-choice="Lavender"]').click();
  await expect(page.locator('.comparison th[aria-current="true"]')).toHaveText(
    "Lavender",
  );
  const items = page.getByLabel("Items delivered by FarmKit");
  for (const [value, used, saved] of [
    ["0", 0, "$0.00"],
    ["3", 3, "$7.50"],
    ["12", 10, "$25.00"],
  ] as const) {
    await items.fill(value);
    await expect(page.locator(".units .used")).toHaveCount(used);
    await expect(page.locator("[data-quota]")).toHaveText(used + " of 10 used");
    await expect(page.locator("[data-credit]")).toHaveText(saved);
  }
  await items.fill("");
  await expect(page.locator("[data-credit]")).toHaveText("—");
  await expect(page.locator(".units .used")).toHaveCount(0);
});

test("Related business previews use matching frames for metal and photography", async ({
  page,
}) => {
  for (const width of [390, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/businesses/farmkit-market/");
    const previews = page.locator(".related a > :first-child");
    const [photo, card] = await previews.evaluateAll((elements) =>
      elements.map((el) => el.getBoundingClientRect().height),
    );
    expect(photo).toBeGreaterThan(100);
    expect(Math.abs(photo - card)).toBeLessThan(1);
  }
});

test("Project preparation and repayment charts expose their current values", async ({
  page,
}) => {
  await page.goto("/businesses/farmkit-growth/");
  const ready = page.getByRole("progressbar");
  await expect(ready).toHaveJSProperty("value", 0);
  await page.getByRole("checkbox").first().check();
  await expect(ready).toHaveJSProperty("value", 1);
  await page.goto("/businesses/farmkit-capital/");
  await page.getByRole("slider").press("End");
  await expect(page.getByRole("meter").last()).toHaveAttribute(
    "aria-valuetext",
    "$130.85",
  );
});
