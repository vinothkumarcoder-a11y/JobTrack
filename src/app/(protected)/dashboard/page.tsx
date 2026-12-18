
import {
  BriefcaseBusiness,
  CalendarDays,
  Trophy,
  XCircle,
} from "lucide-react";

import StatCard from "@/components/dashboard/StatCard";
import ApplicationChart from "@/components/dashboard/ApplicationChart";
import RecentApplications from "@/components/dashboard/RecentApplications";

const dashboardStats = [
  {
    title: "Total Applications",
    value: 24,
    icon: BriefcaseBusiness,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    title: "Interviews",
    value: 6,
    icon: CalendarDays,
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
  },
  {
    title: "Offers",
    value: 2,
    icon: Trophy,
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
  },
  {
    title: "Rejections",
    value: 4,
    icon: XCircle,
    iconBg: "bg-red-100",
    iconColor: "text-red-600",
  },
];

export default function DashboardPage() {
  return (
    <div>
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Overview
        </h1>

        <p className="mt-2 text-gray-600">
          Track your job applications and manage your job search
          activities in one place.
        </p>
      </div>

      {/* Statistics */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            iconBg={stat.iconBg}
            iconColor={stat.iconColor}
          />
        ))}
      </div>

      {/* Application Chart */}
      <div className="mt-8">
        <ApplicationChart />
      </div>

      {/* Recent Applications */}
      <div className="mt-8">
        <RecentApplications />
      </div>

    </div>
  );
}
