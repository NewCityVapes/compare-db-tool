import { ImageResponse } from "next/og";
import { parseCompareSlug } from "../../../../../lib/slug";
import { formatVendorName } from "../../../../../lib/seo-utils";

// Image sociale par comparaison, générée à partir du slug (version
// française de src/app/(en)/compare/[slug]/opengraph-image.tsx).
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Comparaison de vapoteuses jetables — New City Vapes";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const parsed = parseCompareSlug(decodeURIComponent(slug));
  const name1 = parsed
    ? formatVendorName(parsed.vendor1Slug).toUpperCase()
    : "VAPOTEUSES JETABLES";
  const name2 = parsed
    ? formatVendorName(parsed.vendor2Slug).toUpperCase()
    : "COMPARÉES";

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
          COMPARAISON DE VAPOTEUSES JETABLES
        </div>
        <div style={{ marginTop: "10px", color: "#B8BCC4", fontSize: "24px" }}>
          Prix · Bouffées · Batterie · Prix par bouffée — New City Vapes
        </div>
      </div>
    ),
    { ...size },
  );
}
