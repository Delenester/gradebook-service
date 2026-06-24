import { Router } from "express"
import { authMiddleware } from "@/middleware/auth.middleware"
import { roleMiddleware } from "@/middleware/role.middleware"
import { validateMiddleware } from "@/middleware/validate.middleware"
import { createClassSchema, updateClassSchema } from "@/modules/classes/classes.schema"
import * as classesController from "@/modules/classes/classes.controller"

const router = Router()

/**
 * @swagger
 * /classes:
 *   get:
 *     summary: Get all classes
 *     description: Retrieves a paginated list of all classes
 *     tags: [Classes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *         description: Number of items per page
 *     responses:
 *       200:
 *         description: Paginated list of classes
 */
router.get("/", authMiddleware, classesController.getAll)

/**
 * @swagger
 * /classes/{id}:
 *   get:
 *     summary: Get class by ID
 *     description: Retrieves a single class with teacher, students, and subjects
 *     tags: [Classes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Class ID
 *     responses:
 *       200:
 *         description: Class details
 *       404:
 *         description: Class not found
 */
router.get("/:id", authMiddleware, classesController.getById)

/**
 * @swagger
 * /classes:
 *   post:
 *     summary: Create a new class
 *     description: Creates a new class (Admin only)
 *     tags: [Classes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - teacherId
 *             properties:
 *               name:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 10
 *               teacherId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Class created successfully
 *       409:
 *         description: A class with this name already exists
 */
router.post(
  "/",
  authMiddleware,
  roleMiddleware(["ADMIN"]),
  validateMiddleware(createClassSchema),
  classesController.create,
)

/**
 * @swagger
 * /classes/{id}:
 *   put:
 *     summary: Update a class
 *     description: Updates an existing class (Admin only)
 *     tags: [Classes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Class ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 10
 *               teacherId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Class updated successfully
 *       404:
 *         description: Class not found
 *       409:
 *         description: A class with this name already exists
 */
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware(["ADMIN"]),
  validateMiddleware(updateClassSchema),
  classesController.update,
)

/**
 * @swagger
 * /classes/{id}:
 *   delete:
 *     summary: Delete a class
 *     description: Deletes a class (Admin only)
 *     tags: [Classes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Class ID
 *     responses:
 *       200:
 *         description: Class deleted successfully
 *       404:
 *         description: Class not found
 */
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware(["ADMIN"]),
  classesController.remove,
)

export default router
