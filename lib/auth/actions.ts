"use server";

import { z } from "zod";
import { signIn } from "@/lib/auth/nextauth";
import { UserService } from "@/lib/services/user.service";

const authFormSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().optional(),
});

export interface LoginActionState {
  status: "idle" | "in_progress" | "success" | "failed" | "invalid_data";
}

export const login = async (
  _: LoginActionState,
  formData: FormData
): Promise<LoginActionState> => {
  try {
    const validatedData = authFormSchema.parse({
      email: formData.get("email"),
      password: formData.get("password"),
    });

    await signIn("credentials", {
      email: validatedData.email,
      password: validatedData.password,
      redirect: false,
    });

    return { status: "success" };
  } catch (error) {
    console.error("Login error:", error);

    if (error instanceof z.ZodError) {
      return { status: "invalid_data" };
    }

    return { status: "failed" };
  }
};

export interface RegisterActionState {
  status:
    | "idle"
    | "in_progress"
    | "success"
    | "failed"
    | "user_exists"
    | "invalid_data";
}

export const register = async (
  _: any,
  formData: FormData
): Promise<RegisterActionState> => {
  try {
    const validatedData = authFormSchema.parse({
      email: formData.get("email"),
      password: formData.get("password"),
      name: formData.get("name"),
    });

    // 检查用户是否已存在
    const existingUser = await UserService.getUserByEmail(validatedData.email);

    if (existingUser) {
      return { status: "user_exists" };
    }

    // 创建新用户
    const newUser = await UserService.createUser({
      email: validatedData.email,
      password: validatedData.password,
      name: validatedData.name || validatedData.email.split("@")[0],
    });

    if (!newUser) {
      return { status: "failed" } as RegisterActionState;
    }

    // 自动登录新用户
    await signIn("credentials", {
      email: validatedData.email,
      password: validatedData.password,
      redirect: false,
    });

    return { status: "success" } as RegisterActionState;
  } catch (error) {
    console.error("Registration error:", error);

    if (error instanceof z.ZodError) {
      return { status: "invalid_data" } as RegisterActionState;
    }

    return { status: "failed" } as RegisterActionState;
  }
};
