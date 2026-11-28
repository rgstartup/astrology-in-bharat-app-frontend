import { Suspense } from "react";
import Footer from "@/components/layout/Footer";
import Header from "@/features/header";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Header show={true}>
      <main className="flex-1">
        <Suspense>{children}</Suspense>
      </main>
      <Footer />
    </Header>
  );
}
