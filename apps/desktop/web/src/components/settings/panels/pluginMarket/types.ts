// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { Rule } from "@form-create/element-ui";
import type { Raw } from "vue";

export type PluginType = "node" | "skill" | "tool" | "agent" | "ext";

export interface Plugin {
  key: string;
  id?: number;
  type: PluginType;
  name: string;
  displayName: string;
  author?: string;
  description?: string;
  readme?: string;
  repository?: string;
  license?: string;
  version?: string;
  installed?: boolean;
  enabled?: boolean;
  builtin?: boolean;
  optional?: boolean;
  canConfigure?: boolean;
  canManage?: boolean;
  configRules?: Raw<Rule[]>;
  configComponent?: boolean;
  config?: Record<string, unknown>;
  url?: string;
  fileName?: string;
  kind?: "local" | "remote";
  cardUrl?: string;
  loadError?: string;
}
