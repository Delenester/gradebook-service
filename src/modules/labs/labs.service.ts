import { prisma } from "@/config/database"
import { AppError } from "@/utils/app-error.util"
import type {
  CreateLabInput,
  UpdateLabInput,
  ListLabsQuery,
  CreateMaterialInput,
  CreateTeamInput,
  UpdateTeamInput,
} from "@/modules/labs/labs.types"

export const labService = {
  async create(data: CreateLabInput & { teacherId: number }) {
    return prisma.lab.create({
      data: {
        title: data.title,
        description: data.description,
        subjectId: data.subjectId,
        classId: data.classId,
        teacherId: data.teacherId,
        dueDate: new Date(data.dueDate),
        isTeamWork: data.isTeamWork ?? false,
        maxScore: data.maxScore ?? 100,
      },
      include: {
        subject: true,
        class: true,
        teacher: true,
      },
    })
  },

  async findById(id: number) {
    return prisma.lab.findUnique({
      where: { id },
      include: {
        subject: true,
        class: true,
        teacher: true,
        submissions: true,
        materials: true,
        teams: {
          include: { members: true },
        },
      },
    })
  },

  async list(query: ListLabsQuery) {
    const { subjectId, classId, teacherId, page = 1, limit = 10 } = query

    const where: Record<string, unknown> = {}

    if (subjectId !== undefined) where.subjectId = subjectId
    if (classId !== undefined) where.classId = classId
    if (teacherId !== undefined) where.teacherId = teacherId

    const skip = (page - 1) * limit

    const [items, total] = await Promise.all([
      prisma.lab.findMany({
        where,
        skip,
        take: limit,
        include: {
          subject: true,
          class: true,
          teacher: true,
          _count: {
            select: {
              submissions: true,
              materials: true,
              teams: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.lab.count({ where }),
    ])

    return { items, total, page, limit }
  },

  async update(id: number, data: UpdateLabInput) {
    const updateData: Record<string, unknown> = {}

    if (data.title !== undefined) updateData.title = data.title
    if (data.description !== undefined) updateData.description = data.description
    if (data.subjectId !== undefined) updateData.subjectId = data.subjectId
    if (data.classId !== undefined) updateData.classId = data.classId
    if (data.dueDate !== undefined) updateData.dueDate = new Date(data.dueDate)
    if (data.isTeamWork !== undefined) updateData.isTeamWork = data.isTeamWork
    if (data.maxScore !== undefined) updateData.maxScore = data.maxScore

    return prisma.lab.update({
      where: { id },
      data: updateData,
      include: {
        subject: true,
        class: true,
        teacher: true,
      },
    })
  },

  async delete(id: number) {
    return prisma.lab.delete({ where: { id } })
  },

  async submitSubmission(
    labId: number,
    studentId: number,
    fileUrl?: string,
    comment?: string,
  ) {
    const lab = await prisma.lab.findUnique({ where: { id: labId } })

    if (!lab) {
      throw new AppError("Lab not found", 400)
    }

    if (new Date() > lab.dueDate) {
      throw new AppError("Submission deadline has passed", 400)
    }

    const existing = await prisma.labSubmission.findFirst({
      where: { labId, studentId },
    })

    if (existing) {
      throw new AppError("You have already submitted this lab", 400)
    }

    return prisma.labSubmission.create({
      data: {
        labId,
        studentId,
        fileUrl,
        content: comment || null,
        status: "SUBMITTED",
      },
    })
  },

  async gradeSubmission(
    labId: number,
    studentId: number,
    grade: number,
    teacherComment?: string,
  ) {
    const lab = await prisma.lab.findUnique({ where: { id: labId } })

    if (!lab) {
      throw new AppError("Lab not found", 400)
    }

    if (grade < 0 || (lab.maxScore !== null && grade > lab.maxScore)) {
      throw new AppError(`Grade must be between 0 and ${lab.maxScore}`, 400)
    }

    const submission = await prisma.labSubmission.findFirst({
      where: { labId, studentId },
    })

    if (!submission) {
      throw new AppError("Submission not found", 404)
    }

    return prisma.labSubmission.update({
      where: { id: submission.id },
      data: {
        grade,
        feedback: teacherComment || null,
        status: "GRADED",
      },
    })
  },

  async getMySubmission(labId: number, studentId: number) {
    return prisma.labSubmission.findFirst({
      where: { labId, studentId },
    })
  },

  async getSubmissions(labId: number) {
    return prisma.labSubmission.findMany({
      where: { labId },
      include: { student: true },
      orderBy: { createdAt: "desc" },
    })
  },

  async listMaterials(labId: number) {
    return prisma.labMaterial.findMany({
      where: { labId },
      orderBy: { createdAt: "desc" },
    })
  },

  async addMaterial(labId: number, data: CreateMaterialInput) {
    const lab = await prisma.lab.findUnique({
      where: { id: labId },
      select: { subjectId: true },
    })

    if (!lab) {
      throw new AppError("Lab not found", 404)
    }

    return prisma.labMaterial.create({
      data: {
        labId,
        title: data.title,
        url: data.url,
        type: data.type,
        subjectId: lab.subjectId,
      },
    })
  },

  async removeMaterial(id: number) {
    return prisma.labMaterial.delete({ where: { id } })
  },

  async listTeams(labId: number) {
    return prisma.labTeam.findMany({
      where: { labId },
      include: { members: true },
    })
  },

  async createTeam(labId: number, data: CreateTeamInput) {
    const { memberIds, ...teamData } = data

    return prisma.labTeam.create({
      data: {
        labId,
        name: teamData.name,
        ...(memberIds !== undefined && memberIds.length > 0
          ? { members: { connect: memberIds.map((id: number) => ({ id })) } }
          : {}),
      },
      include: { members: true },
    })
  },

  async updateTeam(id: number, data: UpdateTeamInput) {
    const { memberIds, ...teamData } = data

    const updateData: Record<string, unknown> = {}

    if (teamData.name !== undefined) {
      updateData.name = teamData.name
    }

    if (memberIds !== undefined) {
      updateData.members = { set: memberIds.map((id: number) => ({ id })) }
    }

    return prisma.labTeam.update({
      where: { id },
      data: updateData,
      include: { members: true },
    })
  },

  async deleteTeam(id: number) {
    return prisma.labTeam.delete({ where: { id } })
  },

  async addTeamMember(teamId: number, userId: number) {
    return prisma.labTeam.update({
      where: { id: teamId },
      data: { members: { connect: { id: userId } } },
      include: { members: true },
    })
  },

  async removeTeamMember(teamId: number, userId: number) {
    return prisma.labTeam.update({
      where: { id: teamId },
      data: { members: { disconnect: { id: userId } } },
      include: { members: true },
    })
  },
}
