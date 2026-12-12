"use client";

import type { ReactNode } from "react";
import styled from "styled-components";
import { contact, routes } from "@/content/site";
import { fill } from "@/i18n";
import { useI18n } from "@/i18n/I18nProvider";
import { ButtonLink, ButtonRow, Container, Eyebrow, H1, H2, Lead, Stack } from "./ui";

/* ---------- Inner-page hero (Stories / Team / Book) ---------- */

const HeroBand = styled.section`
  background: ${({ theme }) => theme.colors.parchment};
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};
`;

const HeroInner = styled(Container)<{ $compact?: boolean }>`
  padding-top: ${({ $compact }) => ($compact ? 80 : 96)}px;
  padding-bottom: ${({ $compact }) => ($compact ? 64 : 72)}px;
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
  align-items: flex-end;
  justify-content: space-between;
  ${({ theme }) => theme.mobile} {
    padding-top: 36px;
    padding-bottom: 28px;
    gap: 24px;
  }
`;

const HeroText = styled(Stack)`
  flex: 1 1 560px;
  min-width: 0;
`;

const HeroAside = styled.div<{ $basis: number }>`
  flex: 0 1 ${({ $basis }) => $basis}px;
  ${({ theme }) => theme.mobile} {
    flex-basis: 100%;
  }
`;

export function PageHero({
  eyebrow,
  title,
  lead,
  aside,
  asideBasis = 420,
  compact,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  aside?: ReactNode;
  asideBasis?: number;
  compact?: boolean;
}) {
  return (
    <HeroBand>
      <HeroInner $compact={compact}>
        <HeroText $gap={22}>
          {eyebrow && <Eyebrow color="#482524">{eyebrow}</Eyebrow>}
          <H1>{title}</H1>
          {lead && <Lead $max={580}>{lead}</Lead>}
        </HeroText>
        {aside && <HeroAside $basis={asideBasis}>{aside}</HeroAside>}
      </HeroInner>
    </HeroBand>
  );
}

/* ---------- Section heading ---------- */

export function SectionHeading({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <Stack $gap={12}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <H2>{title}</H2>
      {lead && <Lead>{lead}</Lead>}
    </Stack>
  );
}

/* ---------- Numbered steps: columns on desktop, rows on mobile ---------- */

const StepsGrid = styled.ol<{ $min: number }>`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${({ $min }) => $min}px, 1fr));
  gap: 24px;

  li {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding-top: 22px;
    border-top: 1px solid ${({ theme }) => theme.colors.line};
  }
  li::before {
    content: "";
    position: absolute;
    top: -1px;
    left: 0;
    width: 40px;
    height: 1px;
    background: ${({ theme }) => theme.colors.accent};
  }
  .num { font-size: 12px; font-weight: 600; letter-spacing: 0.16em; color: ${({ theme }) => theme.colors.brown}; }
  .num .short { display: none; }
  h3 { margin: 0; font-size: 20px; font-weight: 600; }
  p { margin: 0; color: ${({ theme }) => theme.colors.muted}; line-height: 1.6; }

  ${({ theme }) => theme.mobile} {
    grid-template-columns: 1fr;
    gap: 0;
    li {
      flex-direction: row;
      gap: 14px;
      padding: 16px 0;
    }
    li::before { display: none; }
    .num { flex: 0 0 24px; padding-top: 3px; letter-spacing: 0.12em; }
    .num .full { display: none; }
    .num .short { display: inline; }
    h3 { font-size: 17px; }
    p { font-size: 14px; line-height: 1.55; }
    li > div { display: flex; flex-direction: column; gap: 4px; }
  }
`;

export function Steps({ items, min = 240 }: { items: { title: string; body: string }[]; min?: number }) {
  const { t } = useI18n();
  return (
    <StepsGrid $min={min}>
      {items.map((s, i) => (
        <li key={s.title}>
          <span className="num">
            <span className="full">{fill(t.common.step, { n: String(i + 1).padStart(2, "0") })}</span>
            <span className="short">{String(i + 1).padStart(2, "0")}</span>
          </span>
          <div>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </div>
        </li>
      ))}
    </StepsGrid>
  );
}

/* ---------- Oxblood CTA band ---------- */

const CtaWrap = styled(Container)`
  padding-top: 96px;
  padding-bottom: 96px;
  ${({ theme }) => theme.mobile} {
    padding-top: 40px;
    padding-bottom: 48px;
  }
`;

const CtaBox = styled.div`
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.onAccent};
  border-radius: ${({ theme }) => theme.radius.md};
  outline: 1px solid rgba(197, 179, 157, 0.55);
  outline-offset: -12px;
  padding: 64px 48px;
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: center;
  justify-content: space-between;
  > div:first-child { flex: 1 1 480px; }
  p { margin: 0; font-size: 18px; color: ${({ theme }) => theme.colors.onAccentMuted}; }
  .wechat-note { font-size: 14px; line-height: 1.6; }
  .wechat-note strong { color: ${({ theme }) => theme.colors.onAccent}; }
  ${({ theme }) => theme.mobile} {
    padding: 36px 24px;
    outline-offset: -8px;
    > div:first-child { flex-basis: 100%; }
    > div:last-child { width: 100%; }
    p { font-size: 16px; }
  }
`;

export function CtaBanner({ title, body, wechatNote, enquiry = false }: { title: string; body: string; wechatNote?: string; enquiry?: boolean }) {
  const { t, href } = useI18n();
  return (
    <CtaWrap as="section" id="book">
      <CtaBox>
        <Stack $gap={12}>
          <H2>{title}</H2>
          <p>{body}</p>
          {wechatNote && <p className="wechat-note">{wechatNote} <strong>{contact.wechat}</strong></p>}
        </Stack>
        <ButtonRow>
          <ButtonLink href={href(enquiry ? routes.book : routes.roadmap)} $variant="light">
            {enquiry ? t.nav.book : t.nav.roadmap}
          </ButtonLink>
          <ButtonLink href={`${href(routes.book)}#wechat`} $variant="outlineLight">
            {t.common.addWechat}
          </ButtonLink>
        </ButtonRow>
      </CtaBox>
    </CtaWrap>
  );
}
