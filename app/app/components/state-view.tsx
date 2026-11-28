import { Suspense } from "react";
import { StateViewClient } from "./state-view-client";

export function StateView({ children, emptyTitle = "Nothing here yet", emptyDescription = "Your activity will show up here once you get started.", action }: Readonly<{ children: React.ReactNode; emptyTitle?: string; emptyDescription?: string; action?: React.ReactNode }>) {
  return <Suspense fallback={<>{children}</>}><StateViewClient emptyTitle={emptyTitle} emptyDescription={emptyDescription} action={action}>{children}</StateViewClient></Suspense>;
}
