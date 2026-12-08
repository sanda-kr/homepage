import type { PortfolioItem } from "@/lib/portfolio";
import { assetPath } from "@/lib/site";

export default function ProjectArtwork({ item }: { item: PortfolioItem }) {
  switch (item.id) {
    case "linkmarry":
      return <div className="project-art art-linkmarry">
        <span className="art-label">A MOMENT TO REMEMBER</span><span className="art-orbit" aria-hidden="true" />
        <img className="wedding-phone phone-one" src="https://www.linkmarry.com/home/section6-phone1.webp" width="420" height="840"
          alt="링크메리 모바일 청첩장 디자인" loading="lazy" decoding="async" />
        <img className="wedding-phone phone-two" src="https://www.linkmarry.com/home/section6-phone2.webp" width="420" height="840" alt="" loading="lazy" decoding="async" />
        <span className="art-caption">Linkmarry</span>
      </div>;
    case "highland":
      return <div className="project-art art-highland">
        <img className="highland-photo" src={assetPath("/showcase/highland-private-lounge.webp")} width="1536" height="1024" alt="" loading="lazy" decoding="async" />
        <span className="highland-shade" aria-hidden="true" /><span className="art-label">PRIVATE SOCIAL</span>
        <img className="highland-symbol" src={assetPath("/showcase/highland-monogram.svg")} width="130" height="130" alt="하이랜드 모노그램" loading="lazy" />
        <span className="highland-art-title">A meaningful<br /><em>connection.</em></span><span className="art-caption">HIGHLAND</span>
      </div>;
    case "mimo":
      return <div className="project-art art-mimo">
        <span className="art-label">BETTER, TOGETHER</span><span className="mimo-orbit mimo-orbit-one" aria-hidden="true" /><span className="mimo-orbit mimo-orbit-two" aria-hidden="true" />
        <span className="mimo-art-title">mimo<span aria-hidden="true">✳</span></span><span className="art-caption">서로를 알아가는 새로운 경험</span>
      </div>;
    case "commerce":
      return <div className="project-art art-commerce">
        <span className="art-label">CURATED FOR EVERYDAY</span><div className="commerce-shapes" aria-hidden="true"><span /><span /><span /></div>
        <span className="commerce-art-title">Good things.<br /><em>Better days.</em></span><span className="art-caption">SANDA CONNECT</span>
      </div>;
    case "education":
      return <div className="project-art art-education">
        <span className="art-label">KNOWLEDGE INTO PRACTICE</span><div className="education-art-title">Learn.<br />Build.<br /><em>Repeat.</em></div>
        <span className="education-line" aria-hidden="true" /><span className="art-caption">SANDA · EDUCATION</span>
      </div>;
    case "newzip":
    case "media":
    case "damsojeong":
    case "mandeulbom":
    case "routeone":
    case "zipnote":
    case "folvilo":
      return <div className={`project-art art-new-brand art-${item.id}`}>
        <span className="art-label">{item.eyebrow}</span>
        <span className="new-brand-orbit" aria-hidden="true" />
        <strong className="new-brand-title">{item.name}</strong>
        <p className="new-brand-headline">{item.headline}</p>
        <span className="art-caption">{item.shortName}</span>
      </div>;
    default:
      return <div className="project-art art-stay">
        <span className="art-label">SPACE FOR A BETTER DAY</span><span className="stay-arch" aria-hidden="true"><span /></span>
        <span className="stay-art-title">SANDA<br /><em>Stay.</em></span><span className="art-caption">머무는 순간에도 좋은 경험을</span>
      </div>;
  }
}

