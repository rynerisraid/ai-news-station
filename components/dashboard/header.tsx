"use client"

import { Button } from "@/components/ui/button"

interface DashboardHeaderProps {
  username: string
  onLogout: () => void
}

export function DashboardHeader({ username, onLogout }: DashboardHeaderProps) {
  return (
    <header className="border-b bg-background/95 backdrop-blur">
      <div className="flex h-16 items-center px-6 justify-between">
        <div className="flex items-center">
          <h1 className="text-xl font-bold">Admin Dashboard</h1>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm">Welcome, {username}</span>
          <Button variant="outline" size="sm" onClick={onLogout}>
            Logout
          </Button>
        </div>
      </div>
    </header>
  )
}