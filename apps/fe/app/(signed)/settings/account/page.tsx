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

      <div className="rounded-xl border p-6">
        <h2 className="text-lg font-semibold">Profile Information</h2>

        <div className="mt-6 space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">Name</p>
            <p className="mt-1 font-medium">{user.name}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Email</p>
            <p className="mt-1 font-medium">{user.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
