"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowIcon } from "@/components/site/Icons";
import { nav } from "@/content/nav";
import { contactHref } from "@/content/topics";

const Header: React.FC = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMobileOpen(false);
      setOpenMenu(null);
    };
    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const close = () => {
    setMobileOpen(false);
    setOpenMenu(null);
  };
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="vx vx-header" ref={headerRef}>
      <a href="#main" className="vx-skip">Skip to content</a>
      <div className="container vx-header__bar">
        <Link href="/" className="vx-header__logo" onClick={close}>
          <img src="/assets/imgs/logo/VX-Logo.png" alt="Virtual Xcellence home" width={148} height={36} />
        </Link>

        <button
          type="button"
          className="vx-header__toggle"
          aria-expanded={mobileOpen}
          aria-controls="site-nav"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>

        <nav id="site-nav" aria-label="Main" className={`vx-nav${mobileOpen ? " is-open" : ""}`}>
          <ul>
            {nav.map((item) => {
              const open = openMenu === item.title;
              const id = `menu-${item.title.toLowerCase().replace(/[^a-z]+/g, "-")}`;
              return (
                <li
                  key={item.title}
                  className={`${open ? "is-open" : ""}${isCurrent(item.href) ? " is-current" : ""}`}
                >
                  {item.children ? (
                    <>
                      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpenMenu(open ? null : item.title)}>
                        {item.title}
                      </button>
                      <div className="vx-menu" id={id}>
                        <ul>
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <Link href={c.href} onClick={close}>
                                <span>{c.title}</span>
                                {c.text && <small>{c.text}</small>}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        {!item.children.some((c) => c.href === item.href) && (
                          <Link href={item.href} className="vx-menu__all" onClick={close}>
                            {item.title === "Our Work" ? "See all our work" : `See all ${item.title.toLowerCase()}`}
                          </Link>
                        )}
                      </div>
                    </>
                  ) : (
                    <Link href={item.href} onClick={close}>{item.title}</Link>
                  )}
                </li>
              );
            })}
          </ul>
          <Link href={contactHref("project")} className="vx-btn vx-btn--primary" onClick={close}>
            Discuss your project
            <span className="vx-btn__icon"><ArrowIcon /></span>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
