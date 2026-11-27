import { create } from "zustand"
import { mockSessionConfig } from "@/config/current-user"
import type { ApplicationRole } from "@/types/hr"
// A demo preference only; not authentication or a security mechanism.
export const useSession = create<{
  role: ApplicationRole
  setRole: (role: ApplicationRole) => void
}>((set) => ({
  role: mockSessionConfig.defaultRole,
  setRole: (role) => set({ role })
}))
