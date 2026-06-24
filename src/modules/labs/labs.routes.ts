import { Router } from "express"
import { labController } from "@/modules/labs/labs.controller"
import { authMiddleware } from "@/middleware/auth.middleware"
import { upload } from "@/config/upload"

const router = Router()

/**
 * @swagger
 * /api/labs:
 *   post:
 *     tags: [Labs]
 *     summary: Create a new lab
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - subjectId
 *               - classId
 *               - deadline
 *             properties:
 *               title:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 200
 *               description:
 *                 type: string
 *                 maxLength: 2000
 *               subjectId:
 *                 type: integer
 *               classId:
 *                 type: integer
 *               deadline:
 *                 type: string
 *                 format: date-time
 *               isTeamWork:
 *                 type: boolean
 *               maxScore:
 *                 type: integer
 *                 default: 100
 *     responses:
 *       201:
 *         description: Lab created
 *       400:
 *         description: Validation error
 */
router.post("/", authMiddleware, labController.create)

/**
 * @swagger
 * /api/labs:
 *   get:
 *     tags: [Labs]
 *     summary: List all labs
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: query
 *         name: subjectId
 *         schema:
 *           type: integer
 *       - in: query
 *         name: classId
 *         schema:
 *           type: integer
 *       - in: query
 *         name: teacherId
 *         schema:
 *           type: integer
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Paginated list of labs
 */
router.get("/", authMiddleware, labController.list)

/**
 * @swagger
 * /api/labs/{id}:
 *   get:
 *     tags: [Labs]
 *     summary: Get a lab by ID
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lab details
 *       404:
 *         description: Lab not found
 */
router.get("/:id", authMiddleware, labController.findById)

/**
 * @swagger
 * /api/labs/{id}:
 *   put:
 *     tags: [Labs]
 *     summary: Update a lab
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               subjectId:
 *                 type: integer
 *               classId:
 *                 type: integer
 *               deadline:
 *                 type: string
 *                 format: date-time
 *               isTeamWork:
 *                 type: boolean
 *               maxScore:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Lab updated
 *       404:
 *         description: Lab not found
 */
router.put("/:id", authMiddleware, labController.update)

/**
 * @swagger
 * /api/labs/{id}:
 *   delete:
 *     tags: [Labs]
 *     summary: Delete a lab
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Lab deleted
 */
router.delete("/:id", authMiddleware, labController.delete)

/**
 * @swagger
 * /api/labs/{labId}/submissions:
 *   post:
 *     tags: [Labs]
 *     summary: Submit a lab (student)
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: labId
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *               comment:
 *                 type: string
 *                 maxLength: 1000
 *     responses:
 *       201:
 *         description: Submission created
 *       400:
 *         description: Validation error or already submitted
 */
router.post(
  "/:labId/submissions",
  authMiddleware,
  upload.single("file"),
  labController.submit,
)

/**
 * @swagger
 * /api/labs/{labId}/submissions/my:
 *   get:
 *     tags: [Labs]
 *     summary: Get my submission for a lab (student)
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: labId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: My submission
 *       404:
 *         description: Not submitted yet
 */
router.get("/:labId/submissions/my", authMiddleware, labController.getMySubmission)

/**
 * @swagger
 * /api/labs/{labId}/submissions:
 *   get:
 *     tags: [Labs]
 *     summary: Get all submissions for a lab (teacher)
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: labId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of submissions
 */
router.get("/:labId/submissions", authMiddleware, labController.getSubmissions)

/**
 * @swagger
 * /api/labs/{labId}/submissions/{studentId}/grade:
 *   put:
 *     tags: [Labs]
 *     summary: Grade a submission (teacher)
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: labId
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: studentId
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - grade
 *             properties:
 *               grade:
 *                 type: integer
 *                 minimum: 0
 *               teacherComment:
 *                 type: string
 *                 maxLength: 2000
 *     responses:
 *       200:
 *         description: Submission graded
 *       400:
 *         description: Grade out of range
 */
router.put(
  "/:labId/submissions/:studentId/grade",
  authMiddleware,
  labController.grade,
)

/**
 * @swagger
 * /api/labs/{labId}/materials:
 *   get:
 *     tags: [Labs]
 *     summary: List lab materials
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: labId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of materials
 */
router.get("/:labId/materials", authMiddleware, labController.listMaterials)

/**
 * @swagger
 * /api/labs/{labId}/materials:
 *   post:
 *     tags: [Labs]
 *     summary: Add material to a lab (teacher)
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: labId
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - type
 *               - file
 *             properties:
 *               title:
 *                 type: string
 *               type:
 *                 type: string
 *                 enum: [THEORY, TASK, SOLUTION, REFERENCE]
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Material created
 */
router.post(
  "/:labId/materials",
  authMiddleware,
  upload.single("file"),
  labController.addMaterial,
)

/**
 * @swagger
 * /api/labs/{labId}/materials/{materialId}:
 *   delete:
 *     tags: [Labs]
 *     summary: Remove material from a lab (teacher)
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: labId
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: materialId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Material removed
 */
router.delete(
  "/:labId/materials/:materialId",
  authMiddleware,
  labController.removeMaterial,
)

/**
 * @swagger
 * /api/labs/{labId}/teams:
 *   get:
 *     tags: [Labs]
 *     summary: List lab teams
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: labId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of teams
 */
router.get("/:labId/teams", authMiddleware, labController.listTeams)

/**
 * @swagger
 * /api/labs/{labId}/teams:
 *   post:
 *     tags: [Labs]
 *     summary: Create a team for a lab (teacher)
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: labId
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *               memberIds:
 *                 type: array
 *                 items:
 *                   type: integer
 *     responses:
 *       201:
 *         description: Team created
 */
router.post("/:labId/teams", authMiddleware, labController.createTeam)

/**
 * @swagger
 * /api/labs/{labId}/teams/{teamId}:
 *   put:
 *     tags: [Labs]
 *     summary: Update a team (teacher)
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: labId
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: teamId
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               memberIds:
 *                 type: array
 *                 items:
 *                   type: integer
 *     responses:
 *       200:
 *         description: Team updated
 */
router.put("/:labId/teams/:teamId", authMiddleware, labController.updateTeam)

/**
 * @swagger
 * /api/labs/{labId}/teams/{teamId}:
 *   delete:
 *     tags: [Labs]
 *     summary: Delete a team (teacher)
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: labId
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: teamId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Team deleted
 */
router.delete("/:labId/teams/:teamId", authMiddleware, labController.deleteTeam)

/**
 * @swagger
 * /api/labs/{labId}/teams/{teamId}/members:
 *   post:
 *     tags: [Labs]
 *     summary: Add member to a team (teacher)
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: labId
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: teamId
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *             properties:
 *               userId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Member added
 */
router.post(
  "/:labId/teams/:teamId/members",
  authMiddleware,
  labController.addTeamMember,
)

/**
 * @swagger
 * /api/labs/{labId}/teams/{teamId}/members/{userId}:
 *   delete:
 *     tags: [Labs]
 *     summary: Remove member from a team (teacher)
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: labId
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: teamId
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Member removed
 */
router.delete(
  "/:labId/teams/:teamId/members/:userId",
  authMiddleware,
  labController.removeTeamMember,
)

export default router
