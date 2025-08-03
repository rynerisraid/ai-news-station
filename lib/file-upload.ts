import multer from "multer"
import path from "path"
import fs from "fs"
import sharp from "sharp"
import { v4 as uuidv4 } from "uuid"
import type { Express } from "express"

const UPLOAD_DIR = process.env.UPLOAD_DIR || "./public/uploads"
const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"]

// Ensure upload directory exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true })
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(
      UPLOAD_DIR,
      new Date().getFullYear().toString(),
      (new Date().getMonth() + 1).toString().padStart(2, "0"),
    )

    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true })
    }

    cb(null, uploadPath)
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`
    cb(null, uniqueName)
  },
})

const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error("Invalid file type. Only images are allowed."))
  }
}

export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
  },
})

// Image processing utilities
export class ImageProcessor {
  static async processImage(
    inputPath: string,
    options: {
      width?: number
      height?: number
      quality?: number
      format?: "jpeg" | "png" | "webp"
    } = {},
  ): Promise<string> {
    const { width, height, quality = 80, format = "webp" } = options

    const outputPath = inputPath.replace(path.extname(inputPath), `.${format}`)

    let processor = sharp(inputPath)

    if (width || height) {
      processor = processor.resize(width, height, {
        fit: "inside",
        withoutEnlargement: true,
      })
    }

    switch (format) {
      case "jpeg":
        processor = processor.jpeg({ quality })
        break
      case "png":
        processor = processor.png({ quality })
        break
      case "webp":
        processor = processor.webp({ quality })
        break
    }

    await processor.toFile(outputPath)

    // Remove original file if format changed
    if (outputPath !== inputPath) {
      fs.unlinkSync(inputPath)
    }

    return outputPath
  }

  static async createThumbnail(inputPath: string, size = 300): Promise<string> {
    const thumbnailPath = inputPath.replace(path.extname(inputPath), `_thumb_${size}${path.extname(inputPath)}`)

    await sharp(inputPath)
      .resize(size, size, {
        fit: "cover",
        position: "center",
      })
      .webp({ quality: 80 })
      .toFile(thumbnailPath.replace(path.extname(thumbnailPath), ".webp"))

    return thumbnailPath.replace(path.extname(thumbnailPath), ".webp")
  }

  static async getImageMetadata(imagePath: string) {
    const metadata = await sharp(imagePath).metadata()
    return {
      width: metadata.width,
      height: metadata.height,
      format: metadata.format,
      size: fs.statSync(imagePath).size,
    }
  }
}

// File management utilities
export class FileManager {
  static getPublicUrl(filePath: string): string {
    const relativePath = path.relative("./public", filePath)
    return `/${relativePath.replace(/\\/g, "/")}`
  }

  static deleteFile(filePath: string): boolean {
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath)
        return true
      }
      return false
    } catch (error) {
      console.error("Error deleting file:", error)
      return false
    }
  }

  static async cleanupOldFiles(daysOld = 30): Promise<number> {
    const cutoffDate = new Date()
    cutoffDate.setDate(cutoffDate.getDate() - daysOld)

    let deletedCount = 0

    const walkDir = (dir: string) => {
      const files = fs.readdirSync(dir)

      for (const file of files) {
        const filePath = path.join(dir, file)
        const stat = fs.statSync(filePath)

        if (stat.isDirectory()) {
          walkDir(filePath)
        } else if (stat.mtime < cutoffDate) {
          this.deleteFile(filePath)
          deletedCount++
        }
      }
    }

    walkDir(UPLOAD_DIR)
    return deletedCount
  }
}
