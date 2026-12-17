import AppShowcase from "@/components/AppShowcase";
import { appMetadata } from "@/lib/mobile-apps";

export const metadata = {
  ...appMetadata("/apps/en/", "Mobile apps", "See SANDA mobile apps, available screen images and their current release status."),
  robots: { index: false, follow: true },
};

export default function EnglishAppsPage() {
  return <AppShowcase lang="en" />;
}
