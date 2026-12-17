import AccountSettingsForm from "@/components/settings/AccountSettingsForm";
import { getCurrentUser } from "@/services/api/user";

export default async function AccountSettingsPage() {
  const user = await getCurrentUser();

  return (
    <main className="flex-1 w-full mt-10">
      <div className="mx-auto max-w-5xl space-y-8 p-6">
        {/* <!-- Breadcrumb & Page Header --> */}
        <div className="space-y-2 anim-entry-1 delay-0">
          {/* <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-label-sm font-label-sm text-outline-variant"
          >
            <a
              className="hover:text-inverse-on-surface transition-colors"
              href="#"
            >
              Settings
            </a>
            <span>/</span>
            <span className="text-inverse-on-surface">Account</span>
          </nav> */}
          <h1 className="text-headline-md font-headline-md text-[#f8fafc]">
            Account Settings
          </h1>
          <p className="text-body-md font-body-md text-slate-400">
            Manage your personal account information.
          </p>
        </div>

        <AccountSettingsForm
          initialName={user.name}
          initialEmail={user.email}
          hasPassword={user.hasPassword}
          providers={user.providers}
        />
      </div>
    </main>
  );
}
