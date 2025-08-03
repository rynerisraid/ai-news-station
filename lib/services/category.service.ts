import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export interface CreateCategoryInput {
  name: string
  slug: string
  description?: string
  color?: string
  is_active?: boolean
}

export interface UpdateCategoryInput {
  name?: string
  slug?: string
  description?: string
  color?: string
  is_active?: boolean
}

export class CategoryService {
  static async getAllCategories(includeStats: boolean = false) {
    if (includeStats) {
      return await prisma.category.findMany({
        where: { is_active: true },
        include: {
          _count: {
            select: { articles: true }
          }
        },
        orderBy: {
          name: 'asc'
        }
      })
    } else {
      return await prisma.category.findMany({
        where: { is_active: true },
        orderBy: {
          name: 'asc'
        }
      })
    }
  }

  static async getCategoryById(id: number) {
    return await prisma.category.findUnique({
      where: { id }
    })
  }

  static async getCategoryBySlug(slug: string) {
    return await prisma.category.findUnique({
      where: { slug }
    })
  }

  static async createCategory(data: CreateCategoryInput) {
    return await prisma.category.create({
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
        color: data.color || '#000000',
        is_active: data.is_active !== undefined ? data.is_active : true
      }
    })
  }

  static async updateCategory(id: number, data: UpdateCategoryInput) {
    return await prisma.category.update({
      where: { id },
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
        color: data.color,
        is_active: data.is_active,
        updated_at: new Date()
      }
    })
  }

  static async deleteCategory(id: number) {
    return await prisma.category.delete({
      where: { id }
    })
  }
}