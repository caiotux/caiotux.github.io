// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  // URL final do site. Ajuste para o seu caso:
  //  - User/Org page  (repo chamado "<usuario>.github.io"):  https://<usuario>.github.io
  //  - Project page   (qualquer outro nome de repo):         https://<usuario>.github.io
  //    e descomente `base` abaixo com o nome do repositório.
  // User page (repo "caiotux.github.io"): servido na raiz, sem `base`.
  site: "https://caiotux.github.io",
});
