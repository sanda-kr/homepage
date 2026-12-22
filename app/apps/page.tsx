import AppShowcase from "@/components/AppShowcase";
import { AppHubPage, hubMetadata } from "@/components/AppLanding";

export const metadata = hubMetadata("ko");

export default function AppsPage() {
  return <AppHubPage lang="ko"><AppShowcase lang="ko" embedded /></AppHubPage>;
}
