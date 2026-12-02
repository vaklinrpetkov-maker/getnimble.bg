import { renderOg } from "../../components/og";

// Social preview image for the "bg" pages, written to /og/bg.png at build time.
export const dynamic = "force-static";

export function GET() {
  return renderOg("bg");
}
