import { type NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { z } from "zod"
import { DataSourceService, UpdateDataSourceInput } from "@/lib/services/datasource.service"

const updateDataSourceSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  type: z.string().min(1).max(50).optional(),
  description: z.string().optional(),
  host: z.string().min(1).max(255).optional(),
  port: z.number().int().positive().optional(),
  database_name: z.string().min(1).max(100).optional(),
  username: z.string().optional(),
  password: z.string().optional(),
  ssl: z.boolean().optional(),
  api_key: z.string().optional(),
  api_secret: z.string().optional(),
  is_active: z.boolean().optional(),
})

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    if (isNaN(id)) {
      return NextResponse.json({ error: "Invalid data source ID" }, { status: 400 })
    }

    // Authentication check
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Only admin users can manage data sources
    if (session.user.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const dataSource = await DataSourceService.getDataSourceById(id)

    if (!dataSource) {
      return NextResponse.json({ error: "Data source not found" }, { status: 404 })
    }

    return NextResponse.json(dataSource)
  } catch (error) {
    console.error("Failed to fetch data source:", error)
    return NextResponse.json({ error: "Failed to fetch data source" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    if (isNaN(id)) {
      return NextResponse.json({ error: "Invalid data source ID" }, { status: 400 })
    }

    // Authentication check
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Only admin users can manage data sources
    if (session.user.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const body = await request.json()
    const validatedData = updateDataSourceSchema.parse(body) as UpdateDataSourceInput

    // Check if data source exists
    const existingDataSource = await DataSourceService.getDataSourceById(id)
    if (!existingDataSource) {
      return NextResponse.json({ error: "Data source not found" }, { status: 404 })
    }

    // If name is being updated, check if another data source already has that name
    if (validatedData.name && validatedData.name !== existingDataSource.name) {
      const dataSourceWithSameName = await DataSourceService.getDataSourceByName(validatedData.name)
      if (dataSourceWithSameName) {
        return NextResponse.json({ error: "A data source with this name already exists" }, { status: 409 })
      }
    }

    const result = await DataSourceService.updateDataSource(id, validatedData)

    return NextResponse.json(result)
  } catch (error) {
    console.error("Failed to update data source:", error)
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid request data", details: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: "Failed to update data source" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    if (isNaN(id)) {
      return NextResponse.json({ error: "Invalid data source ID" }, { status: 400 })
    }

    // Authentication check
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Only admin users can manage data sources
    if (session.user.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    // Check if data source exists
    const existingDataSource = await DataSourceService.getDataSourceById(id)
    if (!existingDataSource) {
      return NextResponse.json({ error: "Data source not found" }, { status: 404 })
    }

    const result = await DataSourceService.deleteDataSource(id)

    return NextResponse.json({ message: "Data source deleted successfully" })
  } catch (error) {
    console.error("Failed to delete data source:", error)
    return NextResponse.json({ error: "Failed to delete data source" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    if (isNaN(id)) {
      return NextResponse.json({ error: "Invalid data source ID" }, { status: 400 })
    }

    // Authentication check
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Only admin users can manage data sources
    if (session.user.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const action = searchParams.get("action")

    if (action === "test-connection") {
      // Test data source connection
      const result = await DataSourceService.testConnection(id)
      return NextResponse.json(result)
    } else {
      return NextResponse.json({ error: "Invalid action" }, { status: 400 })
    }
  } catch (error) {
    console.error("Failed to perform action on data source:", error)
    return NextResponse.json({ error: "Failed to perform action on data source" }, { status: 500 })
  }
}