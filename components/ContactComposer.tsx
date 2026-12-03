"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Handshake, MessageSquare, Package, Presentation } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/site";

const topics = [
  { label: "사업 제휴", icon: Handshake, description: "협업하고 싶은 사업이나 서비스, 제안 배경과 함께할 내용을 알려주세요." },
  { label: "상품 공급·유통", icon: Package, description: "상품 소개와 유통 방식, 공급 조건 등 검토에 필요한 내용을 함께 보내주세요." },
  { label: "교육·콘텐츠", icon: Presentation, description: "교육 주제와 콘텐츠 유형, 대상과 협업 범위를 알려주세요." },
  { label: "기타 문의", icon: MessageSquare, description: "문의 내용과 회신받을 연락처를 남겨주시면 내용을 확인하겠습니다." },
];

export default function ContactComposer() {
  const [selected, setSelected] = useState(0);
  const [copyStatus, setCopyStatus] = useState("");
  const topic = topics[selected];
  const subject = encodeURIComponent(`[SANDA INC] ${topic.label} 문의`);
  const body = encodeURIComponent("안녕하세요. SANDA INC 담당자님.\n\n회사 / 이름: \n회신 연락처: \n\n제안 또는 문의 내용:\n\n");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopyStatus("이메일 주소를 복사했습니다.");
    } catch {
      setCopyStatus("주소를 선택해 직접 복사해 주세요: " + CONTACT_EMAIL);
    }
  }

  return <div className="contact-composer">
    <h3>어떤 이야기를 나누고 싶으신가요?</h3>
    <p>문의 분야를 선택하면 이메일 제목에 반영됩니다.</p>
    <div className="contact-topics" role="group" aria-label="문의 분야 선택">
      {topics.map(({ label, icon: Icon }, index) => <button type="button" key={label} aria-pressed={selected === index} onClick={() => setSelected(index)}>
        <Icon size={19} aria-hidden="true" />{label}
      </button>)}
    </div>
    <div className="contact-topic-hint" aria-live="polite">{topic.description}</div>
    <div className="contact-composer-actions">
      <a className="button button-dark" href={`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`}>이메일로 문의하기 <ArrowUpRight size={19} aria-hidden="true" /></a>
      <button className="copy-button" type="button" onClick={copyEmail}>{copyStatus.startsWith("이메일") ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}주소 복사</button>
    </div>
    <p className="email-hint">이메일 앱이 열립니다. 연결된 앱이 없다면 주소를 복사해 사용하시는 메일 서비스에서 보내주세요.</p>
    <p className="copy-status" role="status">{copyStatus}</p>
  </div>;
}
