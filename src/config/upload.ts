import multer from "multer"
import path from "path"
import { v4 as uuidv4 } from "uuid"
import type { Request } from "express"

const ALLOWED_MIMES: string[] = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/zip",
  "application/x-zip-compressed",
  "image/png",
  "image/jpeg",
]

const storage = multer.diskStorage({
  destination: (
    req: Request,
    _file: Express.Multer.File,
    cb: (error: Error | null, destination: string) => void,
  ): void => {
    let subfolder = "files"
    const pathname: string = req.path
    if (pathname.includes("/submissions")) {
      subfolder = "submissions"
    } else if (pathname.includes("/materials")) {
      subfolder = "materials"
    }
    cb(null, path.join(__dirname, "../../uploads", subfolder))
  },
  filename: (
    _req: Request,
    file: Express.Multer.File,
    cb: (error: Error | null, filename: string) => void,
  ): void => {
    const ext: string = path.extname(file.originalname)
    cb(null, `${uuidv4()}${ext}`)
  },
})

const fileFilter = (
  _req: Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback,
): void => {
  if (ALLOWED_MIMES.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error("Only PDF, DOCX, ZIP, PNG, and JPG files are allowed"))
  }
}

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 50 * 1024 * 1024 },
})
