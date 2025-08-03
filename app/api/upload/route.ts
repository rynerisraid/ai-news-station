import { type NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { ImageProcessor, FileManager } from "@/lib/file-upload"
import { logger } from "@/lib/logger"
import { validateBody, fileUploadSchema } from "@/lib/validation"
import path from "path"
import fs from "fs"

export async function POST(request: NextRequest) {
  try {
    // Check authentication using NextAuth
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    if (!["admin", "editor", "author"].includes(session.user.role as string)) {
      return NextResponse.json({ error: "Insufficient permissions" }, { status: 403 })
    }

    // Parse form data
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    // Validate file
    const fileData = {
      filename: file.name,
      mimetype: file.type,
      size: file.size,
    }

    validateBody(fileUploadSchema)(fileData)

    // Create upload directory
    const uploadDir = path.join(
      process.cwd(),
      "public",
      "uploads",
      new Date().getFullYear().toString(),
      (new Date().getMonth() + 1).toString().padStart(2, "0"),
    )

    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true })
    }

    // Generate unique filename
    const fileExtension = path.extname(file.name)
    const uniqueFilename = `${Date.now()}-${Math.random().toString(36).substring(2)}${fileExtension}`
    const filePath = path.join(uploadDir, uniqueFilename)

    // Save file
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    fs.writeFileSync(filePath, buffer)

    // Process image
    const processedPath = await ImageProcessor.processImage(filePath, {
      width: 1200,
      height: 800,
      quality: 85,
      format: "webp",
    })

    // Create thumbnail
    const thumbnailPath = await ImageProcessor.createThumbnail(processedPath, 300)

    // Get image metadata
    const metadata = await ImageProcessor.getImageMetadata(processedPath)

    // Generate public URLs
    const imageUrl = FileManager.getPublicUrl(processedPath)
    const thumbnailUrl = FileManager.getPublicUrl(thumbnailPath)

    logger.info("File uploaded successfully", {
      userId: session.user.id,
      filename: file.name,
      size: file.size,
      processedPath,
    })

    return NextResponse.json({
      url: imageUrl,
      thumbnailUrl,
      metadata,
      filename: uniqueFilename,
    })
  } catch (error) {
    logger.error("File upload error", error)

    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    // Check authentication using NextAuth
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    if (!["admin", "editor", "author"].includes(session.user.role as string)) {
      return NextResponse.json({ error: "Insufficient permissions" }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const filename = searchParams.get("filename")

    if (!filename) {
      return NextResponse.json({ error: "Filename is required" }, { status: 400 })
    }

    // Find and delete file
    const uploadDir = path.join(process.cwd(), "public", "uploads")
    const filePath = path.join(uploadDir, filename)

    if (fs.existsSync(filePath)) {
      FileManager.deleteFile(filePath)

      // Also delete thumbnail if exists
      const thumbnailPath = filePath.replace(path.extname(filePath), `_thumb_300.webp`)
      if (fs.existsSync(thumbnailPath)) {
        FileManager.deleteFile(thumbnailPath)
      }

      logger.info("File deleted successfully", { userId: session.user.id, filename })
      return NextResponse.json({ message: "File deleted successfully" })
    } else {
      return NextResponse.json({ error: "File not found" }, { status: 404 })
    }
  } catch (error) {
    logger.error("File deletion error", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}