import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  await prisma.grade.deleteMany()
  await prisma.labSubmission.deleteMany()
  await prisma.labMaterial.deleteMany()
  await prisma.labTeam.deleteMany()
  await prisma.lab.deleteMany()
  await prisma.lesson.deleteMany()
  await prisma.subjectProgram.deleteMany()
  await prisma.subject.deleteMany()
  await prisma.class.deleteMany()
  await prisma.user.deleteMany()

  await prisma.user.create({ data: { id: 1, email: "admin@school.com", password: "hashedPassword123", firstName: "Admin", lastName: "User", role: "ADMIN" } })
  await prisma.user.create({ data: { id: 2, email: "teacher1@school.com", password: "hashedPassword123", firstName: "Teacher", lastName: "One", role: "TEACHER" } })
  await prisma.user.create({ data: { id: 3, email: "teacher2@school.com", password: "hashedPassword123", firstName: "Teacher", lastName: "Two", role: "TEACHER" } })
  await prisma.user.create({ data: { id: 4, email: "student1@school.com", password: "hashedPassword123", firstName: "Student", lastName: "One", role: "STUDENT" } })
  await prisma.user.create({ data: { id: 5, email: "student2@school.com", password: "hashedPassword123", firstName: "Student", lastName: "Two", role: "STUDENT" } })
  await prisma.user.create({ data: { id: 6, email: "student3@school.com", password: "hashedPassword123", firstName: "Student", lastName: "Three", role: "STUDENT" } })

  await prisma.class.create({ data: { id: 1, name: "10А", code: "10A", teacherId: 2 } })
  await prisma.class.create({ data: { id: 2, name: "10Б", code: "10B", teacherId: 2 } })
  await prisma.class.create({ data: { id: 3, name: "11А", code: "11A", teacherId: 3 } })

  await prisma.user.update({ where: { id: 4 }, data: { classStudents: { connect: { id: 1 } } } })
  await prisma.user.update({ where: { id: 5 }, data: { classStudents: { connect: { id: 1 } } } })
  await prisma.user.update({ where: { id: 6 }, data: { classStudents: { connect: { id: 2 } } } })

  await prisma.subject.create({ data: { id: 1, name: "Математика", code: "MATH10A", classId: 1, teacherId: 2 } })
  await prisma.subject.create({ data: { id: 2, name: "Физика", code: "PHYS10A", classId: 1, teacherId: 2 } })
  await prisma.subject.create({ data: { id: 3, name: "Русский язык", code: "RUS10B", classId: 2, teacherId: 2 } })
  await prisma.subject.create({ data: { id: 4, name: "Информатика", code: "CS11A", classId: 3, teacherId: 3 } })

  await prisma.lesson.create({ data: { id: 1, title: "Введение в алгебру", date: new Date("2024-09-02"), startTime: new Date("2024-09-02T09:00:00Z"), endTime: new Date("2024-09-02T09:45:00Z"), subjectId: 1, classId: 1, teacherId: 2, type: "LECTURE" } })
  await prisma.lesson.create({ data: { id: 2, title: "Механика", date: new Date("2024-09-03"), startTime: new Date("2024-09-03T09:00:00Z"), endTime: new Date("2024-09-03T09:45:00Z"), subjectId: 2, classId: 1, teacherId: 2, type: "LECTURE" } })
  await prisma.lesson.create({ data: { id: 3, title: "Грамматика", date: new Date("2024-09-04"), startTime: new Date("2024-09-04T09:00:00Z"), endTime: new Date("2024-09-04T09:45:00Z"), subjectId: 3, classId: 2, teacherId: 2, type: "LECTURE" } })
  await prisma.lesson.create({ data: { id: 4, title: "Основы программирования", date: new Date("2024-09-05"), startTime: new Date("2024-09-05T09:00:00Z"), endTime: new Date("2024-09-05T09:45:00Z"), subjectId: 4, classId: 3, teacherId: 3, type: "LECTURE" } })

  await prisma.grade.create({ data: { id: 1, value: 5, comment: "Отлично", studentId: 4, lessonId: 1, subjectId: 1, classId: 1 } })
  await prisma.grade.create({ data: { id: 2, value: 4, comment: "Хорошо", studentId: 5, lessonId: 1, subjectId: 1, classId: 1 } })
  await prisma.grade.create({ data: { id: 3, value: 3, comment: "Удовлетворительно", studentId: 4, lessonId: 2, subjectId: 2, classId: 1 } })
  await prisma.grade.create({ data: { id: 4, value: 5, comment: "Отлично", studentId: 5, lessonId: 2, subjectId: 2, classId: 1 } })
  await prisma.grade.create({ data: { id: 5, value: 4, comment: "Хорошо", studentId: 6, lessonId: 3, subjectId: 3, classId: 2 } })
  await prisma.grade.create({ data: { id: 6, value: 5, comment: "Отлично", studentId: 6, lessonId: 3, subjectId: 3, classId: 2 } })
  await prisma.grade.create({ data: { id: 7, value: 4, comment: "Хорошо", studentId: 4, lessonId: 4, subjectId: 4, classId: 3 } })
  await prisma.grade.create({ data: { id: 8, value: 3, comment: "Удовлетворительно", studentId: 5, lessonId: 4, subjectId: 4, classId: 3 } })

  await prisma.lab.create({ data: { id: 1, title: "Лабораторная работа: Решение уравнений", description: "Индивидуальная работа по решению квадратных уравнений", dueDate: new Date("2024-09-16"), subjectId: 1, classId: 1, teacherId: 2 } })
  await prisma.lab.create({ data: { id: 2, title: "Лабораторная работа: Измерение скорости", description: "Командная работа по измерению скорости движения", dueDate: new Date("2024-09-23"), subjectId: 2, classId: 1, teacherId: 2 } })

  await prisma.labMaterial.create({ data: { id: 1, title: "Методические указания", type: "FILE", url: "/uploads/lab1-guide.pdf", labId: 1, subjectId: 1 } })
  await prisma.labMaterial.create({ data: { id: 2, title: "Дополнительные материалы", type: "LINK", url: "https://example.com/math-lab", labId: 1, subjectId: 1 } })

  await prisma.labTeam.create({ data: { id: 1, name: "Команда 1", labId: 2, members: { connect: [{ id: 4 }, { id: 5 }] } } })

  await prisma.subjectProgram.create({ data: { id: 1, title: "Неделя 1: Числа и выражения", description: "Изучение числовых выражений", content: "Материалы первой недели", subjectId: 1, order: 1 } })
  await prisma.subjectProgram.create({ data: { id: 2, title: "Неделя 2: Уравнения", description: "Решение линейных уравнений", content: "Материалы второй недели", subjectId: 1, order: 2 } })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
