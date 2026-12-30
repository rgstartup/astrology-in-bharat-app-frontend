import { redirect } from "next/navigation";

export default function ProfileManagementRedirectPage() {
  redirect("/dashboard/settings");
}
