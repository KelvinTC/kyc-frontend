/**
 * Interface for the 'Auth' data
 */
 export interface AuthEntity {
  id: string | number; // Primary ID
}

export interface Authenticate {
  username: string;
  password: string;
}

export interface OTP{
  code: string | number;
  username: string;
}

export interface LoginResponse{
  message: string;
  success: boolean;
}

export interface Token {
  token: string;
  sessionId: string;
  expired: boolean;
  expiresInSec: number;
}

export interface UserProfile{
  username: string;
  email: string;
  accessToken: string;
  tokenType: string;
  mobile: string;
  branchId: string;
  roles: string[];
}

export interface Tenant{
  name: string;
  clientId: string;
  clientSecret: string;
}
