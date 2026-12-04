"use client";

import { createAPIKey, revokeAPIKey } from "@/services/api/projects";
import { useState, useTransition } from "react";
import DangerConfirmationDialog from "../DangerConfirmationDialog";

type ApiKey = {
  id: string;
  name: string;
  projectId: string;
  keyHash?: string;
  createdAt: string;
  revokedAt?: string;
};

type Props = {
  projectId: string;
  initialApiKeys: ApiKey[];
};

function formatDateTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Invalid Date";

  const parts = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const getPart = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return `${getPart("day")}-${getPart("month")}-${getPart("year")} ${getPart("hour")}:${getPart("minute")}`;
}

export default function ApiKeysSection({ projectId, initialApiKeys }: Props) {
  const [apiKeys, setApiKeys] = useState(initialApiKeys);
  const [keyName, setKeyName] = useState("");
  const [newKey, setNewKey] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [copied, setCopied] = useState(false);
  const [showRevokeDialog, setShowRevokeDialog] = useState(false);
  const [selectedKeyId, setSelectedKeyId] = useState<string | null>(null);

  function handleCreate() {
    if (!keyName.trim()) return;

    startTransition(async () => {
      const res = await createAPIKey(projectId, keyName.trim());

      const apiKey = res.data;

      setNewKey(apiKey.key);
      setApiKeys((prev) => [apiKey, ...prev]);
      setKeyName("");
    });
  }

  function handleRevoke(apiKeyId: string) {
    setSelectedKeyId(apiKeyId);
    setShowRevokeDialog(true);
  }

  function confirmRevoke() {
    if (!selectedKeyId) return;

    startTransition(async () => {
      try {
        // Replace with your actual revoke API call.
        await revokeAPIKey(projectId, selectedKeyId);

        setApiKeys((prev) =>
          prev.map((key) =>
            key.id === selectedKeyId
              ? { ...key, revokedAt: new Date().toISOString() }
              : key,
          ),
        );

        setShowRevokeDialog(false);
        setSelectedKeyId(null);
      } catch (error) {
        console.error("Failed to revoke API key:", error);
      }
    });
  }

  async function copyKey() {
    if (newKey) {
      await navigator.clipboard.writeText(newKey);
      setCopied(true);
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
              {copied ? "Copied" : "Copy"}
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
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {apiKeys.map((key) => (
              <tr key={key.id}>
                <td className="px-4 py-3 font-medium">{key.name}</td>

                <td className="px-4 py-3 font-mono text-muted-foreground">
                  {key.keyHash?.slice(0, 5)}••••••
                </td>

                <td className="px-4 py-3 text-muted-foreground">
                  {formatDateTime(key.createdAt)}
                </td>

                <td className="px-4 py-3">
                  {key.revokedAt ? (
                    <span className="text-destructive">
                      Revoked at {formatDateTime(key.revokedAt)}
                    </span>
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
      {showRevokeDialog && (
        <DangerConfirmationDialog
          title="Revoke API Key?"
          content="Are you sure you want to revoke this API key? Any application
                  currently using it will immediately lose access to the API.
                  This action cannot be undone."
          confirmRevoke={confirmRevoke}
          isPending={isPending}
          setSelectedKeyId={setSelectedKeyId}
          setShowRevokeDialog={setShowRevokeDialog}
        />
      )}
    </div>
  );
}
