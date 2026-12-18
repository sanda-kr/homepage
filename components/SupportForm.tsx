"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL, SUPPORT_ENDPOINT } from "@/lib/site";
import { reportKinds, type SupportApp } from "@/lib/support";

type Status = { state: "idle" } | { state: "sending" } | { state: "done"; id: string } | { state: "error"; message: string };

const LIMITS = { summary: 120, details: 2000, steps: 1500, version: 40, device: 80 };
const ERRORS: Record<string, string> = {
  rate_limited: "짧은 시간에 신고가 많이 들어왔어요. 10분 뒤 다시 보내 주세요.",
  missing_summary: "제목을 두 글자 이상 적어 주세요.",
  missing_details: "내용을 다섯 글자 이상 적어 주세요.",
  delivery_failed: "지금 담당 채널로 전달하지 못했어요. 잠시 뒤 다시 보내거나 이메일로 알려 주세요.",
};

export default function SupportForm({ apps }: { apps: SupportApp[] }) {
  const [app, setApp] = useState("");
  const [kind, setKind] = useState("bug");
  const [fields, setFields] = useState({ summary: "", details: "", steps: "", version: "", device: "" });
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const startedAt = useRef(Date.now());
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const a = q.get("app");
    if (a && apps.some(x => x.slug === a)) setApp(a);
    const k = q.get("kind");
    if (k && reportKinds.some(x => x.value === k)) setKind(k);
    const v = q.get("version");
    if (v) setFields(f => ({ ...f, version: v.slice(0, LIMITS.version) }));
  }, [apps]);

  useEffect(() => { if (status.state === "done" || status.state === "error") result.current?.focus(); }, [status]);

  const set = (key: keyof typeof fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFields(f => ({ ...f, [key]: e.target.value }));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.state === "sending") return;
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    setStatus({ state: "sending" });
    try {
      const res = await fetch(SUPPORT_ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ app, kind, ...fields, steps: kind === "bug" ? fields.steps : "",
          website: (form.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "", startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok && typeof data.id === "string") {
        setStatus({ state: "done", id: data.id });
        setFields({ summary: "", details: "", steps: "", version: "", device: "" });
        startedAt.current = Date.now();
      } else {
        setStatus({ state: "error", message: ERRORS[data.error] ?? "보내지 못했어요. 입력한 내용을 확인한 뒤 다시 보내 주세요." });
      }
    } catch {
      setStatus({ state: "error", message: "인터넷 연결을 확인한 뒤 다시 보내 주세요. 계속 안 되면 이메일로 알려 주세요." });
    }
  }

  const sending = status.state === "sending";
  const appName = apps.find(a => a.slug === app)?.name ?? "";
  const mail = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent((appName ? appName + " " : "") + "문의");

  return <form className="support-form" onSubmit={submit} aria-describedby="support-form-note">
    <div className="support-field">
      <label htmlFor="support-app">어떤 앱인가요?</label>
      <select id="support-app" value={app} onChange={e => setApp(e.target.value)} required>
        <option value="" disabled>앱을 골라 주세요</option>
        {apps.map(a => <option key={a.slug} value={a.slug}>{a.name}</option>)}
      </select>
    </div>

    <fieldset className="support-kinds">
      <legend>무엇을 알려 주시겠어요?</legend>
      {reportKinds.map(k => <label key={k.value} className={kind === k.value ? "is-selected" : undefined}>
        <input type="radio" name="kind" value={k.value} checked={kind === k.value} onChange={() => setKind(k.value)} />
        <span><strong>{k.label}</strong><small>{k.hint}</small></span>
      </label>)}
    </fieldset>

    <div className="support-field">
      <label htmlFor="support-summary">제목</label>
      <input id="support-summary" value={fields.summary} onChange={set("summary")} required minLength={2} maxLength={LIMITS.summary}
        placeholder={kind === "bug" ? "예: 알람을 켰는데 울리지 않아요" : "한 줄로 적어 주세요"} />
    </div>

    <div className="support-field">
      <label htmlFor="support-details">내용</label>
      <textarea id="support-details" value={fields.details} onChange={set("details")} required minLength={5} maxLength={LIMITS.details} rows={6}
        aria-describedby="support-details-count" placeholder={kind === "bug" ? "어떤 일이 있었고, 원래는 어떻게 되어야 했는지 적어 주세요." : "자유롭게 적어 주세요."} />
      <span id="support-details-count" className="support-count">{fields.details.length.toLocaleString("ko-KR")} / {LIMITS.details.toLocaleString("ko-KR")}자</span>
    </div>

    {kind === "bug" && <div className="support-field">
      <label htmlFor="support-steps">다시 일어나게 하는 방법 <span className="support-optional">선택</span></label>
      <textarea id="support-steps" value={fields.steps} onChange={set("steps")} maxLength={LIMITS.steps} rows={4}
        placeholder={"1. 알람 화면에서 오전 7시 알람을 추가해요\n2. 화면을 끄고 기다려요"} />
    </div>}

    <div className="support-row">
      <div className="support-field">
        <label htmlFor="support-version">앱 버전 <span className="support-optional">선택</span></label>
        <input id="support-version" value={fields.version} onChange={set("version")} maxLength={LIMITS.version} placeholder="예: 1.0.0" inputMode="text" aria-describedby="support-version-hint" />
        <span id="support-version-hint" className="support-hint">모르면 비워 두셔도 돼요.</span>
      </div>
      <div className="support-field">
        <label htmlFor="support-device">기기와 OS <span className="support-optional">선택</span></label>
        <input id="support-device" value={fields.device} onChange={set("device")} maxLength={LIMITS.device} placeholder="예: Galaxy S24, Android 15" />
      </div>
    </div>

    <div className="support-trap" aria-hidden="true">
      <label htmlFor="support-website">웹사이트</label>
      <input id="support-website" name="website" tabIndex={-1} autoComplete="off" />
    </div>

    <p id="support-form-note" className="support-note">이름, 이메일, 전화번호, 계좌번호 같은 개인정보는 적지 마세요. 이메일·전화번호 형태의 글자는 보내기 전에 자동으로 가립니다.</p>

    <button type="submit" className="support-submit" disabled={sending} aria-disabled={sending}>{sending ? "보내는 중…" : "보내기"}</button>

    <div ref={result} tabIndex={-1} aria-live="polite" className="support-result">
      {status.state === "done" && <div className="support-done" role="status">
        <strong>잘 받았어요. 접수번호 <span className="support-id">{status.id}</span></strong>
        <p>담당자에게 바로 전달됐어요. 답변이 필요하면 이 접수번호와 함께 <a href={mail}>{CONTACT_EMAIL}</a>로 메일을 보내 주세요.</p>
      </div>}
      {status.state === "error" && <div className="support-error" role="alert">
        <strong>{status.message}</strong>
        <p>급하면 <a href={mail}>{CONTACT_EMAIL}</a>로 알려 주세요. 적은 내용은 그대로 남아 있어요.</p>
      </div>}
    </div>
  </form>;
}
