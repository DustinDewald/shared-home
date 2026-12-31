export interface AuthServiceResult {
  accessToken: string,
  user: SafeUser,
}

export interface SafeUser {
  id: string,
  username: string,
  email: string,
}

export interface AuthHttpResponse {
  message: string;
  user: SafeUser;
}

export interface JwtPayload {
  sub: string;
  email: string;
  username: string;
}