"use client";

import { useSearchParams } from "next/navigation";
import { CircleAlert, LoaderCircle } from "lucide-react";
import { EmptyState, Skeleton } from "./ui";

export function StateView({ children, emptyTitle = "Nothing here yet", emptyDescription = "Your activity will show up here once you get started." }: Readonly<{ children: React.ReactNode; emptyTitle?: string; emptyDescription?: string }>) {
  const state = useSearchParams().get("state");
  if (process.env.NODE_ENV !== "production" && state === "loading") return <div className="state-grid"><div className="card loading-card"><Skeleton height={32} width="42%" /><Skeleton height={130} /><Skeleton height={18} width="65%" /><Skeleton height={18} width="50%" /></div><div className="card loading-card"><Skeleton height={24} width="32%" /><Skeleton height={180} /></div></div>;
  if (process.env.NODE_ENV !== "production" && state === "empty") return <EmptyState title={emptyTitle} description={emptyDescription} />;
  if (process.env.NODE_ENV !== "production" && state === "error") return <EmptyState title="We could not load this screen" description="The preview is showing a safe error state. Try again or check your connection." action={<button className="button button-secondary"><CircleAlert size={16} /> Try again</button>} />;
  return <>{children}</>;
}

export function LoadingLabel() { return <span className="loading-label"><LoaderCircle size={14} /> Loading</span>; }
