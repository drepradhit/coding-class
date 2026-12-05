// Registry of every exercise. content:check fails if a file in this folder is missing here.
import type { Exercise } from "@/lib/exercise";
import htmlAtribut01 from "./html/html-atribut-01";
import htmlAtribut02 from "./html/html-atribut-02";
import htmlAtribut03 from "./html/html-atribut-03";
import htmlPengenalan01 from "./html/html-pengenalan-01";
import htmlPengenalan02 from "./html/html-pengenalan-02";
import htmlStruktur01 from "./html/html-struktur-01";
import htmlStruktur02 from "./html/html-struktur-02";
import htmlStruktur03 from "./html/html-struktur-03";
import jsJumlah01 from "./javascript/js-jumlah-01";

export const exercises: Exercise[] = [
  htmlPengenalan01,
  htmlPengenalan02,
  htmlStruktur01,
  htmlStruktur02,
  htmlStruktur03,
  htmlAtribut01,
  htmlAtribut02,
  htmlAtribut03,
  jsJumlah01,
];
