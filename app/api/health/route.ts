import { type NextRequest, NextResponse } from "next/server"
import { PrismaClient } from '@prisma/client'
import { cache } from "@/lib/cache"
import { logger } from "@/lib/logger"

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  try {
    const startTime = Date.now()

    // Check database health
    let dbHealthy = false
    let dbInfo = {}
    
    try {
      await prisma.$queryRaw`SELECT 1`
      dbHealthy = true
      dbInfo = {
        status: 'Connected'
      }
    } catch (error) {
      dbHealthy = false
      dbInfo = {
        status: 'Disconnected',
        error: error.message
      }
    }

    // Check cache health
    const cacheStats = cache.getStats()

    // System information
    const systemInfo = {
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      version: process.version,
      platform: process.platform,
      arch: process.arch,
    }

    const responseTime = Date.now() - startTime

    const healthStatus = {
      status: dbHealthy ? "healthy" : "unhealthy",
      timestamp: new Date().toISOString(),
      responseTime: `${responseTime}ms`,
      services: {
        database: {
          status: dbHealthy ? "up" : "down",
          info: dbInfo,
        },
        cache: {
          status: "up",
          stats: cacheStats,
        },
      },
      system: systemInfo,
    }

    await prisma.$disconnect()

    return NextResponse.json(healthStatus, { 
      status: dbHealthy ? 200 : 503 
    })
  } catch (error) {
    logger.error("Health check failed:", error)
    return NextResponse.json(
      { 
        status: "unhealthy",
        error: "Health check failed",
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    )
  }
}