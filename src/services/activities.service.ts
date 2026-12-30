import axiosInstance from "@/lib/axios";
import type { ApplicationStatus } from "./applications.service";

export interface ApplicationActivity {
  _id: string;
  user: string;
  application: string;
  previousStatus?: ApplicationStatus;
  newStatus: ApplicationStatus;
  createdAt: string;
  updatedAt: string;
}

interface ActivitiesResponse {
  success: boolean;
  count: number;
  activities: ApplicationActivity[];
}

export const getApplicationActivities = async (
  applicationId: string
): Promise<ActivitiesResponse> => {
  const response = await axiosInstance.get<ActivitiesResponse>(
    `/activities/${applicationId}`
  );

  return response.data;
};