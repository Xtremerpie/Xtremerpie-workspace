"use client";

import PaidDownloadButton from "@/components/PaidDownloadButton";

interface DownloadButtonProps {
  appId: string;
  appName: string;
  downloads?: unknown;
  appStatus?: "available" | "development" | "coming_soon";
  variant?: "primary" | "secondary" | "card";
  showAllOptions?: boolean;
  className?: string;
}

export default function DownloadButton({
  appId,
  appName,
  appStatus = "available",
  variant = "primary",
  className = "",
}: DownloadButtonProps) {
  if (appStatus !== "available") {
    return (
      <span className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono text-zinc-500 bg-white/[0.02] border border-white/[0.05] select-none">
        Coming Soon
      </span>
    );
  }

  return (
    <PaidDownloadButton
      appId={appId}
      appName={appName}
      variant={variant}
      className={className}
    />
  );
}
