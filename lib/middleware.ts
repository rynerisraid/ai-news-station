import { type NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"

export async function authMiddleware(request: NextRequest) {
  const session = await auth()
  
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  // Add user to request headers for use in API routes
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set("x-user-id", session.user.id as string)
  requestHeaders.set("x-user-role", session.user.role as string)
  requestHeaders.set("x-user-email", session.user.email as string)

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
}

export function requireRole(requiredRole: string) {
  return (userRole: string) => {
    const roleHierarchy = {
      admin: 4,
      editor: 3,
      author: 2,
      user: 1,
    }

    return (
      roleHierarchy[userRole as keyof typeof roleHierarchy] >= roleHierarchy[requiredRole as keyof typeof roleHierarchy]
    )
  }
}
