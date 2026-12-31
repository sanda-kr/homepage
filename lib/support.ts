import { mobileApps } from "@/lib/mobile-apps";
import { policyApps } from "@/lib/app-policies";
import { policies } from "@/lib/app-policy-registry";
import { showcase } from "@/lib/app-showcase";

export type SupportApp = { slug: string; name: string; pages: boolean };

/** 고객센터에서 고를 수 있는 앱. 중계 서버(sanda-support lib/core.js APPS)와 slug가 같아야 한다. */
export const supportApps: SupportApp[] = (() => {
  const list: SupportApp[] = [];
  const add = (slug: string, name: string, pages: boolean) => { if (!list.some(a => a.slug === slug)) list.push({ slug, name, pages }); };
  mobileApps.forEach(a => add(a.slug, a.name, true));
  policyApps.forEach(a => add(a.slug, a.name, true));
  policies.forEach(a => add(a.slug, a.name[0], a.slug !== "highland"));
  showcase.forEach(a => add(a.slug, a.name[0], false));
  add("homepage", "산다 홈페이지", false);
  add("other", "기타", false);
  return list;
})();

export const reportKinds = [
  { value: "bug", label: "버그·오류", hint: "앱이 멈추거나, 화면이 이상하거나, 기능이 동작하지 않아요." },
  { value: "question", label: "사용 문의", hint: "기능을 어떻게 쓰는지 궁금해요." },
  { value: "idea", label: "기능 제안", hint: "이런 기능이 있으면 좋겠어요." },
  { value: "other", label: "기타 의견", hint: "그 밖에 전하고 싶은 이야기가 있어요." },
] as const;
