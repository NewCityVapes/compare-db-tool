import { ImageResponse } from "next/og";
import { parseCompareSlug } from "./slug";
import { formatVendorName } from "./seo-utils";
import type { Locale } from "./i18n/locale";

// Shared renderer for the per-comparison social image, served by the
// og-image route handlers under each locale's compare/[slug] segment.
// (The opengraph-image file convention was unreliable inside the (en)
// route group — it 404'd in production while the FR twin worked — so the
// image is served from an explicit route instead, and page metadata
// points at that route's URL.)
export function comparisonOgImage(slug: string, locale: Locale) {
  const parsed = parseCompareSlug(decodeURIComponent(slug));
  const name1 = parsed
    ? formatVendorName(parsed.vendor1Slug).toUpperCase()
    : locale === "fr"
      ? "VAPOTEUSES JETABLES"
      : "DISPOSABLE VAPES";
  const name2 = parsed
    ? formatVendorName(parsed.vendor2Slug).toUpperCase()
    : locale === "fr"
      ? "COMPARÉES"
      : "COMPARED";

  const heading =
    locale === "fr"
      ? "COMPARAISON DE VAPOTEUSES JETABLES"
      : "DISPOSABLE VAPE COMPARISON";
  const sub =
    locale === "fr"
      ? "Prix · Bouffées · Batterie · Prix par bouffée — New City Vapes"
      : "Price · Puffs · Battery · Price-per-Puff — New City Vapes";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#2E323B",
          padding: "60px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "28px",
            width: "100%",
          }}
        >
          <div
            style={{
              flex: 1,
              textAlign: "right",
              color: "#FFFFFF",
              fontSize: name1.length > 18 ? 44 : 56,
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            {name1}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "92px",
              height: "92px",
              borderRadius: "50%",
              backgroundColor: "#CB9D64",
              color: "#2E323B",
              fontSize: "36px",
              fontWeight: 800,
            }}
          >
            VS
          </div>
          <div
            style={{
              flex: 1,
              textAlign: "left",
              color: "#FFFFFF",
              fontSize: name2.length > 18 ? 44 : 56,
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            {name2}
          </div>
        </div>
        <div
          style={{
            marginTop: "48px",
            color: "#CB9D64",
            fontSize: "28px",
            fontWeight: 600,
            letterSpacing: "2px",
          }}
        >
          {heading}
        </div>
        <div style={{ marginTop: "10px", color: "#B8BCC4", fontSize: "24px" }}>
          {sub}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
