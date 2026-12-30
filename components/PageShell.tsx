import { ViewTransition, type ReactNode } from "react";

/** Wrap every page's content in this so moving between pages fades and lifts (see `.page-swap` in globals.css). */
export default function PageShell({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <ViewTransition enter="page-swap" exit="page-swap" default="none">
      <main className={className}>{children}</main>
    </ViewTransition>
  );
}
