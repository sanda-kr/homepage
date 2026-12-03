import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "SANDA — 일상을 더 나은 경험으로";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", position: "relative", overflow: "hidden",
      width: "100%", height: "100%", background: "#0c0d15", padding: "74px 80px",
      fontFamily: "sans-serif", color: "white",
    }}>
      <div style={{ position: "absolute", right: "-250px", top: "-200px", width: "850px", height: "850px",
        borderRadius: "50%", background: "linear-gradient(135deg,#c2a9ff,#5d59ca,#141b35)", opacity: 0.88 }}/>
      <div style={{ position: "absolute", right: "-80px", bottom: "-470px", width: "830px", height: "830px",
        borderRadius: "50%", background: "linear-gradient(145deg,#f1c4ff,#8174db,#111628)", transform: "rotate(-25deg)" }}/>
      <div style={{ display: "flex", alignItems: "center", gap: "15px", fontSize: "48px", fontWeight: 800,
        letterSpacing: "-0.06em" }}>SANDA<span style={{ color: "#b4a2ff" }}>.</span></div>
      <div style={{ display: "flex", marginTop: "110px", fontSize: "69px", lineHeight: 1.25,
        fontWeight: 800, letterSpacing: "-0.045em", flexDirection: "column" }}><span>일상의 중요한 순간을</span><span>더 쉽고, 더 특별하게.</span></div>
      <div style={{ display: "flex", marginTop: "38px", fontSize: "21px",
        color: "#d2c9e5" }}>PRODUCTS · EXPERIENCES · EVERYDAY LIFE</div>
      <div style={{ display: "flex", marginTop: "auto", fontSize: "16px", fontWeight: 700,
        color: "#a8a4bf", letterSpacing: "0.12em" }}>SANDA — INDEPENDENT PRODUCT STUDIO</div>
    </div>,
    size,
  );
}
