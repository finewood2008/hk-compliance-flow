"use client"

import { usePathname } from "next/navigation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ChevronRight, Bell } from "lucide-react"

const routeLabels: Record<string, string> = {
  "/dashboard": "仪表盘",
  "/clients": "客户管理",
  "/periods": "合规周期",
  "/bank": "银行流水",
  "/reports": "报表中心",
  "/settings": "系统设置",
}

function getBreadcrumbs(pathname: string): { label: string; href: string }[] {
  const crumbs: { label: string; href: string }[] = [
    { label: "首页", href: "/dashboard" },
  ]

  if (!pathname || pathname === "/") return crumbs

  // Find matching top-level route
  const topRoute = Object.keys(routeLabels).find(
    (key) => pathname === key || pathname.startsWith(key + "/")
  )

  if (topRoute && topRoute !== "/dashboard") {
    crumbs.push({ label: routeLabels[topRoute], href: topRoute })
  }

  // If there are deeper segments, add them
  if (topRoute && pathname !== topRoute) {
    const remaining = pathname.slice(topRoute.length + 1)
    if (remaining) {
      crumbs.push({ label: remaining, href: pathname })
    }
  }

  return crumbs
}

export function Header() {
  const pathname = usePathname()
  const breadcrumbs = getBreadcrumbs(pathname)

  return (
    <header className="flex items-center justify-between h-16 px-6 bg-white border-b border-slate-200 shrink-0">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm">
        {breadcrumbs.map((crumb, index) => (
          <span key={crumb.href} className="flex items-center gap-1.5">
            {index > 0 && (
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            )}
            {index === breadcrumbs.length - 1 ? (
              <span className="font-medium text-slate-900">{crumb.label}</span>
            ) : (
              <span className="text-slate-500 hover:text-slate-700 cursor-pointer">
                {crumb.label}
              </span>
            )}
          </span>
        ))}
      </nav>

      {/* Right Side - Notifications & User */}
      <div className="flex items-center gap-4">
        <button
          className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors"
          aria-label="通知"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="text-right">
            <p className="text-sm font-medium text-slate-900">管理员</p>
            <p className="text-xs text-slate-500">admin@example.com</p>
          </div>
          <Avatar size="default">
            <AvatarImage src="" alt="用户头像" />
            <AvatarFallback>管</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  )
}
