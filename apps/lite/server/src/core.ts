// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { generateRouter } from "@coda/server-kit/routes";

export default async function buildRoute(): Promise<void> {
  await generateRouter({ sourceRoot: import.meta.dirname });
}

if (import.meta.main) await buildRoute();
