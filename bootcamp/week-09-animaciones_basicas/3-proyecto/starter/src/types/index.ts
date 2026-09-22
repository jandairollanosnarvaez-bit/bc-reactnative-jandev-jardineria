// Domain types for the gardening business app.
export interface Item {
  id: string;
  name: string;
  description: string;
  service: string;
  worker: string;
  schedule: string;
  status: string;
  progress?: number; // 0-1, used for ProgressBar
}

// Response shape from the API
export interface ApiResponse<T> {
  data: T[];
  total: number;
}
