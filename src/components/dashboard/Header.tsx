
"use client";

import { Bell, UserRound } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const { user } = useAuth();

  return (
    <header className="flex min-h-20 items-center justify-between gap-2 border-b border-gray-200 bg-white px-3 py-3 sm:px-6 lg:px-8">
      {/* Page title */}
          <div>
              <h2 className="text-base font-semibold text-gray-800 sm:text-xl">
                  Dashboard
              </h2>

              <p className="hidden text-sm text-gray-500 sm:block">
                  Welcome back! Here&apos;s your job search overview.
              </p>
          </div>

      {/* User information */}
      <div className="flex items-center gap-5">
        <button
          type="button"
          className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
          aria-label="Notifications"
        >
          <Bell size={21} />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">
            <UserRound size={21} />
          </div>

                  <div className="hidden sm:block">
                      <p className="text-sm font-semibold text-gray-800">
                          {user?.name || "User"}
                      </p>
                      <p className="text-xs text-gray-500">
                          {user?.email}
                      </p>
                  </div>
        </div>
      </div>
    </header>
  );
}
