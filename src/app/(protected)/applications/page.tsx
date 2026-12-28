
type ApplicationStatus =
  | "Saved"
  | "Applied"
  | "Interview"
  | "Offer"
  | "Rejected"
  | "Withdrawn";

interface JobApplication {
  id: string;
  companyName: string;
  jobTitle: string;
  location: string;
  appliedDate: string;
  status: ApplicationStatus;
}

const applications: JobApplication[] = [
  {
    id: "1",
    companyName: "Google",
    jobTitle: "Senior React Developer",
    location: "Bangalore",
    appliedDate: "2026-12-20",
    status: "Interview",
  },
  {
    id: "2",
    companyName: "Microsoft",
    jobTitle: "Full Stack Developer",
    location: "Hyderabad",
    appliedDate: "2026-12-18",
    status: "Applied",
  },
  {
    id: "3",
    companyName: "Amazon",
    jobTitle: "Frontend Developer",
    location: "Remote",
    appliedDate: "2026-12-15",
    status: "Offer",
  },
  {
    id: "4",
    companyName: "Zoho",
    jobTitle: "React Developer",
    location: "Chennai",
    appliedDate: "2026-12-12",
    status: "Rejected",
  },
  {
    id: "5",
    companyName: "Infosys",
    jobTitle: "Software Engineer",
    location: "Coimbatore",
    appliedDate: "2026-12-10",
    status: "Saved",
  },
];

const statusStyles: Record<ApplicationStatus, string> = {
  Saved: "bg-gray-100 text-gray-700",
  Applied: "bg-blue-100 text-blue-700",
  Interview: "bg-purple-100 text-purple-700",
  Offer: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
  Withdrawn: "bg-orange-100 text-orange-700",
};

export default function ApplicationsPage() {
  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          My Applications
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Track and manage all your job applications in one place.
        </p>
      </div>

      {/* Applications Table */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-800">
            All Applications
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            {applications.length} applications found
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead>
              <tr className="border-b border-gray-200 text-sm text-gray-500">
                <th className="px-4 py-3 font-medium">Company</th>
                <th className="px-4 py-3 font-medium">Job Title</th>
                <th className="px-4 py-3 font-medium">Location</th>
                <th className="px-4 py-3 font-medium">Applied Date</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {applications.map((application) => (
                <tr
                  key={application.id}
                  className="border-b border-gray-100 text-sm last:border-0 hover:bg-gray-50"
                >
                  <td className="px-4 py-4 font-medium text-gray-900">
                    {application.companyName}
                  </td>

                  <td className="px-4 py-4 text-gray-700">
                    {application.jobTitle}
                  </td>

                  <td className="px-4 py-4 text-gray-600">
                    {application.location}
                  </td>

                  <td className="px-4 py-4 text-gray-600">
                    {new Date(
                      `${application.appliedDate}T00:00:00`
                    ).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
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
    </div>
  );
}
