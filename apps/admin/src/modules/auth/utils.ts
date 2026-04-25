import { Role } from "@/modules/auth/types";

export function translateRole(role: Role) {
  return {
    [Role.SuperAdmin]: "Super Admin",
    [Role.Admin]: "Admin",
  }[role];
}
