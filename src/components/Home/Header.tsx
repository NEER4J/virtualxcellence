"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Link from "@/i18n/Link";
import { usePathname } from "next/navigation";
import { ArrowIcon } from "@/components/site/Icons";
import Photo from "@/components/site/Photo";
import type { NavItem } from "@/content/en/nav";
import { useUi } from "@/i18n/client";
import { splitPath } from "@/i18n/config";
import Versions from "@/components/site/Versions";
import { contactHref } from "@/content/topics";

const order = (i: number) => ({ "--i": i }) as CSSProperties;
const isDesktop = () => window.matchMedia("(min-width: 1200px)").matches;
const useBrowserLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Pauses in milliseconds. Long enough to ignore a pointer passing by, short enough to feel immediate. */
const OPEN = 70, SWITCH = 30, SWITCH_ON_THE_WAY_DOWN = 280, CLOSE = 220;

/**
 * On computers all menus share one panel: its background glides to the height of the open menu
 * while the contents cross-fade sideways. On phones each menu opens in place as a list.
 */
const Header = ({ nav }: { nav: NavItem[] }) => {
  const pathname = splitPath(usePathname()).path;
  const ui = useUi();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  /** True while moving from one open menu to another, so contents slide sideways instead of dropping in. */
  const [switching, setSwitching] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const current = useRef<number | null>(null);
  const openedAt = useRef(0);
  const pointer = useRef({ x: 0, y: 0, dx: 0, dy: 0 });

  const show = useCallback((menu: number | null) => {
    clearTimeout(timer.current);
    if (menu === current.current) return;
    setSwitching(menu !== null && current.current !== null);
    if (menu !== null) openedAt.current = Date.now();
    current.current = menu;
    setOpenMenu(menu);
  }, []);

  const close = useCallback(() => {
    setMobileOpen(false);
    show(null);
  }, [show]);

  useEffect(close, [pathname, close]);

  // Sizes the shared panel and the line under the open tab.
  useBrowserLayout(() => {
    const header = headerRef.current;
    if (!header) return;
    const measure = () => {
      if (openMenu === null || !isDesktop()) return header.style.setProperty("--mega", "0");
      const item = header.querySelectorAll<HTMLElement>(".vx-nav > ul > li")[openMenu];
      const panel = item?.querySelector<HTMLElement>(".vx-menu"), tab = item?.querySelector<HTMLElement>("button");
      if (!panel || !tab) return;
      header.style.setProperty("--mega", String(panel.offsetHeight / 1000));
      header.style.setProperty("--tab-x", `${item.offsetLeft + 14}px`);
      header.style.setProperty("--tab-w", String((tab.offsetWidth - 28) / 100));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [openMenu]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Return focus to the menu button if it was inside the panel being closed.
      const item = (document.activeElement as HTMLElement | null)?.closest(".vx-menu")?.parentElement;
      item?.querySelector("button")?.focus();
      close();
    };
    const outside = (e: Event) => {
      if (!headerRef.current?.contains(e.target as Node)) show(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", outside);
    document.addEventListener("focusin", outside);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [close, show]);

  // Scrolling the page is a sign that someone is done with the menu.
  useEffect(() => {
    if (openMenu === null || !isDesktop()) return;
    const from = window.scrollY;
    const onScroll = () => { if (Math.abs(window.scrollY - from) > 60) show(null); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [openMenu, show]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const track = (e: React.PointerEvent) => {
    const p = pointer.current;
    p.dx = p.dx * 0.6 + (e.clientX - p.x) * 0.4;
    p.dy = p.dy * 0.6 + (e.clientY - p.y) * 0.4;
    p.x = e.clientX;
    p.y = e.clientY;
  };

  const hover = (e: React.PointerEvent, menu: number | null, wait: number) => {
    if (e.pointerType !== "mouse" || !isDesktop()) return;
    clearTimeout(timer.current);
    if (menu !== current.current) timer.current = setTimeout(() => show(menu), wait);
  };

  /** Heading down towards the open menu often brushes the next tab. That shouldn't switch menus. */
  const enterTab = (e: React.PointerEvent, menu: number | null) => {
    const { dx, dy } = pointer.current;
    const headingDown = dy > 0.6 && dy > Math.abs(dx) * 0.35;
    hover(e, menu, current.current === null ? OPEN : headingDown ? SWITCH_ON_THE_WAY_DOWN : SWITCH);
  };

  const press = (e: React.MouseEvent, menu: number) => {
    const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse" && isDesktop();
    // The hover that comes with a click has just opened it, so the click shouldn't close it again.
    const justOpened = mouse && Date.now() - openedAt.current < 450;
    show(current.current === menu && !justOpened ? null : menu);
  };

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={`vx vx-header${openMenu !== null ? " has-menu" : ""}${switching ? " is-switching" : ""}`}
        ref={headerRef}
        onPointerMove={track}
        onPointerEnter={(e) => { if (current.current !== null) hover(e, current.current, 0); }}
        onPointerLeave={(e) => hover(e, null, CLOSE)}
      >
        <a href="#main" className="vx-skip">{ui.skip}</a>
        <div className="vx-mega" aria-hidden="true" />
        <div className="container vx-header__bar">
          <Link href="/" className="vx-header__logo" onClick={close}>
            <img src="/assets/imgs/logo/VX-Logo.png" alt={ui.logoHome} width={148} height={36} />
          </Link>

          <Versions className="is-bar" />
          <button type="button" className="vx-header__toggle" aria-expanded={mobileOpen} aria-controls="site-nav" onClick={() => setMobileOpen((v) => !v)}>
            {mobileOpen ? ui.close : ui.menu}
          </button>

          <nav id="site-nav" aria-label={ui.mainNav} className={`vx-nav${mobileOpen ? " is-open" : ""}`}>
            <ul>
              {nav.map((item, n) => {
                const open = openMenu === n;
                const id = `menu-${item.href.slice(1)}`;
                const side = openMenu === null || open ? "" : n < openMenu ? " is-before" : " is-after";
                const state = `${open ? "is-open" : ""}${side}${isCurrent(item.href) ? " is-current" : ""}`.trim();
                if (!item.children) {
                  return (
                    <li key={item.title} className={state} onPointerEnter={(e) => enterTab(e, null)}>
                      <Link href={item.href} onClick={close}>{item.title}</Link>
                    </li>
                  );
                }
                return (
                  <li key={item.title} className={state} onPointerEnter={(e) => enterTab(e, n)}>
                    <button type="button" aria-expanded={open} aria-controls={id} onClick={(e) => press(e, n)}>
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
                            <li key={c.href} style={order(Math.floor(i / 2) + 1)}>
                              <Link href={c.href} onClick={close}>
                                <span>{c.title}<ArrowIcon /></span>
                                {c.text && <small>{c.text}</small>}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        {item.feature && (
                          <Link href={item.feature.href} className="vx-menu__card" style={order(2)} onClick={close}>
                            <Photo src={item.feature.image} sizes="360px" />
                            <span>{item.feature.text}</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <span className="vx-nav__line" aria-hidden="true" />
            <Versions />
            <Link href={contactHref("project")} className="vx-btn vx-btn--primary" onClick={close}>{ui.discuss}</Link>
          </nav>
        </div>
      </header>
      <div className={`vx-scrim${openMenu !== null && !mobileOpen ? " is-on" : ""}`} aria-hidden="true" />
    </>
  );
};

export default Header;
