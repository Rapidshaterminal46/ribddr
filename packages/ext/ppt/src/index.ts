// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { defineExt } from "@coda/ext-scaffold/runtime";
import metadata from "./metadata";

export default defineExt({ ...metadata, load: () => import("./index.vue") });
