export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  token: string;
}

export interface ApiResponse<T> {
  message: string;
  data: T;
}

export interface UserInfo {
  id: string;
  name: string;
  email: string;
  role: string;
}
