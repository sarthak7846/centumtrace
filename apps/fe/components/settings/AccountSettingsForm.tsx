"use client";

import {
  changePassword,
  requestEmailChange,
  updateProfile,
  verifyEmailChange,
} from "@/services/api/user";
import { useEffect, useState, useTransition } from "react";

type Props = {
  initialName: string;
  initialEmail: string;
};

export default function AccountSettingsForm({
  initialName,
  initialEmail,
}: Props) {
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);

  const [newEmail, setNewEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [resendAvailableIn, setResendAvailableIn] = useState(0);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [profileMessage, setProfileMessage] = useState("");
  const [emailMessage, setEmailMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");

  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (resendAvailableIn <= 0) return;

    const timer = setInterval(() => {
      setResendAvailableIn((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [resendAvailableIn]);

  function handleProfileUpdate() {
    setProfileMessage("");

    const trimmedName = name.trim();

    if (!trimmedName) {
      setProfileMessage("Name cannot be empty.");
      return;
    }

    startTransition(async () => {
      try {
        const result = await updateProfile(trimmedName);

        if (result.error) {
          setProfileMessage(`Error: ${result.message}`);
        } else setProfileMessage(result.message);

        if (result.success) {
          setName(trimmedName);
        }
      } catch (error) {
        console.log("error", error);
      }
    });
  }

  function handleRequestOTP() {
    setEmailMessage("");

    const normalizedEmail = newEmail.trim().toLowerCase();

    if (!normalizedEmail) {
      setEmailMessage("Please enter your new email address.");
      return;
    }

    if (normalizedEmail === email.toLowerCase()) {
      setEmailMessage("Your new email must be different.");
      return;
    }

    startTransition(async () => {
      const result = await requestEmailChange(normalizedEmail);

      setEmailMessage(result.message);

      if (result.success) {
        setNewEmail(normalizedEmail);
        setOtpSent(true);
        setOtp("");
        setResendAvailableIn(60);
      }
    });
  }

  function handleVerifyOTP() {
    setEmailMessage("");

    if (!/^\d{6}$/.test(otp)) {
      setEmailMessage("Enter a valid 6-digit OTP.");
      return;
    }

    startTransition(async () => {
      const result = await verifyEmailChange(otp);

      setEmailMessage(result.message);

      if (result.success) {
        setEmail(newEmail);
        setNewEmail("");
        setOtp("");
        setOtpSent(false);
        setResendAvailableIn(0);
      }
    });
  }

  function handlePasswordChange() {
    setPasswordMessage("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordMessage("Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordMessage(
        "Your new password must contain at least 8 characters.",
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordMessage("New passwords do not match.");
      return;
    }

    if (currentPassword === newPassword) {
      setPasswordMessage(
        "Your new password must be different from your current password.",
      );
      return;
    }

    startTransition(async () => {
      const result = await changePassword(currentPassword, newPassword);

      setPasswordMessage(result.message);

      if (result.success) {
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      }
    });
  }

  return (
    <div className="space-y-6">
      {/* Profile Information */}
      <section className="rounded-xl border p-6">
        <div>
          <h2 className="text-lg font-semibold">Profile Information</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Update your personal account details.
          </p>
        </div>

        <div className="mt-6 max-w-xl space-y-5">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">
              Full name
            </label>

            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={100}
              className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Email address</label>

            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm">{email}</p>

              <span className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
                Current email
              </span>
            </div>
          </div>

          {profileMessage && (
            <p className="text-sm text-muted-foreground">{profileMessage}</p>
          )}

          <button
            type="button"
            onClick={handleProfileUpdate}
            disabled={isPending || name.trim() === initialName}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? "Saving..." : "Save changes"}
          </button>
        </div>
      </section>

      {/* Change Email */}
      <section className="rounded-xl border p-6">
        <div>
          <h2 className="text-lg font-semibold">Change Email Address</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            A verification code will be sent to your new email address.
          </p>
        </div>

        <div className="mt-6 max-w-xl space-y-5">
          <div className="space-y-2">
            <label htmlFor="newEmail" className="text-sm font-medium">
              New email address
            </label>

            <input
              id="newEmail"
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              disabled={otpSent}
              placeholder="you@example.com"
              className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring disabled:opacity-60"
            />
          </div>

          {!otpSent ? (
            <button
              type="button"
              onClick={handleRequestOTP}
              disabled={isPending}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
            >
              {isPending ? "Sending..." : "Send verification code"}
            </button>
          ) : (
            <>
              <div className="space-y-2">
                <label htmlFor="otp" className="text-sm font-medium">
                  Verification code
                </label>

                <input
                  id="otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  placeholder="Enter 6-digit code"
                  className="w-full rounded-lg border bg-background px-3 py-2 text-sm tracking-widest outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleVerifyOTP}
                  disabled={isPending || otp.length !== 6}
                  className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
                >
                  {isPending ? "Verifying..." : "Verify email"}
                </button>

                <button
                  type="button"
                  onClick={handleRequestOTP}
                  disabled={isPending || resendAvailableIn > 0}
                  className="text-sm font-medium text-primary disabled:cursor-not-allowed disabled:text-muted-foreground"
                >
                  {resendAvailableIn > 0
                    ? `Resend code in ${resendAvailableIn}s`
                    : "Resend code"}
                </button>
              </div>

              <p className="text-xs text-muted-foreground">
                The verification code expires after 5 minutes.
              </p>
            </>
          )}

          {emailMessage && (
            <p className="text-sm text-muted-foreground">{emailMessage}</p>
          )}
        </div>
      </section>

      {/* Change Password */}
      <section className="rounded-xl border p-6">
        <div>
          <h2 className="text-lg font-semibold">Change Password</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Choose a strong password to keep your account secure.
          </p>
        </div>

        <div className="mt-6 max-w-xl space-y-5">
          <div className="space-y-2">
            <label htmlFor="currentPassword" className="text-sm font-medium">
              Current password
            </label>

            <input
              id="currentPassword"
              type="password"
              autoComplete="current-password"
              value={currentPassword}
              required
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="newPassword" className="text-sm font-medium">
              New password
            </label>

            <input
              id="newPassword"
              type="password"
              autoComplete="new-password"
              value={newPassword}
              required
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="text-sm font-medium">
              Confirm new password
            </label>

            <input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              required
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {passwordMessage && (
            <p className="text-sm text-muted-foreground">{passwordMessage}</p>
          )}

          <button
            type="button"
            onClick={handlePasswordChange}
            disabled={isPending}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
          >
            {isPending ? "Updating..." : "Update password"}
          </button>
        </div>
      </section>
    </div>
  );
}
