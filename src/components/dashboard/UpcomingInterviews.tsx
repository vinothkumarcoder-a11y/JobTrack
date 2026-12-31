
import { CalendarDays, Clock, Video, MapPin } from "lucide-react";

const upcomingInterviews = [
  {
    id: 1,
    company: "Google",
    position: "Senior React Developer",
    date: "December 30, 2026",
    time: "10:30 AM",
    type: "Online",
  },
  {
    id: 2,
    company: "Microsoft",
    position: "Full Stack Developer",
    date: "January 02, 2027",
    time: "02:00 PM",
    type: "In-person",
  },
  {
    id: 3,
    company: "Zoho",
    position: "MERN Stack Developer",
    date: "January 05, 2027",
    time: "11:00 AM",
    type: "Online",
  },
];

export default function UpcomingInterviews() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      {/* Heading */}
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-gray-800">
          Upcoming Interviews
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Keep track of your scheduled interviews
        </p>
      </div>

      {/* Interview List */}
      <div className="space-y-4">
        {upcomingInterviews.map((interview) => (
          <div
            key={interview.id}
            className="rounded-lg border border-gray-100 p-4 transition hover:border-blue-200 hover:bg-blue-50/30"
          >
            {/* Company and Interview Type */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-semibold text-gray-800">
                {interview.company}
              </h3>

              <span
                className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${
                  interview.type === "Online"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-orange-100 text-orange-700"
                }`}
              >
                {interview.type === "Online" ? (
                  <Video size={14} />
                ) : (
                  <MapPin size={14} />
                )}

                {interview.type}
              </span>
            </div>

            {/* Position */}
            <p className="mt-2 text-sm text-gray-600">
              {interview.position}
            </p>

            {/* Date and Time */}
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <CalendarDays size={16} className="text-blue-600" />
                {interview.date}
              </div>

              <div className="flex items-center gap-2">
                <Clock size={16} className="text-blue-600" />
                {interview.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
