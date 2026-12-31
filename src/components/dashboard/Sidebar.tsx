
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Bell,
  UserRound,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const navigationItems = [
  {
    name: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "My Applications",
    href: "/applications",
    icon: BriefcaseBusiness,
  },
  {
    name: "Companies",
    href: "/companies",
    icon: Building2,
  },
  {
    name: "Interviews",
    href: "/interviews",
    icon: CalendarDays,
  },
  {
    name: "Reminders",
    href: "/reminders",
    icon: Bell,
  },
  {
    name: "Profile",
    href: "/profile",
    icon: UserRound,
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      router.replace("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <aside className="flex h-screen w-16 shrink-0 flex-col border-r border-gray-200 bg-white md:w-64">
      {/* Logo */}
          <div className="flex h-20 items-center justify-center border-b border-gray-200 px-2 md:justify-start md:px-6">
              <h1 className="text-xl font-bold text-blue-600 md:text-2xl">
                  <span className="md:hidden">JT</span>
                  <span className="hidden md:inline">JobTrack</span>
              </h1>
          </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 px-4 py-6">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
                  className={`flex items-center justify-center gap-3 rounded-lg px-2 py-3 text-sm font-medium transition md:justify-start md:px-4 ${isActive
                          ? "bg-blue-50 text-blue-600"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
            >
              <Icon size={20} />
              <span className="hidden md:inline">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="border-t border-gray-200 p-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-3 rounded-lg px-2 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50 md:justify-start md:px-4"
        >
          <LogOut size={20} />
          <span className="hidden md:inline">Logout</span>
        </button>
      </div>
    </aside>
  );
}
