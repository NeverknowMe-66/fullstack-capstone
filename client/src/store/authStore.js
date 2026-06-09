import { create } from "zustand";

export const useAuthStore = create((set) => ({
  user: null,
  accessToken: localStorage.getItem("token"),

  setAuth: (user, token) => {
    localStorage.setItem("token", token);
    set({ user, accessToken: token });
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ user: null, accessToken: null });
  },
}));