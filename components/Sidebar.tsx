"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, FileText, Bell, User, LogOut } from "lucide-react";

interface SidebarProps {
  userRole?: "admin" | "employee";
  onLogout?: () => void;
}

export default function Sidebar({ userRole = "employee", onLogout }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => pathname.includes(href);

  const adminMenuItems = [
    { href: "/dashboard/admin", label: "Tableau de bord", icon: LayoutDashboard },
    { href: "/admin/employees", label: "Employés", icon: Users },
    { href: "/admin/leaves", label: "Congés", icon: FileText },
  ];

  const employeeMenuItems = [
    { href: "/dashboard/employee", label: "Tableau de bord", icon: LayoutDashboard },
    { href: "/leaves/new", label: "Nouvelle demande", icon: FileText },
    { href: "/leaves/history", label: "Historique", icon: FileText },
  ];

  const commonMenuItems = [
    { href: "/notifications", label: "Notifications", icon: Bell },
    { href: "/profile", label: "Profil", icon: User },
  ];

  const menuItems =
    userRole === "admin"
      ? [...adminMenuItems, ...commonMenuItems]
      : [...employeeMenuItems, ...commonMenuItems];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white p-4 min-h-screen fixed left-0 top-16">
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive(item.href)
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-gray-700"
              }`}
            >
              <Icon size={20} />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {onLogout && (
        <button
          onClick={onLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors w-full"
        >
          <LogOut size={20} />
          <span className="text-sm font-medium">Déconnexion</span>
        </button>
      )}
    </aside>
  );
}
