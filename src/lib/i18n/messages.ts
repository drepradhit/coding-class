import { en } from "./en";
import { id, type Messages } from "./id";
import type { Locale } from "./locale";

export type { Messages };
export const messages: Record<Locale, Messages> = { id, en };
