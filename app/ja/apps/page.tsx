import { AppHubPage, hubMetadata, LandingShell } from "@/components/AppLanding";

export const metadata = hubMetadata("ja");

export default function JapaneseAppsHub() {
  return <LandingShell><AppHubPage lang="ja" /></LandingShell>;
}
