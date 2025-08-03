import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

export interface CreateUserInput {
  email: string
  password: string
  name: string
  role?: string
  bio?: string
  avatar_url?: string
}

export interface UpdateUserInput {
  name?: string
  bio?: string
  avatar_url?: string
  role?: string
  is_active?: boolean
}

export class UserService {
  static async getUserById(id: number) {
    return await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        avatar_url: true,
        bio: true,
        is_active: true,
        created_at: true,
        updated_at: true
      }
    })
  }

  static async getUserByEmail(email: string) {
    return await prisma.user.findUnique({
      where: { email }
    })
  }

  static async createUser(data: CreateUserInput) {
    const hashedPassword = await bcrypt.hash(data.password, 10)
    
    return await prisma.user.create({
      data: {
        email: data.email,
        password_hash: hashedPassword,
        name: data.name,
        role: data.role || 'user',
        bio: data.bio,
        avatar_url: data.avatar_url
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        avatar_url: true,
        bio: true,
        is_active: true,
        created_at: true,
        updated_at: true
      }
    })
  }

  static async updateUser(id: number, data: UpdateUserInput) {
    return await prisma.user.update({
      where: { id },
      data: {
        name: data.name,
        bio: data.bio,
        avatar_url: data.avatar_url,
        role: data.role,
        is_active: data.is_active,
        updated_at: new Date()
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        avatar_url: true,
        bio: true,
        is_active: true,
        created_at: true,
        updated_at: true
      }
    })
  }

  static async getAllUsers(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit
    
    const [users, total] = await Promise.all([
      prisma.user.findMany({
        skip,
        take: limit,
        orderBy: {
          created_at: 'desc'
        },
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          avatar_url: true,
          bio: true,
          is_active: true,
          created_at: true,
          updated_at: true
        }
      }),
      prisma.user.count()
    ])

    return {
      users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    }
  }
}