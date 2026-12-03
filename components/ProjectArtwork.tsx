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
        <span className="actual-bottom-note">서비스 출시 준비 중</span>
      </div>;
    case "commerce":
      return <div className="stage-art actual-commerce">
        <div className="actual-commerce-title"><strong>SANDA CONNECT</strong><span>COMMERCE & CURATION</span></div>
        <div className="actual-commerce-stage" style={{display:"grid",placeItems:"center",background:"#e6efdb",color:"#243e2b",textAlign:"center",padding:24}}><div><strong style={{fontSize:"clamp(24px,4vw,48px)",letterSpacing:"-0.04em"}}>SANDA CONNECT</strong><p>좋은 상품과 사람을 잇는 커머스.</p></div></div><span className="actual-commerce-note">서비스 출시 준비 중</span>
      </div>;
    case "education":
      return <div className="stage-art actual-unpublished actual-education">
        <span className="actual-label">SANDA EDUCATION / ONLINE COURSES</span>
        <div className="actual-edu-card">
          <strong>Learn.<br/>Build.<br/><em>Repeat.</em></strong>
          <span>SPRING · KOTLIN · BACKEND</span>
        </div>
        <span className="actual-bottom-note">ONLINE LEARNING</span>
      </div>;
    default:
      return <div className="stage-art actual-unpublished actual-stay">
        <span className="actual-label">SANDA / HOSPITALITY</span>
        <div className="actual-stay-title">SANDA<br/><em>STAY</em></div>
        <p>머무는 시간을 더 편안하게</p>
        <span className="actual-bottom-note">HOSPITALITY</span>
      </div>;
  }
}

