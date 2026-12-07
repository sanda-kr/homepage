import { ArrowUpRight } from "lucide-react";
import BrandGlyph from "@/components/BrandGlyph";
import { portfolio } from "@/lib/portfolio";

/** Keep every confirmed destination in the initial HTML, independent of the selected brand tab. */
export default function ServiceDirectory() {
  const services = portfolio.filter(item => item.href);
  return <section className="service-directory" aria-labelledby="service-directory-title">
    <div className="service-directory-heading">
      <h3 id="service-directory-title">서비스 바로가기</h3>
      <p>각 서비스에서 체험과 이용 안내를 확인하세요.</p>
    </div>
    <ul>
      {services.map(item => <li key={item.id}>
        <a href={item.href} target="_blank" rel="noopener noreferrer">
          <BrandGlyph id={item.id} />
          <span><strong>{item.name}</strong><small>{item.summary}</small></span>
          <ArrowUpRight size={20} aria-hidden="true" />
          <span className="sr-only"> (새 창)</span>
        </a>
      </li>)}
    </ul>
  </section>;
}
