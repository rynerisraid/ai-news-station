import { type NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/nextauth";
import { z } from "zod";
import { UserService, UpdateUserInput } from "@/lib/services/user.service";

const updateUserSchema = z.object({
  name: z.string().min(2).optional(),
  avatar_url: z.string().url().optional(),
  role: z.enum(["admin", "editor", "author", "user"]).optional(),
  is_active: z.boolean().optional(),
});

export async function GET(request: NextRequest) {
  try {
    // Authentication check using NextAuth
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get all users (admin only)
    if ((session.user as any).role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const page = Number(searchParams.get("page")) || 1;
    const limit = Number(searchParams.get("limit")) || 10;

    const result = await UserService.getAllUsers(page, limit);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Failed to fetch users:", error);
    return NextResponse.json(
      { error: "Failed to fetch users" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    // Authentication check using NextAuth
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = updateUserSchema.parse(body) as UpdateUserInput;

    // Users can update their own profile, admins can update any profile
    const targetUserId = Number(session.user.id); // For now, users can only update themselves

    const result = await UserService.updateUser(targetUserId, validatedData);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Failed to update user:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request data", details: error.errors },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Failed to update user" },
      { status: 500 }
    );
  }
}
