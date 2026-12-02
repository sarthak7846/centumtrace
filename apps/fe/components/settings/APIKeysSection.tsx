"use client";

import { useState, useTransition } from "react";

type ApiKey = {
  id: string;
  name: string;
  prefix: string;
  createdAt: string;
  revokedAt?: string | null;
};

type Props = {
  projectId: string;
  initialApiKeys: ApiKey[];
};

export default function ApiKeysSection({
  projectId,
  initialApiKeys,
}: Props) {
  const [apiKeys, setApiKeys] = useState(initialApiKeys);
  const [keyName, setKeyName] = useState("");
  const [newKey, setNewKey] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleCreate() {
    if (!keyName.trim()) return;

    startTransition(async () => {
    //   const result = await createProjectApiKey(
    //     projectId,
    //     keyName.trim()
    //   );

    //   setNewKey(result.rawKey);
    //   setApiKeys((prev) => [result.apiKey, ...prev]);
      setKeyName("");
    });
  }

  function handleRevoke(apiKeyId: string) {
    const confirmed = window.confirm(
      "Are you sure you want to revoke this API key? Applications using it will no longer be able to send traces."
    );

    if (!confirmed) return;

    startTransition(async () => {
    //   await revokeProjectApiKey(projectId, apiKeyId);

      setApiKeys((prev) =>
        prev.map((key) =>
          key.id === apiKeyId
            ? { ...key, revokedAt: new Date().toISOString() }
            : key
        )
      );
    });
  }

  async function copyKey() {
    if (newKey) {
      await navigator.clipboard.writeText(newKey);
    }
  }

  return (
    <div className="space-y-6">
      {/* Create API Key */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={keyName}
          onChange={(e) => setKeyName(e.target.value)}
          placeholder="API key name (e.g. Production)"
          className="flex-1 rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
        />

        <button
          type="button"
          onClick={handleCreate}
          disabled={isPending || !keyName.trim()}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
        >
          {isPending ? "Creating..." : "Create API Key"}
        </button>
      </div>

      {/* Newly generated key */}
      {newKey && (
        <div className="space-y-3 rounded-lg border border-green-500/30 bg-green-500/5 p-4">
          <div>
            <h3 className="font-medium">Your new API key</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Copy this key now. You won't be able to see it again.
            </p>
          </div>

          <div className="flex gap-2">
            <input
              readOnly
              value={newKey}
              className="min-w-0 flex-1 rounded-md border bg-background px-3 py-2 font-mono text-sm"
            />

            <button
              type="button"
              onClick={copyKey}
              className="rounded-md border px-3 py-2 text-sm hover:bg-muted"
            >
              Copy
            </button>
          </div>

          <button
            type="button"
            onClick={() => setNewKey(null)}
            className="text-sm text-muted-foreground underline"
          >
            I've saved my key
          </button>
        </div>
      )}

      {/* API Key List */}
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Key</th>
              <th className="px-4 py-3 font-medium">Created</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 text-right font-medium">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {apiKeys.map((key) => (
              <tr key={key.id}>
                <td className="px-4 py-3 font-medium">{key.name}</td>

                <td className="px-4 py-3 font-mono text-muted-foreground">
                  {key.prefix}••••••
                </td>

                <td className="px-4 py-3 text-muted-foreground">
                  {new Date(key.createdAt).toLocaleDateString()}
                </td>

                <td className="px-4 py-3">
                  {key.revokedAt ? (
                    <span className="text-destructive">Revoked</span>
                  ) : (
                    <span className="text-green-600">Active</span>
                  )}
                </td>

                <td className="px-4 py-3 text-right">
                  {!key.revokedAt && (
                    <button
                      type="button"
                      onClick={() => handleRevoke(key.id)}
                      disabled={isPending}
                      className="text-destructive hover:underline disabled:opacity-50"
                    >
                      Revoke
                    </button>
                  )}
                </td>
              </tr>
            ))}

            {apiKeys.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-8 text-center text-muted-foreground"
                >
                  No API keys created yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}