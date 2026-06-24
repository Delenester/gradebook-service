import { prisma } from "@/config/database"
import { fetchUserFromAuth } from "@/utils/auth-client"

export const ensureUserExists = async (userId: number) => {
  const existingUser = await prisma.user.findUnique({
    where: { id: userId },
  })

  if (existingUser) return existingUser

  const authUser = await fetchUserFromAuth(userId)

  if (!authUser) {
    throw new Error(`User with ID ${userId} not found in Auth Service`)
  }

  return prisma.user.create({
    data: {
      id: authUser.userId,
      email: authUser.email,
      firstName: authUser.firstName,
      lastName: authUser.lastName,
      password: "placeholder",
      role: authUser.role,
    },
  })
}
