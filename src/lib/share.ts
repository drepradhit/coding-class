import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from "lz-string";
import type { Files } from "./runners/types";

const KEYS = ["html", "css", "js"] as const;

export function encodeShare(files: Files) {
  return compressToEncodedURIComponent(JSON.stringify(files));
}

/** Returns null for anything that isn't a valid shared playground, never throws. */
export function decodeShare(hash: string): Files | null {
  try {
    const raw = decompressFromEncodedURIComponent(hash);
    if (!raw) return null;
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== "object") return null;
    const files: Files = {};
    for (const k of KEYS) {
      const v = (data as Record<string, unknown>)[k];
      if (v !== undefined && typeof v !== "string") return null;
      if (typeof v === "string") files[k] = v;
    }
    return Object.keys(files).length ? files : null;
  } catch {
    return null;
  }
}
