import { cookies } from "next/headers";
import { messages } from "./messages";
import { LOCALE_COOKIE, toLocale } from "./locale";

/** The visitor's language, from the cookie set by the language switch. Reading it makes the route dynamic. */
export async function getLocale() {
  return toLocale((await cookies()).get(LOCALE_COOKIE)?.value);
}

export async function getMessages() {
  return messages[await getLocale()];
}
