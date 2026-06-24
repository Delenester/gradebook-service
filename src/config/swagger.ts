import swaggerJsdoc from "swagger-jsdoc"
import swaggerUi from "swagger-ui-express"
import { Express } from "express"

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Gradebook Service API",
      version: "1.0.0"
    },
    servers: [
      {
        url: "http://localhost:3003"
      }
    ],
    components: {
      securitySchemes: {
        cookieAuth: {
          type: "apiKey",
          in: "cookie",
          name: "token"
        }
      },
      schemas: {
        User: {
          type: "object",
          properties: {
            id: { type: "integer" },
            firstName: { type: "string" },
            lastName: { type: "string" },
            email: { type: "string", format: "email" },
            role: { type: "string", enum: ["STUDENT", "TEACHER", "ADMIN"] }
          }
        },
        Class: {
          type: "object",
          properties: {
            id: { type: "integer" },
            name: { type: "string" },
            teacher: { "$ref": "#/components/schemas/User" },
            students: {
              type: "array",
              items: { "$ref": "#/components/schemas/User" }
            },
            subjects: {
              type: "array",
              items: { "$ref": "#/components/schemas/Subject" }
            },
            createdAt: { type: "string", format: "date-time" }
          }
        },
        Subject: {
          type: "object",
          properties: {
            id: { type: "integer" },
            name: { type: "string" },
            class: { "$ref": "#/components/schemas/Class" },
            createdAt: { type: "string", format: "date-time" }
          }
        },
        Lesson: {
          type: "object",
          properties: {
            id: { type: "integer" },
            date: { type: "string", format: "date-time" },
            topic: { type: "string" },
            subject: { "$ref": "#/components/schemas/Subject" },
            class: { "$ref": "#/components/schemas/Class" },
            teacher: { "$ref": "#/components/schemas/User" },
            gradesCount: { type: "integer" },
            createdAt: { type: "string", format: "date-time" }
          }
        },
        Grade: {
          type: "object",
          properties: {
            id: { type: "integer" },
            value: { type: "number" },
            comment: { type: "string" },
            student: { "$ref": "#/components/schemas/User" },
            lesson: { "$ref": "#/components/schemas/Lesson" },
            subject: { "$ref": "#/components/schemas/Subject" },
            class: { "$ref": "#/components/schemas/Class" },
            createdAt: { type: "string", format: "date-time" }
          }
        },
        Lab: {
          type: "object",
          properties: {
            id: { type: "integer" },
            title: { type: "string" },
            description: { type: "string" },
            subject: { "$ref": "#/components/schemas/Subject" },
            class: { "$ref": "#/components/schemas/Class" },
            teacher: { "$ref": "#/components/schemas/User" },
            deadline: { type: "string", format: "date-time" },
            isTeamWork: { type: "boolean" },
            maxScore: { type: "integer" },
            createdAt: { type: "string", format: "date-time" }
          }
        },
        LabSubmission: {
          type: "object",
          properties: {
            id: { type: "integer" },
            labId: { type: "integer" },
            studentId: { type: "integer" },
            fileUrl: { type: "string" },
            comment: { type: "string" },
            grade: { type: "number" },
            teacherComment: { type: "string" },
            status: {
              type: "string",
              enum: ["PENDING", "SUBMITTED", "GRADED", "LATE"]
            },
            submittedAt: { type: "string", format: "date-time" },
            gradedAt: { type: "string", format: "date-time" }
          }
        },
        LabMaterial: {
          type: "object",
          properties: {
            id: { type: "integer" },
            labId: { type: "integer" },
            title: { type: "string" },
            fileUrl: { type: "string" },
            type: {
              type: "string",
              enum: ["FILE", "LINK", "TEXT"]
            }
          }
        },
        LabTeam: {
          type: "object",
          properties: {
            id: { type: "integer" },
            labId: { type: "integer" },
            name: { type: "string" },
            members: {
              type: "array",
              items: { "$ref": "#/components/schemas/User" }
            }
          }
        },
        SubjectProgram: {
          type: "object",
          properties: {
            id: { type: "integer" },
            subjectId: { type: "integer" },
            classId: { type: "integer" },
            weekNumber: { type: "integer" },
            type: { type: "string" },
            title: { type: "string" },
            description: { type: "string" }
          }
        },
        CreateClassRequest: {
          type: "object",
          required: ["name", "teacherId"],
          properties: {
            name: { type: "string" },
            teacherId: { type: "integer" }
          }
        },
        CreateSubjectRequest: {
          type: "object",
          required: ["name", "classId"],
          properties: {
            name: { type: "string" },
            classId: { type: "integer" }
          }
        },
        CreateLessonRequest: {
          type: "object",
          required: ["topic", "date", "subjectId", "classId", "teacherId"],
          properties: {
            topic: { type: "string" },
            date: { type: "string", format: "date-time" },
            subjectId: { type: "integer" },
            classId: { type: "integer" },
            teacherId: { type: "integer" }
          }
        },
        CreateGradeRequest: {
          type: "object",
          required: ["value", "studentId", "lessonId", "subjectId"],
          properties: {
            value: { type: "number" },
            studentId: { type: "integer" },
            lessonId: { type: "integer" },
            subjectId: { type: "integer" }
          }
        },
        CreateLabRequest: {
          type: "object",
          required: ["title", "deadline", "subjectId", "classId", "teacherId"],
          properties: {
            title: { type: "string" },
            description: { type: "string" },
            deadline: { type: "string", format: "date-time" },
            isTeamWork: { type: "boolean" },
            maxScore: { type: "integer" },
            subjectId: { type: "integer" },
            classId: { type: "integer" },
            teacherId: { type: "integer" }
          }
        },
        ErrorResponse: {
          type: "object",
          properties: {
            status: { type: "string", example: "error" },
            message: { type: "string" },
            details: { type: "object", nullable: true }
          }
        }
      }
    }
  },
  apis: ["./src/routes/*.ts"]
}

export function setupSwagger(app: Express) {
  const swaggerSpec = swaggerJsdoc(options)
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))
}
