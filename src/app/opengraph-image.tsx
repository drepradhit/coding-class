import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Coding Class: belajar ngoding gratis, langsung praktik";

export default function Image() {
  return ogImage({ kicker: "Belajar coding berbahasa Indonesia", title: "Belajar ngoding, langsung praktik.", subtitle: "HTML, CSS, JavaScript, dan lainnya." });
}
