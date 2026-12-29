
import axiosInstance from "@/lib/axios";

// Application status
export type ApplicationStatus =
  | "Saved"
  | "Applied"
  | "Interview"
  | "Offer"
  | "Rejected"
  | "Withdrawn";

// Employment type
export type EmploymentType =
  | "Full-time"
  | "Part-time"
  | "Contract"
  | "Internship"
  | "Freelance";

// Work mode
export type WorkMode = "Remote" | "On-site" | "Hybrid";

// Application form data
export interface ApplicationInput {
  companyName: string;
  jobTitle: string;
  location?: string;
  employmentType?: EmploymentType;
  workMode?: WorkMode;
  jobUrl?: string;
  salary?: string;
  appliedDate: string;
  status: ApplicationStatus;
  notes?: string;
}

// MongoDB application response
export interface JobApplication extends ApplicationInput {
  _id: string;
  user: string;
  createdAt: string;
  updatedAt: string;
}

// API response types
interface ApiResponse {
  success: boolean;
  message: string;
}

interface SingleApplicationResponse extends ApiResponse {
  application: JobApplication;
}

interface ApplicationsResponse {
  success: boolean;
  count: number;
  applications: JobApplication[];
}

// CREATE APPLICATION
export const createApplication = async (
  data: ApplicationInput
): Promise<SingleApplicationResponse> => {
  const response =
    await axiosInstance.post<SingleApplicationResponse>(
      "/applications",
      data
    );

  return response.data;
};

// GET ALL APPLICATIONS
export const getApplications = async (): Promise<ApplicationsResponse> => {
  const response =
    await axiosInstance.get<ApplicationsResponse>(
      "/applications"
    );

  return response.data;
};

// GET SINGLE APPLICATION
export const getApplicationById = async (
  id: string
): Promise<SingleApplicationResponse> => {
  const response =
    await axiosInstance.get<SingleApplicationResponse>(
      `/applications/${id}`
    );

  return response.data;
};

// UPDATE APPLICATION
export const updateApplication = async (
  id: string,
  data: Partial<ApplicationInput>
): Promise<SingleApplicationResponse> => {
  const response =
    await axiosInstance.put<SingleApplicationResponse>(
      `/applications/${id}`,
      data
    );

  return response.data;
};

// DELETE APPLICATION
export const deleteApplication = async (
  id: string
): Promise<ApiResponse> => {
  const response =
    await axiosInstance.delete<ApiResponse>(
      `/applications/${id}`
    );

  return response.data;
};
