import { z } from "zod";

const address = z.email().max(254);
export function validEmail(email: string) {
  return address.safeParse(email).success && email.split("@")[0].length <= 64;
}
