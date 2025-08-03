import "../../globals.css";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export const metadata = {
  title: 'Admin Dashboard',
  description: 'Admin dashboard for AI News Station',
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth();

  // 检查用户认证状态
  if (!session?.user) {
    redirect('/login');
  }

  // 检查用户角色
  if (session.user.role !== 'admin' && session.user.role !== 'editor') {
    redirect('/');
  }

  return (
    <html lang="en">
      <body>
        <div className="flex h-screen">
          {children}
        </div>
      </body>
    </html>
  )
}