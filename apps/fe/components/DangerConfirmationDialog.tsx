import { SetStateAction } from "react";

const DangerConfirmationDialog = ({
  title,
  content,
  isPending,
  confirmRevoke,
  setSelectedKeyId,
  setShowRevokeDialog,
}: {
  title: string;
  content: string;
  isPending: boolean;
  confirmRevoke: () => void;
  setShowRevokeDialog: (value: SetStateAction<boolean>) => void;
  setSelectedKeyId: (value: SetStateAction<string | null>) => void;
}) => {
  return (
    <div
      className="fixed inset-0 z-9999 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !isPending) {
          setShowRevokeDialog(false);
          setSelectedKeyId(null);
        }
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="revoke-api-key-title"
        aria-describedby="revoke-api-key-description"
        className="w-full max-w-md rounded-2xl border border-outline-variant/40 bg-surface-container-high p-6 shadow-2xl"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-error-container">
            <span className="material-symbols-outlined text-error">
              warning
            </span>
          </div>

          <div>
            <h2
              id="revoke-api-key-title"
              className="text-lg font-semibold text-on-surface"
            >
              {title}
            </h2>

            <p
              id="revoke-api-key-description"
              className="mt-2 text-sm leading-relaxed text-on-surface-variant"
            >
              {content}
            </p>
          </div>
        </div>

        <div className="mt-7 flex justify-end gap-3">
          <button
            type="button"
            disabled={isPending}
            onClick={() => {
              setShowRevokeDialog(false);
              setSelectedKeyId(null);
            }}
            className="cursor-pointer rounded-lg border border-outline-variant px-4 py-2 text-sm font-medium text-on-surface hover:bg-surface-container-highest disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={isPending}
            onClick={confirmRevoke}
            className="cursor-pointer rounded-lg bg-error px-4 py-2 text-sm font-medium text-on-error hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? "Revoking..." : "Revoke API Key"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DangerConfirmationDialog;
