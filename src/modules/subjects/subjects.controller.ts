import type { Request, Response, NextFunction } from "express"
import * as subjectsService from "./subjects.service"

export async function getAll(req: Request, res: Response, next: NextFunction) {
  try {
    const classId = req.query.classId ? Number(req.query.classId) : undefined
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 10

    const result = await subjectsService.findAll(classId, page, limit)
    res.json(result)
  } catch (error) {
    next(error)
  }
}

export async function getById(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id)
    const subject = await subjectsService.findById(id)
    res.json(subject)
  } catch (error) {
    next(error)
  }
}

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const subject = await subjectsService.create(req.body)
    res.status(201).json(subject)
  } catch (error) {
    next(error)
  }
}

export async function update(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id)
    const subject = await subjectsService.update(id, req.body)
    res.json(subject)
  } catch (error) {
    next(error)
  }
}

export async function remove(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id)
    await subjectsService.remove(id)
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}
