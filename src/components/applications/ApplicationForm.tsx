
"use client";

import { useState } from "react";

import type {
  ApplicationStatus,
  EmploymentType,
  WorkMode,
} from "@/services/applications.service";

export interface ApplicationFormData {
  companyName: string;
  jobTitle: string;
  location: string;
  employmentType: EmploymentType;
  workMode: WorkMode;
  jobUrl: string;
  salary: string;
  appliedDate: string;
  status: ApplicationStatus;
  notes: string;
}

interface ApplicationFormProps {
  onSubmit: (data: ApplicationFormData) => void;
  onCancel: () => void;
  initialData?: ApplicationFormData;
  submitLabel?: string;
}

const initialFormData: ApplicationFormData = {
  companyName: "",
  jobTitle: "",
  location: "",
  employmentType: "Full-time",
  workMode: "Remote",
  jobUrl: "",
  salary: "",
  appliedDate: new Date().toLocaleDateString("en-CA"),
  status: "Applied",
  notes: "",
};

export default function ApplicationForm({
  onSubmit,
  onCancel,
  initialData,
  submitLabel = "Save Application",
}: ApplicationFormProps) {
  const [formData, setFormData] =
    useState<ApplicationFormData>(
      initialData ?? initialFormData
    );

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    onSubmit(formData);
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass = "mb-1.5 block text-sm font-medium text-gray-700";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Company and Job Title */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="companyName" className={labelClass}>
            Company Name *
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            value={formData.companyName}
            onChange={handleChange}
            placeholder="Enter company name"
            className={inputClass}
            required
            maxLength={100}
          />
        </div>

        <div>
          <label htmlFor="jobTitle" className={labelClass}>
            Job Title *
          </label>
          <input
            id="jobTitle"
            name="jobTitle"
            type="text"
            value={formData.jobTitle}
            onChange={handleChange}
            placeholder="Enter job title"
            className={inputClass}
            required
            maxLength={100}
          />
        </div>
      </div>

      {/* Location and Employment Type */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="location" className={labelClass}>
            Location
          </label>
          <input
            id="location"
            name="location"
            type="text"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Bangalore"
            className={inputClass}
            maxLength={100}
          />
        </div>

        <div>
          <label htmlFor="employmentType" className={labelClass}>
            Employment Type
          </label>
          <select
            id="employmentType"
            name="employmentType"
            value={formData.employmentType}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
            <option value="Freelance">Freelance</option>
          </select>
        </div>
      </div>

      {/* Work Mode and Job URL */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="workMode" className={labelClass}>
            Work Mode
          </label>
          <select
            id="workMode"
            name="workMode"
            value={formData.workMode}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="Remote">Remote</option>
            <option value="On-site">On-site</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>

        <div>
          <label htmlFor="jobUrl" className={labelClass}>
            Job URL
          </label>
          <input
            id="jobUrl"
            name="jobUrl"
            type="url"
            value={formData.jobUrl}
            onChange={handleChange}
            placeholder="https://example.com/job"
            className={inputClass}
          />
        </div>
      </div>

      {/* Salary and Applied Date */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="salary" className={labelClass}>
            Expected Salary
          </label>
          <input
            id="salary"
            name="salary"
            type="text"
            value={formData.salary}
            onChange={handleChange}
            placeholder="e.g. ₹12 LPA"
            className={inputClass}
            maxLength={50}
          />
        </div>

        <div>
          <label htmlFor="appliedDate" className={labelClass}>
            Applied Date *
          </label>
          <input
            id="appliedDate"
            name="appliedDate"
            type="date"
            value={formData.appliedDate}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>
      </div>

      {/* Status */}
      <div>
        <label htmlFor="status" className={labelClass}>
          Application Status
        </label>
        <select
          id="status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          className={inputClass}
        >
          <option value="Saved">Saved</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
          <option value="Withdrawn">Withdrawn</option>
        </select>
      </div>

      {/* Notes */}
      <div>
        <label htmlFor="notes" className={labelClass}>
          Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          placeholder="Add interview details, recruiter information, or other notes..."
          rows={4}
          maxLength={1000}
          className={inputClass}
        />
      </div>

      {/* Buttons */}
      <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-200 pt-5 sm:flex-row">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
