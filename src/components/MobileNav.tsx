"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#vi-sao-can-website", label: "Nỗi đau" },
  { href: "#dich-vu", label: "Dịch vụ" },
  { href: "#nganh-nghe", label: "Ngành nghề" },
  { href: "#quy-trinh", label: "Quy trình" },
  { href: "#bang-gia", label: "Chi phí" },
  { href: "#du-an", label: "Minh họa" },
  { href: "#cau-hoi", label: "Câu hỏi" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="mobile-nav relative md:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        aria-controls="mobile-nav-panel"
        aria-expanded={open}
        aria-label={open ? "Đóng điều hướng" : "Mở điều hướng"}
        onClick={() => setOpen((current) => !current)}
        className="mobile-menu-button grid h-11 w-11 place-items-center"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>
      {open && (
        <nav
          id="mobile-nav-panel"
          aria-label="Điều hướng trên thiết bị di động"
          className="mobile-nav-panel absolute right-0 top-[calc(100%+10px)] z-50 grid min-w-52 gap-1 p-2"
        >
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}
