export interface LoginCredentials {
  username: string;
  password: string;
}

export interface HealthResponse {
  status: string;
};

export interface PublicMovie {
  name: string;
  year: number;
  summary: string;
};

export interface Movie {
  id: number;
  name: string;
  year: number;
  summary: string;
  isWatched: boolean;
};

export type CreateMovie = Omit<Movie, "id">;

export interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

export interface User {
  id: number;
  username: string;
  isOnline: boolean;
}