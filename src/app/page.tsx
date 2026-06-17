import { redirect } from "next/navigation";
import { company } from "@/config/company";

export default function RootPage() {
  redirect(`/${company.defaultLocale}`);
}
