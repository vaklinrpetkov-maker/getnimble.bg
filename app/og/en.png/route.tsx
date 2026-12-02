import { renderOg } from "../../components/og";

// Social preview image for the "en" pages, written to /og/en.png at build time.
export const dynamic = "force-static";

export function GET() {
  return renderOg("en");
}
