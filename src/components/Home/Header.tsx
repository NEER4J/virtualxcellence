"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowIcon } from "@/components/site/Icons";
import { nav } from "@/content/nav";
import { contactHref } from "@/content/topics";
import Photo from "@/components/site/Photo";

const order = (i: number) => ({ "--i": i }) as CSSProperties;
const isDesktop = () => window.matchMedia("(min-width: 1200px)").matches;

const Header: React.FC = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const close = useCallback(() => {
    clearTimeout(timer.current);
    setMobileOpen(false);
    setOpenMenu(null);
  }, []);

  useEffect(close, [pathname, close]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Return focus to the menu button if it was inside the panel being closed.
      const item = (document.activeElement as HTMLElement | null)?.closest(".vx-menu")?.parentElement;
      item?.querySelector("button")?.focus();
      close();
    };
    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [close]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /** Mouse only: open on hover after a short pause, so crossing the bar doesn't flicker. */
  const hover = (e: React.PointerEvent, menu: string | null, wait: number) => {
    if (e.pointerType !== "mouse" || !isDesktop()) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpenMenu(menu), wait);
  };

  const press = (e: React.MouseEvent, menu: string) => {
    clearTimeout(timer.current);
    const pointer = (e.nativeEvent as PointerEvent).pointerType;
    // A mouse click keeps a hovered menu open. Touch and keyboard toggle it.
    const keep = pointer === "mouse" && isDesktop();
    setOpenMenu((current) => (current === menu && !keep ? null : menu));
  };

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="vx vx-header" ref={headerRef} onPointerLeave={(e) => hover(e, null, 180)}>
        <a href="#main" className="vx-skip">Skip to content</a>
        <div className="container vx-header__bar">
          <Link href="/" className="vx-header__logo" onClick={close}>
            <img src="/assets/imgs/logo/VX-Logo.png" alt="Virtual Xcellence home" width={148} height={36} />
          </Link>

          <button type="button" className="vx-header__toggle" aria-expanded={mobileOpen} aria-controls="site-nav" onClick={() => setMobileOpen((v) => !v)}>
            {mobileOpen ? "Close" : "Menu"}
          </button>

          <nav id="site-nav" aria-label="Main" className={`vx-nav${mobileOpen ? " is-open" : ""}`}>
            <ul>
              {nav.map((item) => {
                const open = openMenu === item.title;
                const id = `menu-${item.title.toLowerCase().replace(/[^a-z]+/g, "-")}`;
                const state = `${open ? "is-open" : ""}${isCurrent(item.href) ? " is-current" : ""}`;
                if (!item.children) {
                  return (
                    <li key={item.title} className={state} onPointerEnter={(e) => hover(e, null, 90)}>
                      <Link href={item.href} onClick={close}>{item.title}</Link>
                    </li>
                  );
                }
                return (
                  <li key={item.title} className={state} onPointerEnter={(e) => hover(e, item.title, 90)}>
                    <button type="button" aria-expanded={open} aria-controls={id} onClick={(e) => press(e, item.title)}>
                      {item.title}
                    </button>
                    <div className="vx-menu" id={id}>
                      <div className="vx-menu__in">
                        <div className="vx-menu__lead" style={order(0)}>
                          <p>{item.title}</p>
                          <span>{item.intro}</span>
                          <Link href={item.href} className="vx-menu__all" onClick={close}>
                            {item.allLabel}<ArrowIcon />
                          </Link>
                        </div>
                        <ul>
                          {item.children.map((c, i) => (
                            <li key={c.href} style={order(i + 1)}>
                              <Link href={c.href} onClick={close}>
                                <span>{c.title}<ArrowIcon /></span>
                                {c.text && <small>{c.text}</small>}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        {item.feature && (
                          <Link href={item.feature.href} className="vx-menu__card" style={order(3)} onClick={close}>
                            <Photo src={item.feature.image} sizes="400px" />
                            <span>{item.feature.text}</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <Link href={contactHref("project")} className="vx-btn vx-btn--primary" onClick={close}>Discuss your project</Link>
          </nav>
        </div>
      </header>
      <div className={`vx-scrim${openMenu && !mobileOpen ? " is-on" : ""}`} aria-hidden="true" />
    </>
  );
};

export default Header;
