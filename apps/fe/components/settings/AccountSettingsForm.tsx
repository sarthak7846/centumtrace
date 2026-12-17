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
  hasPassword: boolean;
  providers: string[];
};

export default function AccountSettingsForm({
  initialName,
  initialEmail,
  hasPassword,
  providers,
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
  const [profileErrorMessage, setProfileErrorMessage] = useState("");

  const [emailMessage, setEmailMessage] = useState("");
  const [emailErrorMessage, setEmailErrorMessage] = useState("");

  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordErrorMessage, setPasswordErrorMessage] = useState("");

  const [isProfilePending, startProfileTransition] = useTransition();
  const [isEmailPending, startEmailTransition] = useTransition();
  const [isPasswordPending, startPasswordTransition] = useTransition();

  useEffect(() => {
    if (resendAvailableIn <= 0) return;

    const timer = setInterval(() => {
      setResendAvailableIn((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [resendAvailableIn]);

  const togglePasswordVisibility = (
    inputId: string,
    passwordEyeIconId: string,
  ) => {
    const input: HTMLInputElement | null = document.getElementById(
      inputId,
    ) as HTMLInputElement;
    const icon = document.getElementById(passwordEyeIconId);
    if (!input || !icon) return;

    // Smooth rotation pop
    icon.style.transform = "scale(0.7)";
    setTimeout(() => {
      if (input.type === "password") {
        input.type = "text";
        icon.textContent = "visibility_off";
      } else {
        input.type = "password";
        icon.textContent = "visibility";
      }
      icon.style.transform = "scale(1)";
    }, 120);
  };

  function handleProfileUpdate() {
    setProfileMessage("");

    const trimmedName = name.trim();

    if (!trimmedName) {
      setProfileErrorMessage("Name cannot be empty.");
      return;
    }

    startProfileTransition(async () => {
      try {
        const result = await updateProfile(trimmedName);

        console.log("rs", result);

        if (result.error) {
          setProfileErrorMessage(result.message);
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
    setEmailErrorMessage("");

    const normalizedEmail = newEmail.trim().toLowerCase();

    if (!normalizedEmail) {
      setEmailErrorMessage("Please enter your new email address.");
      return;
    }

    if (normalizedEmail === email.toLowerCase()) {
      setEmailErrorMessage("Your new email must be different.");
      return;
    }

    startEmailTransition(async () => {
      const result = await requestEmailChange(normalizedEmail);

      if (result.error) {
        setEmailErrorMessage(result.message);
      } else {
        setEmailMessage(result.message);
      }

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
    setEmailErrorMessage("");

    if (!/^\d{6}$/.test(otp)) {
      setEmailMessage("Enter a valid 6-digit OTP.");
      return;
    }

    startEmailTransition(async () => {
      const result = await verifyEmailChange(otp);

      if (result.error) {
        setEmailErrorMessage(result.message);
      } else {
        setEmailMessage(result.message);
      }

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
    setPasswordErrorMessage("");

    if (hasPassword && (!currentPassword || !newPassword || !confirmPassword)) {
      setPasswordErrorMessage("Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordErrorMessage(
        "Your new password must contain at least 8 characters.",
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordErrorMessage("New passwords do not match.");
      return;
    }

    if (hasPassword && (currentPassword === newPassword)) {
      setPasswordErrorMessage(
        "Your new password must be different from your current password.",
      );
      return;
    }

    startPasswordTransition(async () => {
      const result = await changePassword(currentPassword, newPassword);

      if (result.error) {
        setPasswordErrorMessage(result.message);
      } else setPasswordMessage(result.message);

      if (result.success) {
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      }
    });
  }

  return (
    <div className="space-y-6">
      {/* <!-- Card 1: Profile Information --> */}
      <section className="anim-entry-2 delay-100 rounded-xl bg-[#0f1424] border border-outline/25 p-6 space-y-6">
        <div>
          <h2 className="text-title-md font-title-md ">Profile Information</h2>
          <p className="text-body-md font-body-md  mt-1">
            Update your personal account details.
          </p>
        </div>
        <div className="space-y-5 max-w-xl" id="profile-form">
          <div className="space-y-1.5">
            <label
              className="block text-label-md font-label-md "
              htmlFor="full-name"
            >
              Full name
            </label>
            <input
              className="w-full h-11 px-3.5 rounded-lg bg-surface-container-low border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-[#c0c1ff] focus:ring-2 focus:ring-[#c0c1ff]/20 transition-all"
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={100}
            />
          </div>
          <div className="space-y-1.5">
            <span className="block text-label-md font-label-md text-on-surface">
              Email address
            </span>
            <div className="flex items-center gap-3 py-1">
              <span className="text-body-md font-body-md text-on-surface">
                {email}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-caption font-caption bg-primary-container/15 text-primary-container border border-primary-container/30">
                Current email
              </span>
            </div>
          </div>
          <div className="space-y-1.5">
            <span className="block text-label-md font-label-md text-on-surface">
              Connected accounts
            </span>
            <div className="flex items-center gap-3 py-1">
              {providers.map((provider, inx) => {
                return (
                  <span key={inx} className="text-body-md font-body-md text-on-surface">
                    {provider}
                  </span>
                );
              })}
            </div>
          </div>
          <div className="pt-1">
            <div className="flex items-center gap-3">
              <button
                className="cursor-pointer relative overflow-hidden inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg text-white bg-[#6063ee] text-label-md font-label-md font-semibold hover:bg-[#4648d4] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(96,99,238,0.45)] transition-all duration-150 active:scale-95 shadow-sm"
                onClick={handleProfileUpdate}
                disabled={isProfilePending || name.trim() === initialName}
              >
                {isProfilePending ? "Saving..." : "Save changes"}
              </button>

              {(profileMessage || profileErrorMessage) && (
                <span
                  className={`inline-flex items-center text-sm text-${profileErrorMessage ? "error" : "success"}`}
                  role="alert"
                >
                  <span className="material-symbols-outlined">
                    {profileErrorMessage ? "error" : "check"}
                  </span>
                  <span>
                    {profileErrorMessage !== ""
                      ? profileErrorMessage
                      : profileMessage}
                  </span>
                </span>
              )}
            </div>
          </div>
        </div>
      </section>
      {/* <!-- Card 2: Change Email Address --> */}
      {providers.length === 0 && (
        <section className="anim-entry-3 delay-200 rounded-xl bg-[#0f1424] border border-outline/25 p-6 space-y-6">
          <div>
            <h2 className="text-title-md font-title-md">
              Change Email Address
            </h2>
            <p className="text-body-md font-body-md mt-1">
              A verification code will be sent to your new email address.
            </p>
          </div>
          <div className="space-y-5" id="email-form">
            <div className="space-y-1.5">
              <label
                className="block text-label-md font-label-md"
                htmlFor="new-email"
              >
                New email address
              </label>
              <input
                className="w-xl h-11 px-3.5 rounded-lg bg-surface-container-low border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-[#c0c1ff] focus:ring-2 focus:ring-[#c0c1ff]/20 transition-all"
                id="new-email"
                placeholder="you@example.com"
                required
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                disabled={otpSent}
              />
            </div>
            <div className="pt-1">
              <div className="flex items-center gap-3">
                {!otpSent ? (
                  <button
                    className="cursor-pointer relative overflow-hidden inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg text-white bg-[#6063ee] text-label-md font-label-md font-semibold hover:bg-[#4648d4] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(96,99,238,0.45)] transition-all duration-150 active:scale-95 shadow-sm"
                    type="button"
                    onClick={handleRequestOTP}
                    disabled={isEmailPending}
                  >
                    {isEmailPending ? "Sending..." : "Send verification code"}
                  </button>
                ) : (
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col space-y-1.5">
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
                        className=" h-11 px-3.5 rounded-lg bg-surface-container-low border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-[#c0c1ff] focus:ring-2 focus:ring-[#c0c1ff]/20 transition-all"
                      />
                    </div>

                    <div className="flex items-center gap-4 justify-center">
                      <button
                        type="button"
                        onClick={handleVerifyOTP}
                        disabled={isEmailPending || otp.length !== 6}
                        className="cursor-pointer relative overflow-hidden inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg text-white bg-[#6063ee] text-label-md font-label-md font-semibold hover:bg-[#4648d4] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(96,99,238,0.45)] transition-all duration-150 active:scale-95 shadow-sm"
                      >
                        {isEmailPending ? "Verifying..." : "Verify email"}
                      </button>

                      <button
                        type="button"
                        onClick={handleRequestOTP}
                        disabled={isEmailPending || resendAvailableIn > 0}
                        className={`flex-1 w-48 cursor-pointer relative overflow-hidden inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg text-white bg-[#6063ee] text-label-md font-label-md font-semibold hover:bg-[#4648d4] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(96,99,238,0.45)] transition-all duration-150 active:scale-95 shadow-sm disabled:opacity-80 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-sm disabled:active:scale-100`}
                      >
                        {resendAvailableIn > 0
                          ? `Resend code in ${resendAvailableIn}s`
                          : "Resend code"}
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      The verification code expires after 5 minutes.
                    </p>
                  </div>
                )}
                {(emailMessage || emailErrorMessage) && (
                  <span
                    className={`flex items-center gap-1.5 text-sm text-${emailErrorMessage ? "error" : "success"}`}
                    role="alert"
                  >
                    <span
                      className="material-symbols-outlined text-[16px]"
                      data-icon="error"
                    >
                      {emailErrorMessage ? "error" : "check"}
                    </span>
                    <span>
                      {emailErrorMessage != ""
                        ? emailErrorMessage
                        : emailMessage}
                    </span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>
      )}
      {/* <!-- Card 3: Change Password --> */}
      {hasPassword ? (
        <section className="anim-entry-3 delay-300 rounded-xl bg-[#0f1424] border border-outline/25 p-6 space-y-6">
          <div>
            <h2 className="text-title-md font-title-md">Change Password</h2>
            <p className="text-body-md font-body-md mt-1">
              Choose a strong password to keep your account secure.
            </p>
          </div>
          <form
            className="space-y-5 max-w-xl"
            id="password-form"
            onSubmit={() => {}}
          >
            <div className="space-y-1.5">
              <label
                className="block text-label-md font-label-md "
                htmlFor="current-password"
              >
                Current password
              </label>
              <div className="relative">
                <input
                  className="w-full h-11 px-3.5 rounded-lg bg-surface-container-low border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-[#c0c1ff] focus:ring-2 focus:ring-[#c0c1ff]/20 transition-all"
                  id="current-password"
                  required
                  autoComplete="current-password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  type="password"
                />
                <button
                  aria-label="Toggle password view"
                  className="absolute top-2.5 right-3 text-outline flex items-center hover:text-on-surface transition-transform duration-200 hover:scale-110 active:scale-95"
                  onClick={() =>
                    togglePasswordVisibility(
                      "current-password",
                      "current-password-eye",
                    )
                  }
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[18px] transition-all duration-200"
                    id="current-password-eye"
                  >
                    visibility
                  </span>
                </button>
              </div>
            </div>
            <div className="space-y-1.5">
              <label
                className="block text-label-md font-label-md "
                htmlFor="new-password"
              >
                New password
              </label>
              <div className="relative">
                <input
                  className="w-full h-11 px-3.5 rounded-lg bg-surface-container-low border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-[#c0c1ff] focus:ring-2 focus:ring-[#c0c1ff]/20 transition-all"
                  id="new-password"
                  required
                  type="password"
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <button
                  aria-label="Toggle password visibility"
                  className="absolute top-2.5 right-3 text-outline flex items-center hover:text-on-surface transition-transform duration-200 hover:scale-110 active:scale-95"
                  onClick={() =>
                    togglePasswordVisibility("new-password", "new-password-eye")
                  }
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[18px] transition-all duration-200"
                    id="new-password-eye"
                  >
                    visibility
                  </span>
                </button>
              </div>
            </div>
            <div className="space-y-1.5">
              <label
                className="block text-label-md font-label-md t"
                htmlFor="confirm-password"
              >
                Confirm new password
              </label>
              <div className="relative">
                <input
                  className="w-full h-11 px-3.5 rounded-lg bg-surface-container-low border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-[#c0c1ff] focus:ring-2 focus:ring-[#c0c1ff]/20 transition-all"
                  required
                  type="password"
                  id="confirm-new-password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <button
                  aria-label="Toggle password visibility"
                  className="absolute top-2.5 right-3 text-outline flex items-center hover:text-on-surface transition-transform duration-200 hover:scale-110 active:scale-95"
                  onClick={() =>
                    togglePasswordVisibility(
                      "confirm-new-password",
                      "confirm-new-password-eye",
                    )
                  }
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[18px] transition-all duration-200"
                    id="confirm-new-password-eye"
                  >
                    visibility
                  </span>
                </button>
              </div>
            </div>
            <div className="pt-1">
              <div className="flex items-center gap-3">
                <button
                  className="cursor-pointer relative overflow-hidden inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg text-white bg-[#6063ee] text-label-md font-label-md font-semibold hover:bg-[#4648d4] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(96,99,238,0.45)] transition-all duration-150 active:scale-95 shadow-sm"
                  onClick={handlePasswordChange}
                  disabled={isPasswordPending}
                >
                  {isPasswordPending ? "Updating..." : "Update password"}
                </button>
                {(passwordMessage || passwordErrorMessage) && (
                  <span
                    className={`inline-flex items-center gap-1.5 text-sm text-${passwordErrorMessage ? "error" : "success"}`}
                    role="alert"
                  >
                    <span
                      className="material-symbols-outlined text-[16px]"
                      data-icon="error"
                    >
                      {passwordErrorMessage ? "error" : "check"}
                    </span>
                    <span>
                      {passwordErrorMessage != ""
                        ? passwordErrorMessage
                        : passwordMessage}
                    </span>
                  </span>
                )}
              </div>
            </div>
          </form>
        </section>
      ) : (
        <section className="anim-entry-3 delay-300 rounded-xl bg-[#0f1424] border border-outline/25 p-6 space-y-6">
          <div>
            <h2 className="text-title-md font-title-md">Set New Password</h2>
            <p className="text-body-md font-body-md mt-1">
              Choose a strong password to keep your account secure.
            </p>
          </div>
          <form className="space-y-5 max-w-xl" id="password-form">
            <div className="space-y-1.5">
              <label
                className="block text-label-md font-label-md "
                htmlFor="new-password"
              >
                New password
              </label>
              <div className="relative">
                <input
                  className="w-full h-11 px-3.5 rounded-lg bg-surface-container-low border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-[#c0c1ff] focus:ring-2 focus:ring-[#c0c1ff]/20 transition-all"
                  id="new-password"
                  required
                  type="password"
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <button
                  aria-label="Toggle password visibility"
                  className="absolute top-2.5 right-3 text-outline flex items-center hover:text-on-surface transition-transform duration-200 hover:scale-110 active:scale-95"
                  onClick={() =>
                    togglePasswordVisibility("new-password", "new-password-eye")
                  }
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[18px] transition-all duration-200"
                    id="new-password-eye"
                  >
                    visibility
                  </span>
                </button>
              </div>
            </div>
            <div className="space-y-1.5">
              <label
                className="block text-label-md font-label-md t"
                htmlFor="confirm-password"
              >
                Confirm new password
              </label>
              <div className="relative">
                <input
                  className="w-full h-11 px-3.5 rounded-lg bg-surface-container-low border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-[#c0c1ff] focus:ring-2 focus:ring-[#c0c1ff]/20 transition-all"
                  required
                  type="password"
                  id="confirm-new-password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <button
                  aria-label="Toggle password visibility"
                  className="absolute top-2.5 right-3 text-outline flex items-center hover:text-on-surface transition-transform duration-200 hover:scale-110 active:scale-95"
                  onClick={() =>
                    togglePasswordVisibility(
                      "confirm-new-password",
                      "confirm-new-password-eye",
                    )
                  }
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[18px] transition-all duration-200"
                    id="confirm-new-password-eye"
                  >
                    visibility
                  </span>
                </button>
              </div>
            </div>
            <div className="pt-1">
              <div className="flex items-center gap-3">
                <button
                  className="cursor-pointer relative overflow-hidden inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg text-white bg-[#6063ee] text-label-md font-label-md font-semibold hover:bg-[#4648d4] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(96,99,238,0.45)] transition-all duration-150 active:scale-95 shadow-sm"
                  onClick={handlePasswordChange}
                  disabled={isPasswordPending}
                >
                  {isPasswordPending ? "Setting..." : "Set password"}
                </button>
                {(passwordMessage || passwordErrorMessage) && (
                  <span
                    className={`inline-flex items-center gap-1.5 text-sm text-${passwordErrorMessage ? "error" : "success"}`}
                    role="alert"
                  >
                    <span
                      className="material-symbols-outlined text-[16px]"
                      data-icon="error"
                    >
                      {passwordErrorMessage ? "error" : "check"}
                    </span>
                    <span>
                      {passwordErrorMessage != ""
                        ? passwordErrorMessage
                        : passwordMessage}
                    </span>
                  </span>
                )}
              </div>
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
