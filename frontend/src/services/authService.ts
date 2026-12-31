import { apiFetch } from "./apiClient";
import type { User, AuthResponse } from "../types/auth.types";

export const authService = {
  register: (username: string, email: string, password: string) => apiFetch<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ username, email, password }),
  }),

  login: (email: string, password: string) => apiFetch<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({email, password}),
  }),

  logout: () => apiFetch<AuthResponse>('/auth/logout', {
    method: 'POST',
  }),

  getCurrentUser: () => apiFetch<User>('/auth/me', {
    method: 'GET',
  }),
}