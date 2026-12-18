
import type { ReactNode } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";

interface ProtectedLayoutProps {
  children: ReactNode;
}

export default function ProtectedLayout({
  children,
}: ProtectedLayoutProps) {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-gray-50">
        {/* Sidebar */}
        <Sidebar />

        {/* Main content */}
        <div className="flex min-w-0 flex-1 flex-col">
          <Header />

                  <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
                      {children}
                  </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
