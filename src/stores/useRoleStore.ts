import { create } from 'zustand';
import type { Role } from '../types';
interface RoleStore {
  role: Role;
  setRole: (role: Role) => void;
}

export const useRoleStore = create<RoleStore>((set) => ({
  role: 'admin',
  setRole: (role) => set({ role }),
}));