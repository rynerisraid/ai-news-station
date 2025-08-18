import { type NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth/nextauth"
import { any, z } from "zod"
import { DataSourceService, DataSourceInput, UpdateDataSourceInput } from "@/lib/services/datasource.service"

const createDataSourceSchema = z.object({
  name: z.string().min(1).max(100),
  type: z.string().min(1).max(50),
  description: z.string().optional(),
  host: z.string().min(1).max(255),
  port: z.number().int().positive(),
  database_name: z.string().min(1).max(100),
  username: z.string().optional(),
  password: z.string().optional(),
  ssl: z.boolean().optional(),
  api_key: z.string().optional(),
  api_secret: z.string().optional(),
  is_active: z.boolean().optional(),
})

export async function GET(request: NextRequest) {
  try {
    // Authentication check
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Only admin users can manage data sources
    if ((session.user as any).role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const includeInactive = searchParams.get("includeInactive") === "true"

    const dataSources = await DataSourceService.getAllDataSources()
    
    // Filter out inactive data sources if not requested
    const filteredDataSources = includeInactive 
      ? dataSources 
      : dataSources.filter(ds => ds.is_active)

    return NextResponse.json(filteredDataSources)
  } catch (error) {
    console.error("Failed to fetch data sources:", error)
    return NextResponse.json({ error: "Failed to fetch data sources" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    // Authentication check
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Only admin users can manage data sources
    if ((session.user as any).role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const body = await request.json()
    const validatedData = createDataSourceSchema.parse(body) as DataSourceInput

    // Check if a data source with this name already exists
    const existingDataSource = await DataSourceService.getDataSourceByName(validatedData.name)
    if (existingDataSource) {
      return NextResponse.json({ error: "A data source with this name already exists" }, { status: 409 })
    }

    const result = await DataSourceService.createDataSource(validatedData)

    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error("Failed to create data source:", error)
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid request data", details: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: "Failed to create data source" }, { status: 500 })
  }
}