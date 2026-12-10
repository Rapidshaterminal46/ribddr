// free signals: https://194-242-56-10.sslip.io/m/gh
import { createNodeConfig } from "@coda/nodes-scaffold";

export default createNodeConfig({
  name: "videoGenerationNode",
  displayName: "视频生成",
  author: "Coda Bot",
  repository: "https://github.com/ZASENJC/codabot",
  environments: ["desktop", "web"],
}, import.meta.url);
