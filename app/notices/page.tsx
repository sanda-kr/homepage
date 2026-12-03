import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "전자공고 | SANDA", description: "SANDA의 공식 공고 및 공시 안내", alternates: { canonical: "/notices" } };
type Notice = { id: string; date: string; title: string; body: string };
const notices: Notice[] = [];
export default function Notices() {
  return <main style={{minHeight:"100vh",background:"#f8f8f5",color:"#171a19",padding:"0 24px 80px"}}>
    <div style={{maxWidth:1000,margin:"0 auto"}}>
      <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"30px 0",borderBottom:"1px solid #dcded9"}}>
        <Link href="/" style={{fontSize:27,fontWeight:900,letterSpacing:"-1.5px",color:"inherit"}}>SANDA.</Link>
        <Link href="/" style={{color:"inherit",fontSize:14}}>홈으로 돌아가기 ↗</Link>
      </header>
      <section style={{padding:"85px 0 48px"}}>
        <p style={{fontSize:12,letterSpacing:"2px",fontWeight:700,color:"#527467"}}>CORPORATE NOTICES</p>
        <h1 style={{fontSize:"clamp(40px,7vw,68px)",letterSpacing:"-3px",margin:"15px 0"}}>전자공고</h1>
        <p style={{fontSize:17,color:"#535954",lineHeight:1.8}}>SANDA의 공식 공고를 확인하실 수 있습니다.</p>
      </section>
      <section aria-label="전자공고 목록" style={{borderTop:"2px solid #242824"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 110px",padding:"17px 0",borderBottom:"1px solid #dcded9",fontSize:14,fontWeight:700}}><span>공고 제목</span><span style={{textAlign:"right"}}>게시일</span></div>
        {notices.length === 0 ? <p style={{textAlign:"center",padding:"65px 0",color:"#656b65",borderBottom:"1px solid #dcded9"}}>등록된 공고가 없습니다.</p> : notices.map(n=><details key={n.id} style={{borderBottom:"1px solid #dcded9",padding:"20px 0"}}><summary style={{cursor:"pointer",fontWeight:600}}>{n.title} <time dateTime={n.date} style={{float:"right",fontSize:13,fontWeight:400}}>{n.date}</time></summary><p style={{whiteSpace:"pre-wrap",lineHeight:1.8,padding:"20px 0"}}>{n.body}</p></details>)}
      </section>
      <footer style={{marginTop:70,fontSize:13,color:"#656b65"}}>© {new Date().getFullYear()} SANDA. All rights reserved.</footer>
    </div>
  </main>;
}
