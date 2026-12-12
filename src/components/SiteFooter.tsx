"use client";

import Link from "next/link";
import styled from "styled-components";
import { contact, routes } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";
import { Logo } from "./Logo";

const Footer = styled.footer`
  border-top: 1px solid ${({ theme }) => theme.colors.line};
  background: ${({ theme }) => theme.colors.parchment};
`;

const Inner = styled.div`
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
  padding: 56px 24px 40px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 48px;
  ${({ theme }) => theme.mobile} {
    padding: 36px 20px 24px;
    gap: 24px;
  }
`;

const Brand = styled.div`
  flex: 1 1 320px;
  max-width: 360px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  p { margin: 0; font-size: 14px; color: ${({ theme }) => theme.colors.muted}; line-height: 1.65; }
`;

const Columns = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 64px;
  font-size: 14px;
  ${({ theme }) => theme.mobile} {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
    width: 100%;
  }
`;

const Col = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  a, span:not(:first-child) { text-decoration: none; color: ${({ theme }) => theme.colors.ink}; overflow-wrap: anywhere; }
  a:hover { text-decoration: underline; }
  span:first-child {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.16em;
    color: ${({ theme }) => theme.colors.brown};
  }
`;

const Bottom = styled.div`
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
  padding: 0 24px;
  > div {
    border-top: 1px solid ${({ theme }) => theme.colors.line};
    padding: 20px 0 32px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 12px;
    font-size: 13px;
    color: ${({ theme }) => theme.colors.muted};
  }
  a { color: ${({ theme }) => theme.colors.muted}; }
  ${({ theme }) => theme.mobile} {
    padding: 0 20px;
  }
`;

export function SiteFooter() {
  const { t, href } = useI18n();
  return (
    <Footer>
      <Inner>
        <Brand>
          <Logo small />
          <p>{t.footer.tagline}</p>
        </Brand>
        <Columns>
          <Col>
            <span>{t.footer.explore}</span>
            <Link href={href(routes.home)}>{t.footer.home}</Link>
            <Link href={href(routes.services)}>{t.nav.services}</Link>
            <Link href={href(routes.stories)}>{t.nav.stories}</Link>
            <Link href={href(routes.team)}>{t.nav.team}</Link>
            <Link href={href(routes.about)}>{t.nav.about}</Link>
          </Col>
          <Col>
            <span>{t.footer.contact}</span>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <span>
              {t.footer.wechat}: {contact.wechat}
            </span>
            <Link href={href(routes.roadmap)}>{t.nav.roadmap}</Link>
            <Link href={href(routes.book)}>{t.nav.book}</Link>
          </Col>
        </Columns>
      </Inner>
      <Bottom>
        <div>
          <span>
            © {new Date().getFullYear()} {t.footer.rights}
          </span>
          {/* TODO: point at a real terms & privacy page */}
          <a href="#terms">{t.footer.terms}</a>
        </div>
      </Bottom>
    </Footer>
  );
}
