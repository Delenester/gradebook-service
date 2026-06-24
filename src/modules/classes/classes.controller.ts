import type { Request, Response } from "express"
import * as classesService from "@/modules/classes/classes.service"

export async function getAll(req: Request, res: Response): Promise<void> {
  const page = Number(req.query.page) || 1
  const limit = Number(req.query.limit) || 20
  const result = await classesService.findAll(page, limit)
  res.json(result)
}

export async function getById(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id)
  const classItem = await classesService.findById(id)
  res.json(classItem)
}

export async function create(req: Request, res: Response): Promise<void> {
  const classItem = await classesService.create(req.body)
  res.status(201).json(classItem)
}

export async function update(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id)
  const classItem = await classesService.update(id, req.body)
  res.json(classItem)
}

export async function remove(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id)
  await classesService.remove(id)
  res.json({ message: "Class deleted successfully" })
}
