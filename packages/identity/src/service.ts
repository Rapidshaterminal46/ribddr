// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createHash } from "node:crypto";

export function identityTokenHash(token: string) {
  if (!/^[A-Za-z0-9_-]{43}$/.test(token)) throw Object.assign(new Error("登录已失效，请重新登录"), { status: 401 });
  return createHash("sha256").update(token).digest("hex");
}
