// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Router } from "express";
import u from "@/utils";
import { success } from "@/lib/responseFormat";

export default Router().get("/", async (req, res) => {
  res.json(success(await u.cloud.runtime(req).entitlement(u.cloud.session(req))));
});
