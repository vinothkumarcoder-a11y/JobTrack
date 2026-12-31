
"use client";

import { useCallback, useEffect, useState } from "react";

import ApplicationForm, {
  ApplicationFormData,
} from "@/components/applications/ApplicationForm";

import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
  type ApplicationStatus,
  type JobApplication,
} from "@/services/applications.service";

const statusStyles: Record<ApplicationStatus, string> = {
  Saved: "bg-gray-100 text-gray-700",
  Applied: "bg-blue-100 text-blue-700",
  Interview: "bg-purple-100 text-purple-700",
  Offer: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
  Withdrawn: "bg-orange-100 text-orange-700",
};

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<JobApplication[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // FETCH APPLICATIONS
  const fetchApplications = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getApplications();

      setApplications(response.applications);
    } catch (error: unknown) {
      console.error("Fetch applications error:", error);

      setError("Failed to load applications. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  // FETCH WHEN PAGE LOADS
  useEffect(() => {
    void Promise.resolve().then(fetchApplications);
  }, [fetchApplications]);

  const editingApplication = applications.find(
    (application) => application._id === editingId
  );

  const handleAdd = () => {
    setEditingId(null);
    setShowForm(true);
  };

  const handleEdit = (application: JobApplication) => {
    setEditingId(application._id);
    setShowForm(true);
  };


  // TEMPORARY: REAL DELETE API WILL BE ADDED IN NEXT STEP
  const handleSubmit = async (data: ApplicationFormData) => {
  try {
    setError("");

    if (editingId) {
      // Update existing application
      await updateApplication(editingId, data);
    } else {
      // Create new application
      await createApplication(data);
    }

    setShowForm(false);
    setEditingId(null);

    // Refresh records from MongoDB
    await fetchApplications();
  } catch (error: unknown) {
    console.error("Save application error:", error);

    setError(
      editingId
        ? "Failed to update application. Please try again."
        : "Failed to create application. Please try again."
    );
  }
};

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
  };

  const handleDelete = async (id: string) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this application?"
  );

  if (!confirmed) return;

  try {
    setError("");

    await deleteApplication(id);

    // Refresh applications from MongoDB
    await fetchApplications();
  } catch (error: unknown) {
    console.error("Delete application error:", error);

    setError("Failed to delete application. Please try again.");
  }
};

  return (
    <div className="space-y-6">
      {/* PAGE HEADING */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          My Applications
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Track and manage all your job applications in one place.
        </p>
      </div>

      {/* APPLICATION FORM */}
      {showForm && (
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
          <h2 className="mb-5 text-lg font-semibold text-gray-800">
            {editingId ? "Edit Application" : "Add New Application"}
          </h2>

          <ApplicationForm
            key={editingId ?? "new"}
            initialData={
              editingApplication
                ? {
                    companyName: editingApplication.companyName,
                    jobTitle: editingApplication.jobTitle,
                    location: editingApplication.location ?? "",
                    employmentType:
                      editingApplication.employmentType ?? "Full-time",
                    workMode: editingApplication.workMode ?? "Remote",
                    jobUrl: editingApplication.jobUrl ?? "",
                    salary: editingApplication.salary ?? "",
                    appliedDate: editingApplication.appliedDate.slice(0, 10),
                    status: editingApplication.status,
                    notes: editingApplication.notes ?? "",
                  }
                : undefined
            }
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            submitLabel={editingId ? "Update Application" : "Save Application"}
          />
        </div>
      )}

      {/* APPLICATIONS TABLE */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              All Applications
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {loading
                ? "Loading applications..."
                : `${applications.length} applications found`}
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            + Add Application
          </button>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="py-12 text-center text-sm text-gray-500">
            Loading applications...
          </div>
        ) : error ? (
          /* ERROR */
          <div className="py-10 text-center">
            <p className="text-sm text-red-600">{error}</p>

            <button
              type="button"
              onClick={fetchApplications}
              className="mt-3 text-sm font-medium text-blue-600 hover:text-blue-800"
            >
              Try Again
            </button>
          </div>
        ) : applications.length === 0 ? (
          /* EMPTY STATE */
          <div className="rounded-lg border border-dashed border-gray-300 px-4 py-12 text-center">
            <p className="text-sm text-gray-600">
              No applications found.
            </p>

            <p className="mt-1 text-sm text-gray-400">
              Start tracking your job search by adding your first application.
            </p>
          </div>
        ) : (
          /* DATA TABLE */
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead>
                <tr className="border-b border-gray-200 text-sm text-gray-500">
                  <th className="px-4 py-3 font-medium">Company</th>
                  <th className="px-4 py-3 font-medium">Job Title</th>
                  <th className="px-4 py-3 font-medium">Location</th>
                  <th className="px-4 py-3 font-medium">Applied Date</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Actions</th>
                </tr>
              </thead>

              <tbody>
                {applications.map((application) => (
                  <tr
                    key={application._id}
                    className="border-b border-gray-100 text-sm last:border-0 hover:bg-gray-50"
                  >
                    <td className="px-4 py-4 font-medium text-gray-900">
                      {application.companyName}
                    </td>

                    <td className="px-4 py-4 text-gray-700">
                      {application.jobTitle}
                    </td>

                    <td className="px-4 py-4 text-gray-600">
                      {application.location || "-"}
                    </td>

                    <td className="px-4 py-4 text-gray-600">
                      {new Date(
                        application.appliedDate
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

                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleEdit(application)}
                          className="font-medium text-blue-600 hover:text-blue-800"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(application._id)}
                          className="font-medium text-red-600 hover:text-red-800"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
