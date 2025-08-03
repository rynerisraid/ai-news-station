import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export interface CreateArticleInput {
  title: string
  slug: string
  excerpt?: string
  content: string
  featured_image_url?: string
  category_id?: number
  author_id?: number
  status?: string
  is_featured?: boolean
  read_time?: number
  tags?: string[]
}

export interface UpdateArticleInput {
  title?: string
  slug?: string
  excerpt?: string
  content?: string
  featured_image_url?: string
  category_id?: number
  status?: string
  is_featured?: boolean
  read_time?: number
  tags?: string[]
}

export class ArticleService {
  static async getArticleById(id: number) {
    return await prisma.article.findUnique({
      where: { id },
      include: {
        category: true,
        author: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar_url: true
          }
        }
      }
    })
  }

  static async getArticleBySlug(slug: string) {
    return await prisma.article.findUnique({
      where: { slug },
      include: {
        category: true,
        author: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar_url: true
          }
        }
      }
    })
  }

  static async createArticle(data: CreateArticleInput) {
    return await prisma.article.create({
      data: {
        title: data.title,
        slug: data.slug,
        excerpt: data.excerpt,
        content: data.content,
        featured_image_url: data.featured_image_url,
        category: data.category_id ? { connect: { id: data.category_id } } : undefined,
        author: data.author_id ? { connect: { id: data.author_id } } : undefined,
        status: data.status || 'draft',
        is_featured: data.is_featured || false,
        read_time: data.read_time || 5,
        published_at: data.status === 'published' ? new Date() : undefined
      },
      include: {
        category: true,
        author: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar_url: true
          }
        }
      }
    })
  }

  static async updateArticle(id: number, data: UpdateArticleInput) {
    // Check if status is being changed to published
    let published_at: Date | undefined | null = undefined
    if (data.status) {
      const currentArticle = await prisma.article.findUnique({
        where: { id }
      })
      
      if (currentArticle && currentArticle.status !== 'published' && data.status === 'published') {
        published_at = new Date()
      }
    }
    
    return await prisma.article.update({
      where: { id },
      data: {
        title: data.title,
        slug: data.slug,
        excerpt: data.excerpt,
        content: data.content,
        featured_image_url: data.featured_image_url,
        category: data.category_id ? { connect: { id: data.category_id } } : undefined,
        status: data.status,
        is_featured: data.is_featured,
        read_time: data.read_time,
        published_at,
        updated_at: new Date()
      },
      include: {
        category: true,
        author: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar_url: true
          }
        }
      }
    })
  }

  static async deleteArticle(id: number) {
    return await prisma.article.delete({
      where: { id }
    })
  }

  static async getArticles(filters: {
    page?: number,
    limit?: number,
    category_id?: number,
    status?: string,
    is_featured?: boolean
  }) {
    const page = filters.page || 1
    const limit = filters.limit || 10
    const skip = (page - 1) * limit
    
    const where: any = {}
    
    if (filters.category_id) {
      where.category_id = filters.category_id
    }
    
    if (filters.status) {
      where.status = filters.status
    }
    
    if (filters.is_featured !== undefined) {
      where.is_featured = filters.is_featured
    }
    
    const [articles, total] = await Promise.all([
      prisma.article.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          created_at: 'desc'
        },
        include: {
          category: true,
          author: {
            select: {
              id: true,
              name: true,
              email: true,
              avatar_url: true
            }
          }
        }
      }),
      prisma.article.count({ where })
    ])

    return {
      articles,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    }
  }
}