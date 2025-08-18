"use client";

import type React from "react";

import { useFormStatus } from "react-dom";
import { useState, useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { login, type LoginActionState } from "@/lib/auth/actions";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full glass-button bg-primary hover:bg-primary/90 text-primary-foreground">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Signing in...
        </>
      ) : (
        "Sign In"
      )}
    </Button>
  );
}

export default function LoginForm() {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState<
    LoginActionState,
    FormData
  >(login, { status: "idle" });

  // Handle successful login by redirecting
  useEffect(() => {
    if (state?.status === "success") {
      toast.success("Login successful");
      router.push("/dashboard");
    } else if (state?.status === "failed" || state?.status === "invalid_data") {
      toast.error("Login failed. Please check your credentials and try again.");
    }
  }, [state, router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center pt-6">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-black rounded-sm flex items-center justify-center">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <span className="font-bold text-xl">Data Platform</span>
          </div>
          <CardTitle className="text-2xl">Welcome back</CardTitle>
          <p className="text-sm text-muted-foreground">
            Enter your credentials to access your account
          </p>
        </CardHeader>
        <CardContent className="px-6 pb-6">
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

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="name@example.com"
                required
                className="h-10"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium">
                  Password
                </label>
                <Link
                  href="#"
                  className="text-xs text-muted-foreground hover:text-foreground">
                  Forgot password?
                </Link>
              </div>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                required
                className="h-10"
              />
            </div>

            <SubmitButton />
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link
                href="/register"
                className="font-medium text-black hover:underline">
                Sign up
              </Link>
            </p>
          </div>

          <div className="mt-8 p-4 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground mb-2 font-medium">
              Demo Accounts:
            </p>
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
  );
}
