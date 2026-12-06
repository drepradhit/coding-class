// Registry of every exercise. content:check fails if a file in this folder is missing here.
import type { Exercise } from "@/lib/exercise";
import javascriptPack from "./javascript";
import cssPack from "./css";
import dartPack from "./dart";
import swiftPack from "./swift";
import kotlinPack from "./kotlin";
import rustPack from "./rust";
import goPack from "./go";
import laravelPack from "./laravel";
import phpPack from "./php";
import csharpPack from "./csharp";
import javaPack from "./java";
import cppPack from "./cpp";
import cPack from "./c";
import sqlPack from "./sql";
import python from "./python";
import mnProgramming01 from "./mulai-ngoding/mulai-ngoding-programming-01";
import mnProgramming02 from "./mulai-ngoding/mulai-ngoding-programming-02";
import mnBahasa01 from "./mulai-ngoding/mulai-ngoding-bahasa-01";
import mnBahasa02 from "./mulai-ngoding/mulai-ngoding-bahasa-02";
import mnPeran01 from "./mulai-ngoding/mulai-ngoding-peran-01";
import mnPeran02 from "./mulai-ngoding/mulai-ngoding-peran-02";
import mnBelajar01 from "./mulai-ngoding/mulai-ngoding-belajar-01";
import mnBelajar02 from "./mulai-ngoding/mulai-ngoding-belajar-02";
import mnInternet01 from "./mulai-ngoding/mulai-ngoding-internet-01";
import mnInternet02 from "./mulai-ngoding/mulai-ngoding-internet-02";
import mnServer01 from "./mulai-ngoding/mulai-ngoding-server-01";
import mnServer02 from "./mulai-ngoding/mulai-ngoding-server-02";
import mnHttp01 from "./mulai-ngoding/mulai-ngoding-http-01";
import mnHttp02 from "./mulai-ngoding/mulai-ngoding-http-02";
import mnDns01 from "./mulai-ngoding/mulai-ngoding-dns-01";
import mnDns02 from "./mulai-ngoding/mulai-ngoding-dns-02";
import mnVscode01 from "./mulai-ngoding/mulai-ngoding-vscode-01";
import mnVscode02 from "./mulai-ngoding/mulai-ngoding-vscode-02";
import mnExtension01 from "./mulai-ngoding/mulai-ngoding-extension-01";
import mnExtension02 from "./mulai-ngoding/mulai-ngoding-extension-02";
import mnDevtools01 from "./mulai-ngoding/mulai-ngoding-devtools-01";
import mnDevtools02 from "./mulai-ngoding/mulai-ngoding-devtools-02";
import mnPlayground01 from "./mulai-ngoding/mulai-ngoding-playground-01";
import mnPlayground02 from "./mulai-ngoding/mulai-ngoding-playground-02";
import mnPlayground03 from "./mulai-ngoding/mulai-ngoding-playground-03";
import mnTerminal01 from "./mulai-ngoding/mulai-ngoding-terminal-01";
import mnTerminal02 from "./mulai-ngoding/mulai-ngoding-terminal-02";
import mnPerintah01 from "./mulai-ngoding/mulai-ngoding-perintah-01";
import mnPerintah02 from "./mulai-ngoding/mulai-ngoding-perintah-02";
import mnPerintah03 from "./mulai-ngoding/mulai-ngoding-perintah-03";
import mnPath01 from "./mulai-ngoding/mulai-ngoding-path-01";
import mnPath02 from "./mulai-ngoding/mulai-ngoding-path-02";
import mnAlgoritma01 from "./mulai-ngoding/mulai-ngoding-algoritma-01";
import mnAlgoritma02 from "./mulai-ngoding/mulai-ngoding-algoritma-02";
import mnFlowchart01 from "./mulai-ngoding/mulai-ngoding-flowchart-01";
import mnFlowchart02 from "./mulai-ngoding/mulai-ngoding-flowchart-02";
import mnPseudocode01 from "./mulai-ngoding/mulai-ngoding-pseudocode-01";
import mnPseudocode02 from "./mulai-ngoding/mulai-ngoding-pseudocode-02";
import mnPseudocode03 from "./mulai-ngoding/mulai-ngoding-pseudocode-03";
import mnProyek01 from "./mulai-ngoding/mulai-ngoding-proyek-01";
import mnProyek02 from "./mulai-ngoding/mulai-ngoding-proyek-02";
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
  mnProgramming01,
  mnProgramming02,
  mnBahasa01,
  mnBahasa02,
  mnPeran01,
  mnPeran02,
  mnBelajar01,
  mnBelajar02,
  mnInternet01,
  mnInternet02,
  mnServer01,
  mnServer02,
  mnHttp01,
  mnHttp02,
  mnDns01,
  mnDns02,
  mnVscode01,
  mnVscode02,
  mnExtension01,
  mnExtension02,
  mnDevtools01,
  mnDevtools02,
  mnPlayground01,
  mnPlayground02,
  mnPlayground03,
  mnTerminal01,
  mnTerminal02,
  mnPerintah01,
  mnPerintah02,
  mnPerintah03,
  mnPath01,
  mnPath02,
  mnAlgoritma01,
  mnAlgoritma02,
  mnFlowchart01,
  mnFlowchart02,
  mnPseudocode01,
  mnPseudocode02,
  mnPseudocode03,
  mnProyek01,
  mnProyek02,
  htmlPengenalan01,
  htmlPengenalan02,
  htmlStruktur01,
  htmlStruktur02,
  htmlStruktur03,
  htmlAtribut01,
  htmlAtribut02,
  htmlAtribut03,
  jsJumlah01,
  ...python,
  ...sqlPack,
  ...cPack,
  ...cppPack,
  ...javaPack,
  ...csharpPack,
  ...goPack,
  ...rustPack,
  ...kotlinPack,
  ...swiftPack,
  ...dartPack,
  ...cssPack,
  ...javascriptPack,
  ...laravelPack,
  ...phpPack,
];
