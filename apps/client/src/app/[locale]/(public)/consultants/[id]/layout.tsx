import React from "react";
import classes from "./ConsultantProfilePage.module.css";

interface ConsultantLayoutProps {
  children: React.ReactNode;
  profile: React.ReactNode;
}

/**
 * Route shell for `/consultants/[id]` combining the profile slot and editorial SEO section.
 */
export default function ConsultantLayout({
  children,
  profile,
}: ConsultantLayoutProps) {
  return (
    <main className={classes.pageRoot}>
      {profile}
      {children}
    </main>
  );
}
