import { comparisonOgImage } from "../../../../../../lib/og-image";

// Image sociale de cette comparaison, servie par une route explicite.
// Les métadonnées de la page pointent vers cette URL.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  return comparisonOgImage(slug, "fr");
}
