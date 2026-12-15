import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./mobile.css";

export default function MobileLayout({children}:{children:React.ReactNode}) {
  return <><SiteHeader/><main className="mobile-pages" id="main-content"><div className="shell">{children}</div></main><SiteFooter/></>;
}
