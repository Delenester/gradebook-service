import { prisma } from "@/config/database"
import { AppError } from "@/utils/app-error.util"
import type { CreateLessonInput, UpdateLessonInput, LessonQueryParams, UserPayload, PaginationMeta } from "./lessons.types"

interface FindAllResult {
  data: Array<Record<string, unknown>>
  meta: PaginationMeta
}

interface FindByIdResult {
  data: Record<string, unknown> | null
}

interface CreateResult {
  data: Record<string, unknown>
}

interface UpdateResult {
  data: Record<string, unknown>
}

interface DeleteResult {
  data: { message: string }
}

export const lessonsService = {
  async findAll(filters: LessonQueryParams, user: UserPayload): Promise<FindAllResult> {
    const where: Record<string, unknown> = {}

    if (filters.classId) {
      where.classId = filters.classId
    }

    if (filters.subjectId) {
      where.subjectId = filters.subjectId
    }

    if (filters.date) {
      const dateObj = new Date(filters.date + "T00:00:00.000Z")
      const endDate = new Date(dateObj)
      endDate.setUTCDate(endDate.getUTCDate() + 1)
      where.date = {
        gte: dateObj,
        lt: endDate,
      }
    } else if (filters.startDate || filters.endDate) {
      const dateFilter: Record<string, Date> = {}
      if (filters.startDate) {
        dateFilter.gte = new Date(filters.startDate + "T00:00:00.000Z")
      }
      if (filters.endDate) {
        dateFilter.lte = new Date(filters.endDate + "T23:59:59.999Z")
      }
      where.date = dateFilter
    }

    if (user.role === "TEACHER") {
      where.teacherId = user.userId
    }

    const sortBy = filters.sortBy || "date"
    const order = filters.order || "desc"
    const page = filters.page || 1
    const limit = filters.limit || 10
    const skip = (page - 1) * limit

    const [records, total] = await Promise.all([
      prisma.lesson.findMany({
        where,
        include: {
          subject: true,
          class: true,
          teacher: true,
          _count: { select: { grades: true } },
        },
        orderBy: { [sortBy]: order },
        skip,
        take: limit,
      }),
      prisma.lesson.count({ where }),
    ])

    const data = records.map((record) => {
      const { _count, ...rest } = record as Record<string, unknown> & { _count?: { grades: number } }
      return {
        ...rest,
        gradesCount: _count?.grades ?? 0,
      }
    })

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    }
  },

  async findById(id: number): Promise<FindByIdResult> {
    const lesson = await prisma.lesson.findUnique({
      where: { id },
      include: {
        subject: true,
        class: true,
        teacher: true,
        grades: {
          include: {
            student: true,
          },
        },
      },
    })

    if (!lesson) {
      throw new AppError("Lesson not found", 404)
    }

    return { data: lesson as Record<string, unknown> }
  },

  async create(data: CreateLessonInput, user: UserPayload): Promise<CreateResult> {
    const lessonDate = new Date(data.date + "T00:00:00.000Z")
    const nextDay = new Date(lessonDate)
    nextDay.setUTCDate(nextDay.getUTCDate() + 1)

    const program = await prisma.subjectProgram.findFirst({
      where: {
        subjectId: data.subjectId,
      },
    })

    if (!program) {
      throw new AppError("Subject does not belong to the specified class", 400)
    }

    const teacher = await prisma.user.findUnique({
      where: { id: user.userId },
    })

    if (!teacher || teacher.role !== "TEACHER") {
      throw new AppError("Authenticated user is not a teacher", 403)
    }

    const duplicate = await prisma.lesson.findFirst({
      where: {
        subjectId: data.subjectId,
        classId: data.classId,
        date: {
          gte: lessonDate,
          lt: nextDay,
        },
      },
    })

    if (duplicate) {
      throw new AppError("A lesson with the same subject, class, and date already exists", 409)
    }

    const endTime = new Date(lessonDate)
    endTime.setUTCHours(endTime.getUTCHours() + 1)

    const lesson = await prisma.lesson.create({
      data: {
        subjectId: data.subjectId,
        classId: data.classId,
        teacherId: user.userId,
        date: lessonDate,
        startTime: lessonDate,
        endTime,
        title: data.title,
        type: "LECTURE",
      },
      include: {
        subject: true,
        class: true,
        teacher: true,
      },
    })

    return { data: lesson as Record<string, unknown> }
  },

  async update(id: number, data: UpdateLessonInput): Promise<UpdateResult> {
    const existing = await prisma.lesson.findUnique({ where: { id } })

    if (!existing) {
      throw new AppError("Lesson not found", 404)
    }

    const updateData: Record<string, unknown> = {}

    if (data.date) {
      updateData.date = new Date(data.date + "T00:00:00.000Z")
    }

    if (data.title) {
      updateData.title = data.title
    }

    const lesson = await prisma.lesson.update({
      where: { id },
      data: updateData,
      include: {
        subject: true,
        class: true,
        teacher: true,
      },
    })

    return { data: lesson as Record<string, unknown> }
  },

  async delete(id: number): Promise<DeleteResult> {
    const existing = await prisma.lesson.findUnique({ where: { id } })

    if (!existing) {
      throw new AppError("Lesson not found", 404)
    }

    await prisma.lesson.delete({ where: { id } })

    return { data: { message: "Lesson deleted successfully" } }
  },
}
