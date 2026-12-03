import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/site";

export default function ContactBanner() {
  return <section className="contact-banner" aria-labelledby="contact-heading">
    <div className="contact-ribbon" aria-hidden="true" />
    <div className="shell contact-banner-inner">
      <div>
        <p className="eyebrow">CONNECT WITH SANDA</p>
        <h2 id="contact-heading">다음 가능성을<br />함께 만듭니다.</h2>
        <p className="section-description">사업 제휴, 상품 공급, 콘텐츠 협업까지.<br />SANDA INC와 함께할 제안을 기다립니다.</p>
      </div>
      <div className="contact-banner-actions">
        <Link className="button button-dark" href="/contact/">제휴 및 협업 문의 <ArrowUpRight size={20} aria-hidden="true" /></Link>
        <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </div>
    </div>
  </section>;
}
