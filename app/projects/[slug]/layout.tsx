import { portfolio } from "@/lib/portfolio";

// Share the exported project parameters with the page and its PNG metadata route.
export function generateStaticParams() {
  return portfolio.map(item => ({ slug: item.id }));
}

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return children;
}
