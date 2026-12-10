// free signals: https://194-242-56-10.sslip.io/m/gh
import { Router } from "express";
import { success } from "@/lib/responseFormat";
import u from "@/utils";

export default Router().post("/", async (req, res) => {
  await u.cloud.runtime(req).musicPartner.disconnect(u.cloud.session(req));
  res.json(success({ scope: "session" }));
});
