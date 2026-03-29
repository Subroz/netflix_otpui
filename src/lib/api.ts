const API_BASE_URL = "https://your-fastapi-backend.onrender.com";

export interface ApiResponse {
  success: boolean;
  code?: string;
  link?: string;
  message: string;
}

export type CodeType = "household" | "signin";
export type LinkType = "household" | "reset";

export async function fetchLatestCode(type: CodeType): Promise<ApiResponse> {
  const res = await fetch(`${API_BASE_URL}/api/latest-code?type=${type}`);
  if (!res.ok) throw new Error("Failed to fetch code");
  return res.json();
}

export async function fetchLatestLink(type: LinkType): Promise<ApiResponse> {
  const res = await fetch(`${API_BASE_URL}/api/latest-link?type=${type}`);
  if (!res.ok) throw new Error("Failed to fetch link");
  return res.json();
}
