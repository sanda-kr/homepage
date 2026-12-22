import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { AppPolicy, policyMetadata } from "@/components/AppPolicy";
import { byApp, isPolicy, policies, policyKinds } from "@/lib/app-policy-registry";
import "../../../../apps/mobile.css";

type Props = { params: Promise<{ slug: string; policy: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return policies.flatMap(({ slug }) => policyKinds(slug).map(policy => ({ slug, policy }))); }
async function route(params: Props["params"]) {
  const { slug, policy } = await params;
  if (!byApp(slug) || !isPolicy(slug, policy)) notFound();
  return { slug, policy };
}
export async function generateMetadata({ params }: Props) { const { slug, policy } = await route(params); return policyMetadata("en", slug, policy); }
export default async function EnglishPolicyPage({ params }: Props) {
  const { slug, policy } = await route(params);
  return <><SiteHeader /><main className="mobile-pages" id="main-content"><div className="shell"><AppPolicy lang="en" slug={slug} kind={policy} /></div></main><SiteFooter /></>;
}
