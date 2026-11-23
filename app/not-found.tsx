import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return <main className="not-found-view">
    <div className="not-found-inner"><span>404 / SANDA</span><h1>아직 이곳에는<br/>이야기가 없습니다.</h1>
      <p>주소를 다시 확인하거나 SANDA의 다른 사업을 만나보세요.</p>
      <Link href="/"><ArrowLeft size={18}/> 홈페이지로 돌아가기</Link>
    </div>
  </main>;
}
