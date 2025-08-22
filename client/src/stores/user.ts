import { defineStore } from "pinia";
import { http } from "../lib/http";

export const useUser = defineStore("user", {
  state: () => ({ me: null as null | { id: string; displayName: string } }),
  actions: {
    async fetchMe() { this.me = (await http.get("/users/me")).data; },
    async signIn(displayName: string) { this.me = (await http.post("/auth/sign-in", { displayName })).data; }
  }
});