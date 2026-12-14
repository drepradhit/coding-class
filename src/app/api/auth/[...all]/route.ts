import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth/auth";

// In guest-only mode the session read returns null and other auth endpoints stay unavailable.
export const { GET, POST } = toNextJsHandler(auth);
