import { PrismaClient } from '@prisma/client'
import fs from 'fs'
import path from 'path'

const prisma = new PrismaClient()

async function cleanup() {
  try {
    console.log("Starting cleanup process...")
    
    // Clean up old database logs and unused data
    console.log("Cleaning up old data...")
    
    // Remove old articles (older than 2 years) - just as an example
    const twoYearsAgo = new Date()
    twoYearsAgo.setFullYear(twoYearsAgo.getFullYear() - 2)
    
    const deletedArticles = await prisma.article.deleteMany({
      where: {
        created_at: {
          lt: twoYearsAgo
        }
      }
    })
    
    console.log(`Deleted ${deletedArticles.count} old articles`)
    
    // Clean up unverified users (older than 30 days)
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
    
    const deletedUsers = await prisma.user.deleteMany({
      where: {
        is_active: false,
        created_at: {
          lt: thirtyDaysAgo
        }
      }
    })
    
    console.log(`Deleted ${deletedUsers.count} unverified users`)
    
    // Clean up old cache files
    const cacheDir = path.join(__dirname, '../cache')
    if (fs.existsSync(cacheDir)) {
      const files = fs.readdirSync(cacheDir)
      let deletedFiles = 0
      
      for (const file of files) {
        const filePath = path.join(cacheDir, file)
        const stats = fs.statSync(filePath)
        
        if (stats.mtime < thirtyDaysAgo) {
          fs.unlinkSync(filePath)
          deletedFiles++
        }
      }
      
      console.log(`Deleted ${deletedFiles} old cache files`)
    }
    
    console.log("Cleanup completed successfully")
  } catch (error) {
    console.error("Cleanup failed:", error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

cleanup()