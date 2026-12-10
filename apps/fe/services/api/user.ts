"use server";

import { apiFetch } from "@/lib/api";

export async function getCurrentUser() {
  const res = await apiFetch("/user/me");

  if (res.error) {
    throw new Error(res.message);
  }

  return res;
}

type ActionResult = {
  success: boolean;
  message: string;
};

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

export async function updateProfile(name: string) {
  return apiFetch("/user", {
    method: "PATCH",
    body: JSON.stringify({ name }),
  });
}

export async function requestEmailChange(newEmail: string) {
  console.log("new", newEmail);
  return apiFetch("/user/me/email-change/request", {
    method: "POST",
    body: JSON.stringify({ newEmail }),
  });
}

export async function verifyEmailChange(otp: string): Promise<ActionResult> {
  return apiFetch("/user/me/email-change/verify", {
    method: "POST",
    body: JSON.stringify({ otp }),
  });
}

export async function changePassword(
  currentPassword: string,
  newPassword: string,
): Promise<ActionResult> {
  return apiFetch("/user/me/password", {
    method: "PATCH",
    body: JSON.stringify({
      currentPassword,
      newPassword,
    }),
  });
}
