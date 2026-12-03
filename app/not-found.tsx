import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function NotFound() {
  return <>
    <SiteHeader />
    <main id="main-content" className="error-page">
      <div className="shell">
        <p className="eyebrow">SANDA INC · 404</p>
        <h1>페이지를<br />찾을 수 없습니다.</h1>
        <p>주소가 변경되었거나 없는 페이지입니다.<br />홈페이지에서 회사와 사업에 관한 정보를 확인해 주세요.</p>
        <Link href="/" className="button button-dark">홈페이지로 돌아가기</Link>
      </div>
    </main>
    <SiteFooter />
  </>;
}
