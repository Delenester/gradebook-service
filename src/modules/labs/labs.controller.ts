import type { Response, NextFunction } from "express"
import type { AuthRequest } from "@/types/auth.types"
import { labService } from "@/modules/labs/labs.service"
import {
  createLabSchema,
  updateLabSchema,
  createSubmissionSchema,
  gradeSubmissionSchema,
} from "@/modules/labs/labs.schema"

export const labController = {
  async create(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = req.user!
      const parsed = createLabSchema.parse(req.body)
      const lab = await labService.create({ ...parsed, teacherId: user.userId })
      res.status(201).json(lab)
    } catch (error) {
      next(error)
    }
  },

  async findById(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.id)
      const lab = await labService.findById(id)

      if (!lab) {
        res.status(404).json({ error: "Lab not found" })
        return
      }

      res.json(lab)
    } catch (error) {
      next(error)
    }
  },

  async list(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const query = {
        subjectId: req.query.subjectId ? Number(req.query.subjectId) : undefined,
        classId: req.query.classId ? Number(req.query.classId) : undefined,
        teacherId: req.query.teacherId ? Number(req.query.teacherId) : undefined,
        page: req.query.page ? Number(req.query.page) : 1,
        limit: req.query.limit ? Number(req.query.limit) : 10,
      }

      const result = await labService.list(query)
      res.json(result)
    } catch (error) {
      next(error)
    }
  },

  async update(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.id)
      const parsed = updateLabSchema.parse(req.body)
      const lab = await labService.update(id, parsed)
      res.json(lab)
    } catch (error) {
      next(error)
    }
  },

  async delete(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.id)
      await labService.delete(id)
      res.status(204).send()
    } catch (error) {
      next(error)
    }
  },

  async submit(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = req.user!
      const labId = Number(req.params.labId)
      const parsed = createSubmissionSchema.parse(req.body)
      const fileUrl = req.file ? req.file.path : undefined

      const submission = await labService.submitSubmission(
        labId,
        user.userId,
        fileUrl,
        parsed.content,
      )

      res.status(201).json(submission)
    } catch (error) {
      next(error)
    }
  },

  async grade(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const labId = Number(req.params.labId)
      const studentId = Number(req.params.studentId)
      const parsed = gradeSubmissionSchema.parse(req.body)

      const submission = await labService.gradeSubmission(
        labId,
        studentId,
        parsed.grade,
        parsed.feedback,
      )

      res.json(submission)
    } catch (error) {
      next(error)
    }
  },

  async getMySubmission(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = req.user!
      const labId = Number(req.params.labId)

      const submission = await labService.getMySubmission(labId, user.userId)

      if (!submission) {
        res.status(404).json({ error: "Submission not found" })
        return
      }

      res.json(submission)
    } catch (error) {
      next(error)
    }
  },

  async getSubmissions(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const labId = Number(req.params.labId)
      const submissions = await labService.getSubmissions(labId)
      res.json(submissions)
    } catch (error) {
      next(error)
    }
  },

  async listMaterials(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const labId = Number(req.params.labId)
      const materials = await labService.listMaterials(labId)
      res.json(materials)
    } catch (error) {
      next(error)
    }
  },

  async addMaterial(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const labId = Number(req.params.labId)

      if (!req.file) {
        res.status(400).json({ error: "File is required" })
        return
      }

      const material = await labService.addMaterial(labId, {
        title: req.body.title,
        url: req.file.path,
        type: req.body.type,
      })

      res.status(201).json(material)
    } catch (error) {
      next(error)
    }
  },

  async removeMaterial(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.materialId)
      await labService.removeMaterial(id)
      res.status(204).send()
    } catch (error) {
      next(error)
    }
  },

  async listTeams(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const labId = Number(req.params.labId)
      const teams = await labService.listTeams(labId)
      res.json(teams)
    } catch (error) {
      next(error)
    }
  },

  async createTeam(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const labId = Number(req.params.labId)
      const team = await labService.createTeam(labId, req.body)
      res.status(201).json(team)
    } catch (error) {
      next(error)
    }
  },

  async updateTeam(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const teamId = Number(req.params.teamId)
      const team = await labService.updateTeam(teamId, req.body)
      res.json(team)
    } catch (error) {
      next(error)
    }
  },

  async deleteTeam(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const teamId = Number(req.params.teamId)
      await labService.deleteTeam(teamId)
      res.status(204).send()
    } catch (error) {
      next(error)
    }
  },

  async addTeamMember(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const teamId = Number(req.params.teamId)
      const userId = Number(req.body.userId)
      const team = await labService.addTeamMember(teamId, userId)
      res.json(team)
    } catch (error) {
      next(error)
    }
  },

  async removeTeamMember(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const teamId = Number(req.params.teamId)
      const userId = Number(req.params.userId)
      const team = await labService.removeTeamMember(teamId, userId)
      res.json(team)
    } catch (error) {
      next(error)
    }
  },
}
