import React from "react";
import { AppShell } from "@/features/shell";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}
