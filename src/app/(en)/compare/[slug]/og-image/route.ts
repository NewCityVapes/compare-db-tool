import { comparisonOgImage } from "../../../../../../lib/og-image";

// Social image for this comparison, served from an explicit route —
// the opengraph-image file convention 404'd for the (en) route group
// in production. Page metadata points at this URL.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  return comparisonOgImage(slug, "en");
}
