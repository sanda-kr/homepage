"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { href: "/about/", label: "회사소개" },
  { href: "/business/", label: "사업영역" },
  { href: "/#brands", label: "브랜드" },
  { href: "/apps/", label: "모바일 앱" },
  { href: "/support/", label: "고객센터" },
  { href: "/notices/", label: "전자공고" },
  { href: "/contact/", label: "문의" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstNavLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (open) firstNavLink.current?.focus();
  }, [open]);

  return <>
    <a className="skip-link" href="#main-content">본문으로 바로가기</a>
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <div className="shell header-inner">
        <Link href="/" className="wordmark" aria-label="SANDA INC 홈" onClick={() => setOpen(false)}>
          SANDA<span className="wordmark-accent" aria-hidden="true" /><span className="wordmark-inc">INC</span>
        </Link>
        <nav id="primary-navigation" className={`main-nav${open ? " is-open" : ""}`} aria-label="주 메뉴">
          {navigation.map(({ href, label }, index) => <Link key={href} href={href} ref={index === 0 ? firstNavLink : undefined}
            aria-current={pathname.replace(/\/$/, "") === href.replace(/\/$/, "") ? "page" : undefined}
            onClick={() => setOpen(false)}>{label}</Link>)}
        </nav>
        <Link className="header-contact" href="/contact/">제휴 문의 <ArrowUpRight size={17} aria-hidden="true" /></Link>
        <button ref={menuButton} type="button" className="menu-toggle" aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-controls="primary-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={25} aria-hidden="true" /> : <Menu size={25} aria-hidden="true" />}
        </button>
      </div>
    </header>
  </>;
}
