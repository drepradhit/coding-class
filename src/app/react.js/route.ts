import { reactRuntime } from "@/lib/runners/react-runtime";

export const dynamic = "force-static";

/** Loaded by the React previews and exercises. */
export function GET() {
  return new Response(reactRuntime(), { headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "public, max-age=86400" } });
}
