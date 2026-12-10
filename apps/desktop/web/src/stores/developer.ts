// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { defineStore } from "pinia";

export const useDeveloperStore = defineStore("developer", {
  state: () => ({ developerConfirmed: false }),
  persist: { key: "coda.developer", storage: localStorage },
});
