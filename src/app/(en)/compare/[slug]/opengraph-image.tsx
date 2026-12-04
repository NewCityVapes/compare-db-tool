import { ImageResponse } from "next/og";
import { parseCompareSlug } from "../../../../../lib/slug";
import { formatVendorName } from "../../../../../lib/seo-utils";

// Per-comparison social image, generated at the edge from the slug.
// Replaces the shared 300x113 logo that every page used before — each of
// the ~1,650 pairs now shares with its own names on the card.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Disposable vape comparison — New City Vapes";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const parsed = parseCompareSlug(decodeURIComponent(slug));
  const name1 = parsed
    ? formatVendorName(parsed.vendor1Slug).toUpperCase()
    : "DISPOSABLE VAPES";
  const name2 = parsed
    ? formatVendorName(parsed.vendor2Slug).toUpperCase()
    : "COMPARED";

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
          DISPOSABLE VAPE COMPARISON
        </div>
        <div style={{ marginTop: "10px", color: "#B8BCC4", fontSize: "24px" }}>
          Price · Puffs · Battery · Price-per-Puff — New City Vapes
        </div>
      </div>
    ),
    { ...size },
  );
}
