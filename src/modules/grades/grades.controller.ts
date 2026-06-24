import { Response } from "express"
import { AuthRequest } from "@/types/auth.types"
import * as gradesService from "./grades.service"
import { gradeQuerySchema } from "./grades.schema"
import { CreateGradeInput, UpdateGradeInput } from "./grades.types"

export async function getAll(req: AuthRequest, res: Response) {
  const query = gradeQuerySchema.parse(req.query)
  const result = await gradesService.findAll(query)
  res.json(result)
}

export async function getById(req: AuthRequest, res: Response) {
  const id = Number(req.params.id)
  const grade = await gradesService.findById(id)
  res.json(grade)
}

export async function create(req: AuthRequest, res: Response) {
  const data: CreateGradeInput = req.body
  const grade = await gradesService.create(data)
  res.status(201).json(grade)
}

export async function update(req: AuthRequest, res: Response) {
  const id = Number(req.params.id)
  const data: UpdateGradeInput = req.body
  const grade = await gradesService.update(id, data)
  res.json(grade)
}

export async function remove(req: AuthRequest, res: Response) {
  const id = Number(req.params.id)
  await gradesService.remove(id)
  res.status(204).send()
}
