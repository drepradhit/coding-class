import type { Exercise } from "@/lib/exercise";
import { dasar as jsDasar } from "./javascript/dasar";
import { data as jsData } from "./javascript/data";
import { halaman as jsHalaman } from "./javascript/halaman";
import { lanjutan as jsLanjutan } from "./javascript/lanjutan";
import { uiux } from "./uiux";
import { dasar as dsaDasar } from "./dsa/dasar";
import { lanjutan as dsaLanjutan } from "./dsa/lanjutan";
import { dasar as gitDasar } from "./git/dasar";
import { kerjaTim as gitKerjaTim } from "./git/kerja-tim";
import { dasar as nodeDasar } from "./node/dasar";
import { lanjutan as nodeLanjutan } from "./node/lanjutan";
import { dasar as reactDasar } from "./react/dasar";
import { lanjutan as reactLanjutan } from "./react/lanjutan";
import { dasar } from "./mulai-ngoding/dasar";
import { logikaDanGit } from "./mulai-ngoding/logika-dan-git";
import { webDanAlat } from "./mulai-ngoding/web-dan-alat";
import { dasar as cssDasar } from "./css/dasar";
import { kotak as cssKotak } from "./css/kotak";
import { lanjutan as cssLanjutan } from "./css/lanjutan";
import { tataLetak as cssTataLetak } from "./css/tata-letak";
import { dart } from "./dart";
import { swift } from "./swift";
import { kotlin } from "./kotlin";
import { rust } from "./rust";
import { go } from "./go";
import { data as laravelData } from "./laravel/data";
import { dasar as laravelDasar } from "./laravel/dasar";
import { dasar as phpDasar } from "./php/dasar";
import { web as phpWeb } from "./php/web";
import { dasar as typescriptDasar } from "./typescript/dasar";
import { lanjutan as typescriptLanjutan } from "./typescript/lanjutan";
import { dasar as htmlDasar } from "./html/dasar";
import { halaman as htmlHalaman } from "./html/halaman";
import { lanjutan as htmlLanjutan } from "./html/lanjutan";
import { mediaDanData as htmlMedia } from "./html/media-dan-data";
import { csharp } from "./csharp";
import { java } from "./java";
import { cpp } from "./cpp";
import { c } from "./c";
import { dasar as sqlDasar } from "./sql/dasar";
import { lanjutan as sqlLanjutan } from "./sql/lanjutan";
import { dasar as pyDasar } from "./python/dasar";
import { lanjutan as pyLanjutan } from "./python/lanjutan";
import mnPerintah04 from "./mulai-ngoding/mulai-ngoding-perintah-04";
import mnPerintah05 from "./mulai-ngoding/mulai-ngoding-perintah-05";
import mnPerintah06 from "./mulai-ngoding/mulai-ngoding-perintah-06";
import mnPerintah07 from "./mulai-ngoding/mulai-ngoding-perintah-07";

import { cyber } from "./cyber";

export const exercises: Exercise[] = [
  mnPerintah04,
  mnPerintah05,
  mnPerintah06,
  mnPerintah07,
  ...pyDasar,
  ...pyLanjutan,
  ...sqlDasar,
  ...sqlLanjutan,
  ...c,
  ...cpp,
  ...java,
  ...csharp,
  ...go,
  ...rust,
  ...kotlin,
  ...swift,
  ...dart,
  ...cssDasar,
  ...cssKotak,
  ...cssTataLetak,
  ...cssLanjutan,
  ...jsDasar,
  ...jsData,
  ...jsHalaman,
  ...jsLanjutan,
  ...laravelDasar,
  ...laravelData,
  ...phpDasar,
  ...phpWeb,
  ...typescriptDasar,
  ...typescriptLanjutan,
  ...uiux,
  ...dsaDasar,
  ...dsaLanjutan,
  ...gitDasar,
  ...gitKerjaTim,
  ...nodeDasar,
  ...nodeLanjutan,
  ...reactDasar,
  ...reactLanjutan,
  ...dasar,
  ...webDanAlat,
  ...logikaDanGit,
  ...htmlDasar,
  ...htmlMedia,
  ...htmlHalaman,
  ...htmlLanjutan,
  ...cyber,
];
