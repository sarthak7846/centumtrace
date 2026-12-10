import { cookies } from "next/headers";

export const API_BASE_URL = process.env.OBSERVE_API_URL;

export const apiFetch = async (path: string, requestInit?: RequestInit) => {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const res = await fetch(`${API_BASE_URL}${path}`, {
    cache: "no-store",
    ...requestInit,
    headers: {
      "Content-Type": "application/json",
      ...(requestInit?.headers || {}),
      Authorization: token ? `Bearer ${token}` : "",
    },
  });

  const resJson = await res.json();
  console.log("res", resJson);

  return resJson;
};
