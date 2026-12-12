"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import styled from "styled-components";
import { routes } from "@/content/site";
import { alternatePath } from "@/i18n";
import { useI18n } from "@/i18n/I18nProvider";
import { Logo } from "./Logo";
import { ButtonLink, SHINE_ON_LIGHT, shine } from "./ui";

export type NavKey = "home" | "services" | "stories" | "team" | "about" | "book";

const compactNavigation = "@media (max-width: 1000px)";

const Header = styled.header`
  border-top: 3px solid ${({ theme }) => theme.colors.accent};
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};
  background: ${({ theme }) => theme.colors.page};
  ${compactNavigation} {
    position: sticky;
    top: 0;
    z-index: 10;
  }
`;

const Nav = styled.nav`
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
  padding: 18px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  ${compactNavigation} {
    flex-wrap: wrap;
    padding: 12px 20px;
    > a:first-child { flex: 1 1 0; min-width: 0; }
  }
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  order: 2;
  ${compactNavigation} {
    margin-left: auto;
  }
`;

const Links = styled.div<{ $open: boolean }>`
  display: flex;
  align-items: center;
  gap: clamp(16px, 2vw, 28px);
  font-size: 15px;
  font-weight: 500;
  order: 1;
  margin-left: auto;

  ${compactNavigation} {
    order: 3;
    margin-left: 0;
    display: ${({ $open }) => ($open ? "flex" : "none")};
    flex-basis: 100%;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding-top: 8px;
    > a:not(:last-child) {
      padding: 14px 0;
      border-bottom: 1px solid ${({ theme }) => theme.colors.lineSoft};
    }
    > a:last-child { margin-top: 16px; }
  }
`;

const NavLink = styled(Link)<{ $current?: boolean }>`
  text-decoration: none;
  color: ${({ theme, $current }) => ($current ? theme.colors.accent : theme.colors.inkSoft)};
  ${({ $current, theme }) => $current && `border-bottom: 1px solid ${theme.colors.accent}; padding-bottom: 3px;`}
`;

const LangSwitch = styled.a`
  ${shine}
  --shine: ${SHINE_ON_LIGHT};
  min-width: 44px;
  min-height: 44px;
  padding: 0 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  color: ${({ theme }) => theme.colors.accent};
  &:hover { background: ${({ theme }) => theme.colors.parchment}; }
`;

const MenuButton = styled.button`
  ${shine}
  --shine: ${SHINE_ON_LIGHT};
  display: none;
  width: 44px;
  height: 44px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.paper};
  align-items: center;
  justify-content: center;
  cursor: pointer;
  ${compactNavigation} {
    display: flex;
  }
`;

export function SiteHeader({ current, languageQuery = "" }: { current: NavKey; languageQuery?: string }) {
  const [open, setOpen] = useState(false);
  const { t, href, locale } = useI18n();
  const pathname = usePathname() ?? "/";
  const other = locale === "en" ? "zh" : "en";

  const links: { key: NavKey; path: string; label: string }[] = [
    { key: "services", path: routes.services, label: t.nav.services },
    { key: "stories", path: routes.stories, label: t.nav.stories },
    { key: "team", path: routes.team, label: t.nav.team },
    { key: "about", path: routes.about, label: t.nav.about },
    { key: "book", path: routes.book, label: t.nav.book },
  ];

  return (
    <Header>
      <Nav aria-label="Main">
        <Logo />
        <Right>
          {/* Plain <a>: each language has its own root layout, so switching is a full page load. */}
          <LangSwitch
            href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${alternatePath(pathname, other)}${languageQuery}`}
            hrefLang={other === "zh" ? "zh-CN" : "en"}
            lang={other === "zh" ? "zh-CN" : "en"}
            aria-label={t.nav.switchAria}
          >
            {t.nav.switchLabel}
          </LangSwitch>
          <MenuButton
            type="button"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="main-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {open ? (
                <path d="M5 5l10 10M15 5 5 15" stroke="#482524" strokeWidth="1.6" strokeLinecap="round" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" stroke="#482524" strokeWidth="1.6" strokeLinecap="round" />
              )}
            </svg>
          </MenuButton>
        </Right>
        <Links id="main-menu" $open={open}>
          {links.map((l) => {
            const isCurrent = l.key === current;
            const isExactPage = pathname.replace(/\/$/, "") === href(l.path).replace(/\/$/, "");
            return (
              <NavLink
                key={l.key}
                href={href(l.path)}
                $current={isCurrent}
                aria-current={isCurrent ? (isExactPage ? "page" : "location") : undefined}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            );
          })}
          <ButtonLink href={href(routes.roadmap)} style={{ padding: "12px 20px", fontSize: 15 }} onClick={() => setOpen(false)}>
            {t.nav.roadmap}
          </ButtonLink>
        </Links>
      </Nav>
    </Header>
  );
}
