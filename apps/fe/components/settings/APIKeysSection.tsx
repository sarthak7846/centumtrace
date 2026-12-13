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
  const [newKey, setNewKey] = useState<{
    key: string;
    name: string;
    keyHash: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();
  const [copied, setCopied] = useState(false);
  const [showRevokeDialog, setShowRevokeDialog] = useState(false);
  const [selectedKeyId, setSelectedKeyId] = useState<string | null>(null);

  function handleCreate() {
    if (!keyName.trim()) return;

    startTransition(async () => {
      const res = await createAPIKey(projectId, keyName.trim());

      const apiKey = res.data;

      setNewKey({ key: apiKey.key, name: apiKey.name, keyHash: apiKey.hash });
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
      await navigator.clipboard.writeText(newKey.key);
      setCopied(true);
    }
    setTimeout(() => {
      setCopied(false);
    }, 1500);
  }

  return (
    <section id='api-keys'>
      <div className="flex items-center gap-3 w-full">
        <input
          className="h-10 px-3.5 rounded-lg bg-surface-container-low border border-outline-variant text-[#dfe2ef] placeholder-on-surface-variant/60 font-body-md text-body-md focus:outline-none focus:border-[#c0c1ff] focus:ring-2 focus:ring-[#c0c1ff]/20 transition-all flex-1 w-full"
          id="new-key-name"
          value={keyName}
          onChange={(e) => setKeyName(e.target.value)}
          placeholder="API key name (e.g. Production)"
          type="text"
        />
        <button
          className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-surface-container hover:bg-[#31353f] hover:border-[#c0c1ff]/40 text-[#dfe2ef] border border-outline-variant font-label-md text-label-md active:scale-95 transition-all duration-150 shrink-0"
          id="create-key-btn"
          type="button"
          onClick={handleCreate}
          disabled={isPending || !keyName.trim()}
        >
          <svg
            aria-hidden="true"
            className="w-4.5 h-4.5 shrink-0"
            fill="none"
            height="18"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            width="18"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M5 12h14"></path>
            <path d="M12 5v14"></path>
          </svg>
          <span>{isPending ? "Creating..." : "Create API Key"}</span>
        </button>
      </div>

      {newKey && (
        <div
          className="space-y-3 rounded-lg border border-green-500/30 bg-green-500/5 p-4"
          id="new-api-key-reveal"
        >
          <div>
            <h3 className="font-medium text-[#dfe2ef]">
              Your new API key - {newKey.name}
            </h3>
            <p className="mt-1 text-sm text-on-surface-variant">
              Copy this key now. You won't be able to see it again.
            </p>
          </div>
          <div className="flex gap-2">
            <input
              className="min-w-0 flex-1 rounded-md border border-outline-variant bg-surface-container-low px-3 py-2 font-mono text-sm text-[#dfe2ef] focus:outline-none"
              readOnly={true}
              type="text"
              value={newKey.key}
            />
            <button
              className="inline-flex items-center gap-1.5 h-10 px-3 rounded-lg bg-surface-container-low hover:bg-[#31353f] text-on-surface-variant hover:text-[#dfe2ef] border border-outline-variant/70 font-label-sm text-label-sm active:scale-95 transition-all cursor-pointer"
              type="button"
              onClick={copyKey}
            >
              <span className="material-symbols-outlined text-[8px]">
                content_copy
              </span>
              <span className="copy-label"> {copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <button
            className="text-sm cursor-pointer text-on-surface-variant underline hover:text-[#dfe2ef]"
            type="button"
            onClick={() => setNewKey(null)}
          >
            I've saved my key
          </button>
        </div>
      )}

      <div className="card-interactive rounded-xl bg-surface-container border border-outline-variant/70 overflow-hidden">
        <div className="divide-y divide-outline-variant/50" id="api-keys-list">
          {apiKeys.map((key) => (
            <div
              key={key.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 hover:bg-[#31353f]/30 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <span className="font-label-md text-label-md font-semibold text-[#dfe2ef]">
                    {key.name}
                  </span>
                  {/* <span className="px-2 py-0.5 rounded-full bg-primary-container/15 text-[#c0c1ff] font-caption text-caption border border-[#c0c1ff]/20">
                    Live
                  </span> */}
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-400/10 text-emerald-400 font-caption text-caption border border-emerald-400/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    {key.revokedAt ? "Revoked" : "Active"}
                  </span>
                </div>
                <div className="flex items-center gap-3 font-body-md text-body-md text-on-surface-variant">
                  <code className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant/60 text-[#dfe2ef] font-mono text-[13px]">
                    {key.keyHash?.slice(0, 5)}••••••
                  </code>
                  <span className="font-caption text-caption text-on-surface-variant/80">
                    {key.revokedAt
                      ? `Revoked at ${formatDateTime(key.revokedAt)}`
                      : `Created at ${formatDateTime(key.createdAt)}`}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {!key.revokedAt && (
                  <button
                    aria-label="Revoke Production Trace Key"
                    className="inline-flex cursor-pointer items-center justify-center w-8 h-8 rounded-lg bg-surface-container-low hover:bg-error-container/60 text-on-surface-variant hover:text-error border border-outline-variant/70 hover:border-error/40 active:scale-95 transition-all"
                    onClick={() => handleRevoke(key.id)}
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      delete
                    </span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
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
    </section>
  );
}
