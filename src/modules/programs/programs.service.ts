import { prisma } from "@/config/database"
import type {
  CreateProgramInput,
  UpdateProgramInput,
  ListProgramsQuery,
} from "@/modules/programs/programs.types"

export const programService = {
  async create(data: CreateProgramInput) {
    return prisma.subjectProgram.create({
      data,
      include: { subject: true },
    })
  },

  async findById(id: number) {
    return prisma.subjectProgram.findUnique({
      where: { id },
      include: { subject: true },
    })
  },

  async list(query: ListProgramsQuery) {
    const {
      subjectId,
      order,
      page = 1,
      limit = 10,
    } = query

    const where: Record<string, unknown> = {}

    if (subjectId !== undefined) where.subjectId = subjectId
    if (order !== undefined) where.order = order

    const skip = (page - 1) * limit

    const [items, total] = await Promise.all([
      prisma.subjectProgram.findMany({
        where,
        skip,
        take: limit,
        include: { subject: true },
        orderBy: { order: "asc" },
      }),
      prisma.subjectProgram.count({ where }),
    ])

    return { items, total, page, limit }
  },

  async update(id: number, data: UpdateProgramInput) {
    return prisma.subjectProgram.update({
      where: { id },
      data,
      include: { subject: true },
    })
  },

  async delete(id: number) {
    return prisma.subjectProgram.delete({ where: { id } })
  },
}
