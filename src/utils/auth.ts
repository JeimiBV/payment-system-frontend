import { jwtDecode } from "jwt-decode";

export interface DecodedToken {
  sub: string;
  role: string;
  exp: number;
}

export function getUserRoleFromToken(): string | null {
  try {
    const token = localStorage.getItem("token");
    if (!token) return null;

    const decoded = jwtDecode<DecodedToken>(token);
    return decoded.role;
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
}