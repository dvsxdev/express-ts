// API Response Types
export interface BaseApiResponse {
  success: boolean;
  message: string;
  code: string;
}

export interface ApiSuccessResponse<T = unknown> extends BaseApiResponse {
  success: true;
  data?: T;
}

export interface ApiErrorResponse extends BaseApiResponse {
  success: false;
  errors?: Record<string, string[]>;
  path?: string;
  method?: string;
}

export type ApiResponse<T = unknown> = ApiSuccessResponse<T> | ApiErrorResponse;

// Utility type for Express Response with typed JSON
export interface TypedResponse<T = unknown> extends Express.Response {
  status(code: number): this;
  json(body: ApiResponse<T>): this;
}

declare module 'express' {
  interface Response {
    status(code: number): this;
    json<T = unknown>(body: ApiResponse<T>): this;
  }
}
