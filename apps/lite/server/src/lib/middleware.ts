// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { z } from "zod";
import { validateFields as validate } from "@coda/server-kit/middleware";

export const validateFields = (shape: Record<string, z.ZodType>, source: "body" | "query" | "params" = "body") =>
  validate(shape, source, { logErrors: true });
