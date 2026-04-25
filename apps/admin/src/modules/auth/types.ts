import { z } from "zod";
import {
  authSignInOutputSchema,
  createAuthSignInInputSchema,
} from "@/modules/auth/schema";

export type LoginParams = z.infer<
  ReturnType<typeof createAuthSignInInputSchema>
>;

export type AuthSignInOutput = z.infer<typeof authSignInOutputSchema>;

export type AuthVerifyOutput = {
  access_token: string;
  access_token_expires_in: string;
  refresh_token: string;
  refresh_token_expires_in: string;
  token_type: string;
};

export class User {
  id: string;
  avatar: string | null;
  first_name: string;
  last_name: string;
  full_name: string;
  email: string;
  mobile: string;
  role: Role;
  address: string | null;

  constructor(data: {
    id: string;
    first_name: string;
    last_name: string;
    full_name: string;
    email: string;
    mobile: string;
    role: Role;
    address: string;
    avatar: string;
  }) {
    this.id = data.id;
    this.avatar = data.avatar;
    this.first_name = data.first_name;
    this.last_name = data.last_name;
    this.full_name = data.full_name;
    this.email = data.email;
    this.mobile = data.mobile;
    this.role = data.role;
    this.address = data.address;
  }

  getRole(): Role {
    return this.role;
  }

  isInRole(role: Role): boolean {
    return this.role === role;
  }

  isInSomeRoles(...roles: Role[]): boolean {
    return roles.some((role) => this.isInRole(role));
  }
}

export enum Role {
  SuperAdmin = "Super Admin",
  Admin = "Admin",
}
