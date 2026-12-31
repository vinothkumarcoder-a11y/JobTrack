import axiosInstance from "@/lib/axios";

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  createdAt?: string;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  user?: T;
}

export const registerUser = async (
  data: RegisterInput
): Promise<ApiResponse<AuthUser>> => {
  const response = await axiosInstance.post<ApiResponse<AuthUser>>(
    "/auth/register",
    data
  );

  return response.data;
};

export const loginUser = async (
  data: LoginInput
): Promise<ApiResponse<AuthUser>> => {
  const response = await axiosInstance.post<ApiResponse<AuthUser>>(
    "/auth/login",
    data
  );

  return response.data;
};

export const logoutUser = async (): Promise<ApiResponse<never>> => {
  const response = await axiosInstance.post<ApiResponse<never>>(
    "/auth/logout"
  );

  return response.data;
};

export const getCurrentUser = async (): Promise<ApiResponse<AuthUser>> => {
  const response = await axiosInstance.get<ApiResponse<AuthUser>>(
    "/auth/me"
  );

  return response.data;
};