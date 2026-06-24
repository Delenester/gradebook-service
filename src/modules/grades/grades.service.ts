import { prisma } from "@/config/database"
import { AppError } from "@/utils/app-error.util"
import type { CreateGradeInput, UpdateGradeInput, GradeQueryParams } from "./grades.types"

const gradeInclude = {
  student: {
    select: { id: true, firstName: true, lastName: true, email: true },
  },
  lesson: {
    select: { id: true, date: true, title: true },
  },
  subject: {
    select: { id: true, name: true, code: true },
  },
} as const

export async function findAll(params: GradeQueryParams) {
  const {
    studentId,
    classId,
    subjectId,
    lessonId,
    minValue,
    maxValue,
    startDate,
    endDate,
    sortBy = "createdAt",
    order = "desc",
    page = 1,
    limit = 20,
  } = params

  const where: Record<string, unknown> = {}

  if (studentId) {
    where.studentId = studentId
  }

  if (classId) {
    where.classId = classId
  }

  if (subjectId) {
    where.subjectId = subjectId
  }

  if (lessonId) {
    where.lessonId = lessonId
  }

  if (minValue !== undefined || maxValue !== undefined) {
    const valueFilter: Record<string, unknown> = {}
    if (minValue !== undefined) {
      valueFilter.gte = minValue
    }
    if (maxValue !== undefined) {
      valueFilter.lte = maxValue
    }
    where.value = valueFilter
  }

  if (startDate || endDate) {
    const dateFilter: Record<string, unknown> = {}
    if (startDate) {
      dateFilter.gte = new Date(startDate)
    }
    if (endDate) {
      dateFilter.lte = new Date(endDate)
    }
    where.createdAt = dateFilter
  }

  const skip = (page - 1) * limit

  const [data, total] = await Promise.all([
    prisma.grade.findMany({
      where,
      include: gradeInclude,
      orderBy: { [sortBy]: order },
      skip,
      take: limit,
    }),
    prisma.grade.count({ where }),
  ])

  return {
    data,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  }
}

export async function findById(id: number) {
  const grade = await prisma.grade.findUnique({
    where: { id },
    include: gradeInclude,
  })

  if (!grade) {
    throw new AppError("Grade not found", 404)
  }

  return grade
}

export async function create(data: CreateGradeInput) {
  const { studentId, lessonId, subjectId, classId, value, comment } = data

  const [lesson, subject, classEntity, student] = await Promise.all([
    prisma.lesson.findUnique({ where: { id: lessonId } }),
    prisma.subject.findUnique({ where: { id: subjectId } }),
    prisma.class.findUnique({ where: { id: classId } }),
    prisma.user.findUnique({ where: { id: studentId } }),
  ])

  if (!lesson) {
    throw new AppError("Lesson not found", 404)
  }

  if (!subject) {
    throw new AppError("Subject not found", 404)
  }

  if (!classEntity) {
    throw new AppError("Class not found", 404)
  }

  if (!student) {
    throw new AppError("Student not found", 404)
  }

  if (student.role !== "STUDENT") {
    throw new AppError("User is not a student", 409)
  }

  if (lesson.subjectId !== subjectId) {
    throw new AppError("Subject does not match lesson", 409)
  }

  return prisma.grade.create({
    data: {
      value,
      comment,
      studentId,
      lessonId,
      subjectId,
      classId,
    },
    include: gradeInclude,
  })
}

export async function update(id: number, data: UpdateGradeInput) {
  const existing = await prisma.grade.findUnique({ where: { id } })

  if (!existing) {
    throw new AppError("Grade not found", 404)
  }

  return prisma.grade.update({
    where: { id },
    data,
    include: gradeInclude,
  })
}

export async function remove(id: number) {
  const existing = await prisma.grade.findUnique({ where: { id } })

  if (!existing) {
    throw new AppError("Grade not found", 404)
  }

  await prisma.grade.delete({ where: { id } })
}
