import { db } from "@/lib/db";
import { subscriptions } from "@/lib/db/schema/favor";
import { eq } from "drizzle-orm";

export class NewsletterService {
  static async subscribe(email: string) {
    try {
      // Check if already subscribed
      const existingResult = await db
        .select()
        .from(subscriptions)
        .where(eq(subscriptions.email, email))
        .limit(1);
      const existing = existingResult[0];

      if (existing) {
        if (existing.is_active) {
          return existing;
        } else {
          // Re-activate subscription
          const result = await db
            .update(subscriptions)
            .set({
              is_active: true,
              unsubscribed_at: null,
              updated_at: new Date(),
            })
            .where(eq(subscriptions.id, existing.id))
            .returning();

          return result[0];
        }
      }

      // Create new subscription
      const result = await db
        .insert(subscriptions)
        .values({
          email,
          is_active: true,
          subscribed_at: new Date(),
        })
        .returning();

      return result[0];
    } catch (error) {
      throw error;
    }
  }

  static async unsubscribe(email: string) {
    try {
      const existingResult = await db
        .select()
        .from(subscriptions)
        .where(eq(subscriptions.email, email))
        .limit(1);
      const subscription = existingResult[0];

      if (!subscription) {
        throw new Error("Subscription not found");
      }

      const result = await db
        .update(subscriptions)
        .set({
          is_active: false,
          unsubscribed_at: new Date(),
          updated_at: new Date(),
        })
        .where(eq(subscriptions.id, subscription.id))
        .returning();

      return result[0];
    } catch (error) {
      throw error;
    }
  }
}
