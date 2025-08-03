import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export class NewsletterService {
  static async subscribe(email: string) {
    try {
      // Check if already subscribed
      const existing = await prisma.newsletterSubscription.findUnique({
        where: { email }
      })

      if (existing) {
        if (existing.is_active) {
          return existing
        } else {
          // Re-activate subscription
          return await prisma.newsletterSubscription.update({
            where: { id: existing.id },
            data: {
              is_active: true,
              unsubscribed_at: null,
              updated_at: new Date()
            }
          })
        }
      }

      // Create new subscription
      return await prisma.newsletterSubscription.create({
        data: {
          email,
          is_active: true,
          subscribed_at: new Date()
        }
      })
    } catch (error) {
      throw error
    }
  }

  static async unsubscribe(email: string) {
    try {
      const subscription = await prisma.newsletterSubscription.findUnique({
        where: { email }
      })

      if (!subscription) {
        throw new Error('Subscription not found')
      }

      return await prisma.newsletterSubscription.update({
        where: { id: subscription.id },
        data: {
          is_active: false,
          unsubscribed_at: new Date(),
          updated_at: new Date()
        }
      })
    } catch (error) {
      throw error
    }
  }
}