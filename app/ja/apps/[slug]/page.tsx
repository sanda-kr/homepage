import { notFound } from "next/navigation";
import { AppLandingPage, appLandingMetadata, LandingShell } from "@/components/AppLanding";
import { landing, landings } from "@/lib/app-landing";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return landings.map(({ slug }) => ({ slug })); }
async function slugOf(params: Props["params"]) { const { slug } = await params; if (!landing(slug)) notFound(); return slug; }
export async function generateMetadata({ params }: Props) { return appLandingMetadata("ja", await slugOf(params)); }
export default async function JapaneseAppPage({ params }: Props) {
  return <LandingShell><AppLandingPage lang="ja" slug={await slugOf(params)} /></LandingShell>;
}
