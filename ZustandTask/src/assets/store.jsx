import { create } from "zustand";
export const useStore = create((set) => ({
  
  users: [],
  addUser: (name, email) =>
    set((state) => ({
      users: [...state.users, { name, email }],
    })),
}));
