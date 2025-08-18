import LoginForm from "@/components/auth/login-form";
import { auth } from "@/lib/auth/nextauth";
import { redirect } from "next/navigation";

export default async function LoginPage() {
  const session = await auth();
  if (session?.user) {
    redirect("/dashboard");
  }
  return (
    <div className="bg-background dark:bg-background">
      <LoginForm />
    </div>
  );
}
