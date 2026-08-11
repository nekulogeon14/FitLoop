import { create } from "zustand";
import type { Role } from "../types/domain";

interface AuthState {
  userId: string;
  role: Role;
  setSession: (userId: string, role: Role) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  userId: "m-001",
  role: "member",
  setSession: (userId, role) => set({ userId, role }),
  logout: () => set({ userId: "", role: "member" })
}));
