// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import packageJson from "./package.json";

export const appVersion = process.env.appVersion || packageJson.version;
