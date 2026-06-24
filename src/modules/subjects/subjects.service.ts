import { prisma } from "@/config/database"
import { AppError } from "@/utils/app-error.util"
import type { CreateSubjectInput, UpdateSubjectInput } from "./subjects.types"

export async function findAll(classId?: number, page = 1, limit = 10) {
  const skip = (page - 1) * limit
  const where = classId ? { classId } : {}

  const [subjects, total] = await Promise.all([
    prisma.subject.findMany({
      where,
      skip,
      take: limit,
      include: {
        class: true,
        _count: {
          select: { lessons: true },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.subject.count({ where }),
  ])

  return {
    subjects: subjects.map((subject) => ({
      id: subject.id,
      name: subject.name,
      classId: subject.classId,
      createdAt: subject.createdAt,
      updatedAt: subject.updatedAt,
      class: subject.class,
      lessonsCount: subject._count.lessons,
    })),
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  }
}

export async function findById(id: number) {
  const subject = await prisma.subject.findUnique({
    where: { id },
    include: {
      class: {
        include: { teacher: true },
      },
      lessons: true,
    },
  })

  if (!subject) {
    throw new AppError("Subject not found", 404)
  }

  return subject
}

export async function create(data: CreateSubjectInput & { teacherId?: number }) {
  const classExists = await prisma.class.findUnique({
    where: { id: data.classId },
  })

  if (!classExists) {
    throw new AppError("Class not found", 404)
  }

  const code = data.name.toLowerCase().replace(/\s+/g, "-")

  const subject = await prisma.subject.create({
    data: {
      name: data.name,
      code,
      classId: data.classId,
      teacherId: data.teacherId ?? 0,
    },
    include: { class: true },
  })

  return subject
}

export async function update(id: number, data: UpdateSubjectInput) {
  const subject = await prisma.subject.findUnique({
    where: { id },
  })

  if (!subject) {
    throw new AppError("Subject not found", 404)
  }

  if (data.classId !== undefined) {
    const classExists = await prisma.class.findUnique({
      where: { id: data.classId },
    })

    if (!classExists) {
      throw new AppError("Class not found", 404)
    }
  }

  const updated = await prisma.subject.update({
    where: { id },
    data: {
      ...(data.name !== undefined && { name: data.name }),
      ...(data.classId !== undefined && { classId: data.classId }),
    },
    include: { class: true },
  })

  return updated
}

export async function remove(id: number) {
  const subject = await prisma.subject.findUnique({
    where: { id },
  })

  if (!subject) {
    throw new AppError("Subject not found", 404)
  }

  await prisma.subject.delete({
    where: { id },
  })
}
