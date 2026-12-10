import AccountSettingsForm from "@/components/settings/AccountSettingsForm";
import { getCurrentUser } from "@/services/api/user";

export default async function AccountSettingsPage() {
  const user = await getCurrentUser();

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-6">
      <div>
        <h1 className="text-2xl font-semibold">Account Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your personal account information.
        </p>
      </div>

      <AccountSettingsForm initialName={user.name} initialEmail={user.email} />
    </div>
  );
}
