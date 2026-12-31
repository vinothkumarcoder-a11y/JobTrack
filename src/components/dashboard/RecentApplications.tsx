
const applications = [
  {
    id: 1,
    company: "Google",
    position: "Senior React Developer",
    appliedDate: "Dec 15, 2026",
    status: "Interview",
  },
  {
    id: 2,
    company: "Microsoft",
    position: "Full Stack Developer",
    appliedDate: "Dec 12, 2026",
    status: "Applied",
  },
  {
    id: 3,
    company: "Amazon",
    position: "Frontend Developer",
    appliedDate: "Dec 10, 2026",
    status: "Rejected",
  },
  {
    id: 4,
    company: "Zoho",
    position: "MERN Stack Developer",
    appliedDate: "Dec 08, 2026",
    status: "Offer",
  },
];

const statusStyles: Record<string, string> = {
  Applied: "bg-blue-100 text-blue-700",
  Interview: "bg-purple-100 text-purple-700",
  Rejected: "bg-red-100 text-red-700",
  Offer: "bg-green-100 text-green-700",
};

export default function RecentApplications() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            Recent Applications
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Your latest job applications
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left">
          <thead>
            <tr className="border-b border-gray-200 text-sm text-gray-500">
              <th className="px-4 py-3 font-medium">Company</th>
              <th className="px-4 py-3 font-medium">Job Title</th>
              <th className="px-4 py-3 font-medium">Applied Date</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((application) => (
              <tr
                key={application.id}
                className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
              >
                <td className="px-4 py-4 text-sm font-medium text-gray-800">
                  {application.company}
                </td>

                <td className="px-4 py-4 text-sm text-gray-600">
                  {application.position}
                </td>

                <td className="px-4 py-4 text-sm text-gray-600">
                  {application.appliedDate}
                </td>

                <td className="px-4 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      statusStyles[application.status]
                    }`}
                  >
                    {application.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
