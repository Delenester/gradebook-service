import { prisma } from "@/config/database"
import { AppError } from "@/utils/app-error.util"
import type {
  CreateClassInput,
  UpdateClassInput,
  ClassResponse,
  ClassListResponse,
  PaginatedResult,
} from "@/modules/classes/classes.types"

export async function findAll(page: number, limit: number): Promise<PaginatedResult<ClassListResponse>> {
  const skip = (page - 1) * limit

  const [data, total] = await Promise.all([
    prisma.class.findMany({
      skip,
      take: limit,
      include: {
        teacher: {
          select: { id: true, firstName: true, lastName: true, email: true },
        },
        _count: {
          select: { students: true },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.class.count(),
  ])

  return {
    data: data.map((item) => ({
      id: item.id,
      name: item.name,
      teacherId: item.teacherId,
      createdAt: item.createdAt.toISOString(),
      updatedAt: item.updatedAt.toISOString(),
      teacher: item.teacher,
      studentsCount: item._count.students,
    })),
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  }
}

export async function findById(id: number): Promise<ClassResponse> {
  const classItem = await prisma.class.findUnique({
    where: { id },
    include: {
      teacher: {
        select: { id: true, firstName: true, lastName: true, email: true },
      },
      students: {
        select: { id: true, firstName: true, lastName: true, email: true },
      },
      subjects: {
        select: { id: true, name: true },
      },
    },
  })

  if (!classItem) {
    throw new AppError("Class not found", 404)
  }

  return {
    id: classItem.id,
    name: classItem.name,
    teacherId: classItem.teacherId,
    createdAt: classItem.createdAt.toISOString(),
    updatedAt: classItem.updatedAt.toISOString(),
    teacher: classItem.teacher,
    students: classItem.students,
    subjects: classItem.subjects,
  }
}

export async function create(data: CreateClassInput): Promise<ClassResponse> {
  const existing = await prisma.class.findFirst({ where: { name: data.name } })

  if (existing) {
    throw new AppError("A class with this name already exists", 409)
  }

  const code = data.name.toLowerCase().replace(/\s+/g, "-")

  const classItem = await prisma.class.create({
    data: {
      name: data.name,
      code,
      description: null,
      teacherId: data.teacherId,
    },
    include: {
      teacher: {
        select: { id: true, firstName: true, lastName: true, email: true },
      },
    },
  })

  return {
    id: classItem.id,
    name: classItem.name,
    teacherId: classItem.teacherId,
    createdAt: classItem.createdAt.toISOString(),
    updatedAt: classItem.updatedAt.toISOString(),
    teacher: classItem.teacher,
    students: [],
    subjects: [],
  }
}

export async function update(id: number, data: UpdateClassInput): Promise<ClassResponse> {
  const existing = await prisma.class.findUnique({ where: { id } })

  if (!existing) {
    throw new AppError("Class not found", 404)
  }

  if (data.name) {
    const nameConflict = await prisma.class.findFirst({
      where: { name: data.name, id: { not: id } },
    })

    if (nameConflict) {
      throw new AppError("A class with this name already exists", 409)
    }
  }

  const classItem = await prisma.class.update({
    where: { id },
    data,
    include: {
      teacher: {
        select: { id: true, firstName: true, lastName: true, email: true },
      },
      students: {
        select: { id: true, firstName: true, lastName: true, email: true },
      },
      subjects: {
        select: { id: true, name: true },
      },
    },
  })

  return {
    id: classItem.id,
    name: classItem.name,
    teacherId: classItem.teacherId,
    createdAt: classItem.createdAt.toISOString(),
    updatedAt: classItem.updatedAt.toISOString(),
    teacher: classItem.teacher,
    students: classItem.students,
    subjects: classItem.subjects,
  }
}

export async function remove(id: number): Promise<void> {
  const existing = await prisma.class.findUnique({ where: { id } })

  if (!existing) {
    throw new AppError("Class not found", 404)
  }

  await prisma.class.delete({ where: { id } })
}
