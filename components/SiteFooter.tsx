import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COMPANY_NAME, COMPANY_LEGAL_NAME, CONTACT_EMAIL } from "@/lib/site";

export default function SiteFooter() {
  return <footer className="site-footer">
    <div className="shell">
      <div className="footer-main">
        <div className="footer-identity">
          <Link href="/" className="wordmark wordmark-dark" aria-label="SANDA INC 홈">SANDA<span className="wordmark-accent" aria-hidden="true" /><span className="wordmark-inc">INC</span></Link>
          <p>일상의 중요한 순간을<br />더 쉽고, 더 특별하게.</p>
        </div>
        <nav className="footer-nav" aria-label="하단 메뉴">
          <Link href="/about/">회사소개</Link><Link href="/business/">사업영역</Link>
          <Link href="/#brands">브랜드</Link><Link href="/apps/">모바일 앱</Link><Link href="/support/">고객센터</Link><Link href="/notices/">전자공고</Link><Link href="/contact/">문의</Link>
        </nav>
        <div className="footer-contact">
          <span className="eyebrow">BUSINESS INQUIRIES</span>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}<ArrowUpRight size={16} aria-hidden="true" /></a>
          <span>{COMPANY_LEGAL_NAME}</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</span>
        <span>TECHNOLOGY. COMMERCE. CONTENT.</span>
      </div>
    </div>
  </footer>;
}
