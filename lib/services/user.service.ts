import { db } from "@/lib/db";
import { users } from "@/lib/db/schema/users";
import { eq, count, and, desc, like } from "drizzle-orm";
import bcrypt from "bcryptjs";

export interface CreateUserInput {
  email: string;
  password: string;
  name: string;
  role?: string;
  avatar_url?: string;
}

export interface UpdateUserInput {
  name?: string;
  avatar_url?: string;
  role?: string;
  is_active?: boolean;
}

type User = typeof users.$inferSelect;

export class UserService {
  static async getUserById(id: number) {
    const result = await db
      .select()
      .from(users)
      .where(eq(users.id, id))
      .limit(1);
    return result[0] as User;
  }

  static async getUserByEmail(email: string) {
    const result = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);
    return result[0] || null;
  }

  static async createUser(data: CreateUserInput) {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const result = await db
      .insert(users)
      .values({
        email: data.email,
        password_hash: hashedPassword,
        name: data.name,
        role: data.role || "user",
        avatar_url: data.avatar_url,
      })
      .returning({
        id: users.id,
        email: users.email,
        name: users.name,
        role: users.role,
        avatar_url: users.avatar_url,
        is_active: users.is_active,
        created_at: users.created_at,
        updated_at: users.updated_at,
      });

    return result[0];
  }

  static async updateUser(id: number, data: UpdateUserInput) {
    const result = await db
      .update(users)
      .set({
        name: data.name,
        avatar_url: data.avatar_url,
        role: data.role,
        is_active: data.is_active,
        updated_at: new Date(),
      })
      .where(eq(users.id, id))
      .returning({
        id: users.id,
        email: users.email,
        name: users.name,
        role: users.role,
        avatar_url: users.avatar_url,
        is_active: users.is_active,
        created_at: users.created_at,
        updated_at: users.updated_at,
      });

    return result[0];
  }

  static async getAllUsers(page: number = 1, limit: number = 10) {
    const offset = (page - 1) * limit;

    const [usersResult, countResult] = await Promise.all([
      db
        .select()
        .from(users)
        .orderBy(desc(users.created_at))
        .limit(limit)
        .offset(offset),
      db.select({ count: count() }).from(users),
    ]);

    return {
      users: usersResult,
      pagination: {
        page,
        limit,
        total: countResult[0].count,
        totalPages: Math.ceil(countResult[0].count / limit),
      },
    };
  }
}