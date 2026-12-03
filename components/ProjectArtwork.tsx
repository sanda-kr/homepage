import type { PortfolioItem } from "@/lib/portfolio";

export default function ProjectArtwork({ item }: { item: PortfolioItem }) {
  switch (item.id) {
    case "linkmarry":
      return <div className="stage-art actual-linkmarry">
        <span className="actual-label">LINKMARRY · OFFICIAL</span>
        <img className="actual-linkmarry-phone" src="https://www.linkmarry.com/home/section6-phone1.webp"
          alt="링크메리 공식 홈페이지의 실제 모바일 청첩장 제품 이미지" loading="lazy" decoding="async"/>
        <img className="actual-linkmarry-phone actual-linkmarry-phone-second" src="https://www.linkmarry.com/home/section6-phone2.webp" alt="" loading="lazy" decoding="async"/>
        <span className="actual-bottom-note">링크메리 공식 사이트 이미지</span>
      </div>;
    case "highland":
      return <div className="stage-art actual-highland">
        <img className="actual-highland-photo" src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/showcase/highland-private-lounge.webp"}
          alt="HIGHLAND 공식 웹사이트에서 사용하는 프라이빗 라운지 브랜드 이미지" loading="lazy"/>
        <span className="actual-highland-shade" aria-hidden="true"/>
        <img className="actual-highland-symbol" src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/showcase/highland-monogram.svg"}
          alt="HIGHLAND 공식 모노그램" loading="lazy"/>
        <strong className="actual-highland-tagline">Not everyone.<br/><em>The right ones.</em></strong>
        <span className="actual-highland-note">HIGHLAND / ACTUAL BRAND ASSETS</span>
      </div>;
    case "mimo":
      return <div className="stage-art actual-unpublished actual-mimo">
        <span className="actual-label">MIMO / EXPERIENCE</span>
        <div className="actual-mimo-wordmark">mimo<span>♥</span></div>
        <p>서로를 알아가는 새로운 경험</p>
        <span className="actual-bottom-note">실제 서비스 화면 공개 준비 중</span>
      </div>;
    case "commerce":
      return <div className="stage-art actual-commerce">
        <div className="actual-commerce-title"><strong>SANDA MALL</strong><span>실제 개발 프리뷰</span></div>
        <div className="actual-commerce-stage">
          <iframe src="https://sanda-mall-preview-1yc50p1w1-highland4.vercel.app/"
            className="actual-commerce-iframe" title="SANDA 몰 개발 프리뷰 · 실제 결제 불가"
            loading="lazy" tabIndex={-1}/>
        </div>
        <span className="actual-commerce-note">SANDA 몰 개발 데모 · 실결제 불가</span>
      </div>;
    case "education":
      return <div className="stage-art actual-unpublished actual-education">
        <span className="actual-label">SANDA EDUCATION / ONLINE COURSES</span>
        <div className="actual-edu-card">
          <strong>Learn.<br/>Build.<br/><em>Repeat.</em></strong>
          <span>SPRING · KOTLIN · BACKEND</span>
        </div>
        <span className="actual-bottom-note">실제 인프런 강의 연결 · 강의 이미지 미확보</span>
      </div>;
    default:
      return <div className="stage-art actual-unpublished actual-stay">
        <span className="actual-label">SANDA / HOSPITALITY</span>
        <div className="actual-stay-title">SANDA<br/><em>STAY</em></div>
        <p>머무는 시간을 더 편안하게</p>
        <span className="actual-bottom-note">실제 숙소 이미지와 예약 링크 연결 준비 중</span>
      </div>;
  }
}

