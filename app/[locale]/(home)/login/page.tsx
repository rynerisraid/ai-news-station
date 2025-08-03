"use client"

import type React from "react"

import { useState, useActionState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { login, type LoginActionState } from "@/lib/auth/actions"

export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  
  const [state, formAction, isPending] = useActionState<LoginActionState, FormData>(
    login,
    { status: "idle" }
  )

  // 处理登录成功后的重定向
  useEffect(() => {
    if (state.status === "success") {
      // 由于这是客户端组件，我们需要通过API获取用户信息来判断角色
      const fetchUserInfoAndRedirect = async () => {
        try {
          const response = await fetch("/api/auth/me")
          if (response.ok) {
            const data = await response.json()
            if (data.user.role === "admin" || data.user.role === "editor") {
              router.push("/admin")
            } else {
              router.push("/")
            }
          } else {
            router.push("/")
          }
        } catch (error) {
          router.push("/")
        }
      }
      
      fetchUserInfoAndRedirect()
    }
  }, [state.status, router])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-black rounded-sm flex items-center justify-center">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <span className="font-bold text-xl">News Station</span>
          </div>
          <CardTitle>Sign In</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            {(state.status === "failed" || state.status === "invalid_data") && (
              <Alert variant="destructive">
                <AlertDescription>
                  {state.status === "invalid_data" 
                    ? "Please check your input and try again." 
                    : "Invalid credentials. Please try again."}
                </AlertDescription>
              </Alert>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2">
                Password
              </label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <Link href="/register" className="font-medium text-black hover:underline">
                Sign up
              </Link>
            </p>
          </div>

          <div className="mt-4 p-4 bg-gray-100 rounded-lg">
            <p className="text-xs text-gray-600 mb-2">Demo Accounts:</p>
            <div className="space-y-1 text-xs">
              <p>
                <strong>Admin:</strong> admin@ainews.com / admin123
              </p>
              <p>
                <strong>Editor:</strong> editor@ainews.com / admin123
              </p>
              <p>
                <strong>Author:</strong> author@ainews.com / admin123
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}