import { describe, it, expect } from "vitest";
import {
  compareProducts,
  buildPageTitle,
  buildMetaDescription,
  generateFAQs,
  buildAtAGlance,
  formatValue,
  sanitizeVerdictHtml,
  type Product,
} from "./seo-utils";

function makeProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: "1",
    title: "Test Vape",
    vendor: "Test Vendor",
    price: 20,
    puffCount: 5000,
    ml: 15,
    battery: 500,
    pricePerPuff: 0.004,
    pricePerML: 1.33,
    numberOfFlavours: 10,
    ...overrides,
  };
}

describe("compareProducts", () => {
  it("awards a point per attribute to whichever side is better", () => {
    const p1 = makeProduct({ puffCount: 6000, price: 25 });
    const p2 = makeProduct({ puffCount: 5000, price: 20 });

    const result = compareProducts(p1, p2, "Vendor A", "Vendor B");

    const puffRow = result.breakdown.find((b) => b.key === "puffCount");
    const priceRow = result.breakdown.find((b) => b.key === "price");

    expect(puffRow?.pointTo).toBe("left"); // higher puff count wins
    expect(priceRow?.pointTo).toBe("right"); // lower price wins
  });

  it("declares a tie when scores are equal", () => {
    const p1 = makeProduct();
    const p2 = makeProduct();

    const result = compareProducts(p1, p2, "Vendor A", "Vendor B");

    expect(result.winner).toBe("tie");
    expect(result.winnerName).toBe("Tie");
  });

  it("does not award a point when an attribute is missing on either side", () => {
    const p1 = makeProduct({ battery: undefined });
    const p2 = makeProduct();

    const result = compareProducts(p1, p2, "Vendor A", "Vendor B");
    const batteryRow = result.breakdown.find((b) => b.key === "battery");

    expect(batteryRow?.pointTo).toBeNull();
  });
});

describe("buildPageTitle / buildMetaDescription length limits", () => {
  it("keeps titles within Google's ~60 character display budget for typical vendor names", () => {
    const title = buildPageTitle("STLTH", "Vice");
    // Longer vendor-name pairs are truncated by the caller (page.tsx); this
    // just guards against the template itself blowing the budget for short names.
    expect(title.length).toBeLessThan(80);
  });

  it("produces a different description for a different pair (not boilerplate)", () => {
    const descA = buildMetaDescription("STLTH", "Vice");
    const descB = buildMetaDescription("Elf Bar", "Lost Mary");
    expect(descA).not.toBe(descB);
  });

  it("mentions the winner when one is provided", () => {
    const desc = buildMetaDescription("STLTH", "Vice", "STLTH");
    expect(desc).toContain("STLTH");
    expect(desc.toLowerCase()).toContain("winner");
  });
});

describe("generateFAQs", () => {
  it("includes the real numeric values, not boilerplate", () => {
    const p1 = makeProduct({ puffCount: 7000 });
    const p2 = makeProduct({ puffCount: 5000 });
    const result = compareProducts(p1, p2, "Vendor A", "Vendor B");
    const faqs = generateFAQs(p1, p2, "Vendor A", "Vendor B", result);

    const puffFaq = faqs.find((f) => f.question.includes("lasts longer"));
    expect(puffFaq?.answer).toContain("7,000");
    expect(puffFaq?.answer).toContain("5,000");
  });

  it("always includes at least the overall-winner and availability FAQs", () => {
    const p1 = makeProduct();
    const p2 = makeProduct();
    const result = compareProducts(p1, p2, "Vendor A", "Vendor B");
    const faqs = generateFAQs(p1, p2, "Vendor A", "Vendor B", result);

    expect(faqs.length).toBeGreaterThanOrEqual(2);
  });
});

describe("formatValue", () => {
  it("formats price-per-puff to 4 decimal places", () => {
    expect(formatValue(0.0041, "pricePerPuff")).toBe("$0.0041");
  });

  it("formats price to 2 decimal places", () => {
    expect(formatValue(19.9, "price")).toBe("$19.90");
  });

  it("returns N/A for missing values", () => {
    expect(formatValue(null, "price")).toBe("N/A");
    expect(formatValue(undefined, "puffCount")).toBe("N/A");
  });

  it("formats currency in Canadian French style for locale=fr", () => {
    // fr-CA uses a comma decimal and a non-breaking space before the symbol —
    // build expectations via Intl directly rather than hardcoding that space.
    const cadFr = (n: number, digits: number) =>
      new Intl.NumberFormat("fr-CA", {
        style: "currency",
        currency: "CAD",
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      }).format(n);
    expect(formatValue(19.9, "price", "fr")).toBe(cadFr(19.9, 2));
    expect(formatValue(0.0041, "pricePerPuff", "fr")).toBe(cadFr(0.0041, 4));
  });

  it("returns N/D for missing values in French", () => {
    expect(formatValue(null, "price", "fr")).toBe("N/D");
  });
});

describe("generateFAQs (French)", () => {
  it("produces French questions and includes real numeric values", () => {
    const p1 = makeProduct({ puffCount: 7000 });
    const p2 = makeProduct({ puffCount: 5000 });
    const result = compareProducts(p1, p2, "Vendor A", "Vendor B");
    const faqs = generateFAQs(p1, p2, "Vendor A", "Vendor B", result, "fr");

    expect(faqs.some((f) => f.question.includes("Laquelle dure"))).toBe(true);
    const puffFaq = faqs.find((f) => f.question.includes("Laquelle dure"));
    // fr-CA groups thousands with a non-breaking space, not a plain space.
    expect(puffFaq?.answer).toContain((7000).toLocaleString("fr-CA"));
    expect(puffFaq?.answer).toContain((5000).toLocaleString("fr-CA"));
  });

  it("uses French currency formatting in the price FAQ", () => {
    const p1 = makeProduct({ price: 25 });
    const p2 = makeProduct({ price: 20 });
    const result = compareProducts(p1, p2, "Vendor A", "Vendor B");
    const faqs = generateFAQs(p1, p2, "Vendor A", "Vendor B", result, "fr");

    const priceFaq = faqs.find((f) => f.question.includes("différence de prix"));
    const cadFr = (n: number) =>
      new Intl.NumberFormat("fr-CA", { style: "currency", currency: "CAD" }).format(n);
    expect(priceFaq?.answer).toContain(cadFr(25));
    expect(priceFaq?.answer).toContain(cadFr(20));
  });
});

describe("buildPageTitle / buildMetaDescription (French)", () => {
  it("produces a French title", () => {
    const title = buildPageTitle("STLTH", "Vice", "fr");
    expect(title).toContain("Comparaison de vapoteuses jetables");
  });

  it("produces a French description and mentions the winner", () => {
    const desc = buildMetaDescription("STLTH", "Vice", "STLTH", "fr");
    expect(desc).toContain("STLTH");
    expect(desc).toContain("gagnant");
  });
});

describe("sanitizeVerdictHtml", () => {
  it("strips title/meta/head/link/style/script tags", () => {
    const dirty = `<title>Injected</title><meta name="description" content="x"><head><link rel="canonical" href="x"></head><style>.x{}</style><script>alert(1)</script><p>real content</p>`;
    const clean = sanitizeVerdictHtml(dirty);
    expect(clean).not.toContain("<title>");
    expect(clean).not.toContain("<meta");
    expect(clean).not.toContain("<link");
    expect(clean).not.toContain("<style>");
    expect(clean).not.toContain("<script>");
    expect(clean).toContain("<p>real content</p>");
  });

  it("downgrades embedded <h1> to <h2> instead of stripping the text", () => {
    // Regression test: verdict content (~61% of rows) embeds its own <h1>,
    // which duplicated the page's real <h1> when left untouched.
    const clean = sanitizeVerdictHtml("<h1>STLTH vs Vice: Complete Comparison</h1><p>body</p>");
    expect(clean).not.toContain("<h1");
    expect(clean).toContain("<h2>STLTH vs Vice: Complete Comparison</h2>");
  });

  it("preserves attributes on the downgraded heading", () => {
    const clean = sanitizeVerdictHtml('<h1 class="foo">Title</h1>');
    expect(clean).toBe('<h2 class="foo">Title</h2>');
  });

  it("returns an empty string for empty input", () => {
    expect(sanitizeVerdictHtml("")).toBe("");
  });
});

describe("buildMetaDescription with product data", () => {
  it("builds a distinct description from the pair's real numbers", () => {
    const p1 = makeProduct({ puffCount: 7000, price: 25 });
    const p2 = makeProduct({ puffCount: 5000, price: 20 });
    const desc = buildMetaDescription("Vendor A", "Vendor B", "Vendor A", "en", { p1, p2 });

    expect(desc).toContain("7,000 vs 5,000 puffs");
    expect(desc).toContain("$25.00 vs $20.00");
    expect(desc).toContain("winner");
  });

  it("falls back to the template when no data is passed", () => {
    const desc = buildMetaDescription("Vendor A", "Vendor B");
    expect(desc).toContain("side-by-side");
  });
});

describe("generateFAQs coverage", () => {
  it("includes price-per-mL and flavours FAQs when the data exists", () => {
    const p1 = makeProduct({ pricePerML: 1.2, numberOfFlavours: 12 });
    const p2 = makeProduct({ pricePerML: 1.5, numberOfFlavours: 8 });
    const result = compareProducts(p1, p2, "Vendor A", "Vendor B");
    const faqs = generateFAQs(p1, p2, "Vendor A", "Vendor B", result);

    expect(faqs.some((f) => f.question.includes("cheaper per mL"))).toBe(true);
    expect(faqs.some((f) => f.question.includes("more flavours"))).toBe(true);
    const availability = faqs.find((f) => f.question.includes("Can I buy"));
    expect(availability?.answer).toContain("over $100");
  });
});

describe("buildAtAGlance", () => {
  it("summarizes both products' real specs and the score", () => {
    const p1 = makeProduct({ puffCount: 7000, price: 25 });
    const p2 = makeProduct({ puffCount: 5000, price: 20 });
    const result = compareProducts(p1, p2, "Vendor A", "Vendor B");
    const glance = buildAtAGlance(p1, p2, "Vendor A", "Vendor B", result);

    expect(glance).toContain("7,000 puffs");
    expect(glance).toContain("5,000 puffs");
    expect(glance).toContain("$25.00");
  });

  it("returns an empty string without both products", () => {
    const p1 = makeProduct();
    const result = compareProducts(p1, null, "Vendor A", "Vendor B");
    expect(buildAtAGlance(p1, null, "Vendor A", "Vendor B", result)).toBe("");
  });
});
