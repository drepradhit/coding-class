import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth/auth";

// When auth is unconfigured, `auth` is a stub whose handler returns 503,
// so these routes still respond cleanly instead of throwing.
export const { GET, POST } = toNextJsHandler(auth);
