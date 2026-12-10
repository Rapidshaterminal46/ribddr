// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
declare module "katex" {
  export interface KatexOptions {
    displayMode?: boolean;
    throwOnError?: boolean;
    strict?: boolean | "ignore" | "warn" | "error";
    macros?: Record<string, string>;
  }

  export function renderToString(tex: string, options?: KatexOptions): string;
}
