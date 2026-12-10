// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { Plugin } from "vite";
import { transformSource } from "./transform.ts";

export function i18nPlugin(): Plugin {
  return {
    name: "codaI18n",
    enforce: "pre",
    transform(source, id) {
      const path = id.replaceAll("\\", "/");
      if (!/\/apps\/web\/src\//.test(path)) return;
      return transformSource(source, path);
    },
  };
}
