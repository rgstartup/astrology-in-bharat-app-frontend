import { AccountShell } from "@/features/account";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Account | Astrology in Bharat",
  description:
    "Your account: wallet, consultation history, saved reports, and account settings.",
};

type Props = {
  children: React.ReactNode;
};

export default async function AccountLayout({ children }: Props) {
  return <AccountShell>{children}</AccountShell>;
}
