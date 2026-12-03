import { ImageResponse } from "next/og";
import { portfolio } from "@/lib/portfolio";

export const dynamic = "force-static";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "SANDA 프로젝트";

export function generateStaticParams() { return portfolio.map(item => ({ slug: item.id })); }

const palettes: Record<string, { base: string; glow: string; text: string; eyebrow: string }> = {
  linkmarry: { base: "#301b2b", glow: "#f0a3c1", text: "#fff0f6", eyebrow: "#ecc4d5" },
  highland: { base: "#202321", glow: "#b69e76", text: "#f2f0e9", eyebrow: "#d3bd91" },
  mimo: { base: "#281b41", glow: "#a78ad4", text: "#f4edff", eyebrow: "#dbc5ff" },
  commerce: { base: "#25352a", glow: "#a4c98b", text: "#f3faec", eyebrow: "#c8e3b7" },
  education: { base: "#1d303c", glow: "#85b5d6", text: "#edf8ff", eyebrow: "#b2d8ed" },
  stay: { base: "#3b3028", glow: "#d8b992", text: "#fff6e9", eyebrow: "#f0d2ac" },
};

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = portfolio.find(project => project.id === slug);
  const colors = palettes[slug] ?? palettes.linkmarry;
  const title = item?.name ?? "SANDA";
  const caption = item?.headline.replace(/\n/g, " ") ?? "더 나은 일상을 만듭니다.";
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column",
      padding: "67px 78px", backgroundColor: colors.base, color: colors.text,
      position: "relative", overflow: "hidden", fontFamily: "sans-serif",
    }}>
      <div style={{
        position: "absolute", width: "770px", height: "770px", top: "-255px", right: "-260px",
        borderRadius: "50%", backgroundColor: colors.glow, opacity: 0.3,
      }}/>
      <div style={{
        position: "absolute", width: "520px", height: "520px", top: "190px", right: "-160px",
        borderRadius: "50%", border: "1px solid " + colors.glow, opacity: 0.6,
      }}/>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "36px", fontWeight: 900, letterSpacing: "-0.05em" }}>SANDA.</span>
        <span style={{ fontSize: "15px", fontWeight: 700, letterSpacing: "0.1em", color: colors.eyebrow }}>OUR WORK / 2026</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", marginTop: "auto", gap: "25px", maxWidth: "920px" }}>
        <span style={{ fontSize: "17px", color: colors.eyebrow, fontWeight: 700, letterSpacing: "0.17em" }}>{item?.eyebrow ?? "PRODUCT STUDIO"}</span>
        <span style={{ fontSize: "76px", lineHeight: 1.1, fontWeight: 900, letterSpacing: "-0.055em" }}>{title}</span>
        <span style={{ fontSize: "28px", lineHeight: 1.5, fontWeight: 600, color: colors.eyebrow }}>{caption}</span>
      </div>
      <div style={{ display: "flex", marginTop: "auto", fontSize: "14px", fontWeight: 700, letterSpacing: "0.14em", color: colors.eyebrow }}>
        SANDA — INDEPENDENT PRODUCT STUDIO
      </div>
    </div>,
    size
  );
}
