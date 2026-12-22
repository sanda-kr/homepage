import AppShowcase from "@/components/AppShowcase";
import { AppHubPage, hubMetadata, LandingShell } from "@/components/AppLanding";

export const metadata = hubMetadata("en");

export default function EnglishAppsHub() {
  return <LandingShell><AppHubPage lang="en"><AppShowcase lang="en" embedded /></AppHubPage></LandingShell>;
}
