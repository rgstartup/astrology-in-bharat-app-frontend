import { Suspense, type ReactNode } from "react";
import { ShellHeader } from "./header";
import { ShellFooter } from "./footer";
import styles from "./app-shell.module.css";

interface AppShellProps {
  children: ReactNode;
}

/**
 * Shared public/auth/home shell wrapping the sticky header,
 * flexible main content slot, and anchored dark footer.
 */
export function AppShell({ children }: AppShellProps) {
  return (
    <div className={styles.shell}>
      <ShellHeader />
      <main className={styles.main}>
        <Suspense>{children}</Suspense>
      </main>
      <ShellFooter />
    </div>
  );
}
