import { env } from "@/config/env"
import type { AuthUser } from "@/types/auth.types"

export const fetchUserFromAuth = async (userId: number): Promise<AuthUser | null> => {
  try {
    const response = await fetch(`${env.AUTH_SERVICE_URL}/users/${userId}`)
    if (!response.ok) return null
    return response.json() as Promise<AuthUser>
  } catch {
    return null
  }
}

export const fetchUsersFromAuth = async (): Promise<AuthUser[]> => {
  try {
    const response = await fetch(`${env.AUTH_SERVICE_URL}/users`)
    if (!response.ok) return []
    return response.json() as Promise<AuthUser[]>
  } catch {
    return []
  }
}
