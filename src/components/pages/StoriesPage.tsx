"use client";

import { useState } from "react";
import styled from "styled-components";
import { useI18n } from "@/i18n/I18nProvider";
import { asset } from "@/lib/asset";
import { CtaBanner, PageHero, SectionHeading } from "../sections";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { Button, Container, SectionDivider, SHINE_ON_DARK, SHINE_ON_LIGHT, shine, Stats } from "../ui";

type Filter = "all" | string;
const PAGE_SIZE = 12;

const Mosaic = styled(Container)`
  padding-top: 72px;
  padding-bottom: 32px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  ${({ theme }) => theme.mobile} {
    padding-top: 36px;
    gap: 20px;
  }
`;

const HeadRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 24px;
`;

const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  ${({ theme }) => theme.mobile} {
    flex-wrap: nowrap;
    overflow-x: auto;
    margin: 0 -20px;
    padding: 0 20px 4px;
  }
`;

const Chip = styled.button<{ $on: boolean }>`
  ${shine}
  --shine: ${({ $on }) => ($on ? SHINE_ON_DARK : SHINE_ON_LIGHT)};
  display: inline-flex;
  gap: 8px;
  align-items: center;
  flex-shrink: 0;
  white-space: nowrap;
  min-height: 44px;
  padding: 11px 18px;
  border-radius: ${({ theme }) => theme.radius.sm};
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid ${({ theme, $on }) => ($on ? theme.colors.accent : theme.colors.line)};
  background: ${({ theme, $on }) => ($on ? theme.colors.accent : "transparent")};
  color: ${({ theme, $on }) => ($on ? theme.colors.onAccent : theme.colors.ink)};
  span { font-weight: 500; opacity: 0.75; }
`;

const Masonry = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 24px 16px;
  ${({ theme }) => theme.mobile} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px 12px;
  }
`;

const Shot = styled.figure`
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  a {
    display: block;
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: ${({ theme }) => theme.radius.sm};
    background: ${({ theme }) => theme.colors.paper};
    padding: 8px;
    text-decoration: none;
    position: relative;
    transform-origin: 50% 50%;
    box-shadow: 0 1px 2px rgba(72, 37, 36, 0);
    /* Slight overshoot on the way up reads as a soft bounce; settles back smoothly. */
    transition:
      transform 520ms cubic-bezier(0.34, 1.56, 0.64, 1),
      box-shadow 520ms cubic-bezier(0.22, 1, 0.36, 1),
      border-color 300ms ease;
    will-change: transform;
  }
  @media (hover: hover) {
    &:hover a,
    a:focus-visible {
      z-index: 1;
      transform: translateY(-6px) scale(1.025);
      border-color: ${({ theme }) => theme.colors.tan};
      box-shadow:
        0 18px 36px -12px rgba(72, 37, 36, 0.28),
        0 6px 12px -6px rgba(72, 37, 36, 0.18);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    a { transition: border-color 200ms ease; }
    &:hover a, a:focus-visible { transform: none; }
  }
  img {
    display: block;
    width: 100%;
    aspect-ratio: 9 / 14;
    object-fit: cover;
    object-position: top;
    background: ${({ theme }) => theme.colors.placeholder};
    border-radius: 2px;
  }
  figcaption { display: flex; flex-direction: column; gap: 3px; }
  .sector { font-size: 11px; font-weight: 600; letter-spacing: 0.16em; color: ${({ theme }) => theme.colors.brown}; text-transform: uppercase; }
  .title { font-size: 14px; font-weight: 600; line-height: 1.4; }
  .outcome { font-size: 13px; color: ${({ theme }) => theme.colors.muted}; }
  ${({ theme }) => theme.mobile} {
    a { padding: 5px; }
    .title { font-size: 12px; }
    .sector { font-size: 10px; }
  }
`;

const SectorGrid = styled(Container)`
  padding-top: 72px;
  padding-bottom: 24px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  > div { padding: 0 32px 40px; display: flex; flex-direction: column; gap: 10px; border-left: 1px solid ${({ theme }) => theme.colors.line}; }
  > div:first-child { padding-left: 0; border-left: 0; }
  > div:last-child { padding-right: 0; }
  .n { font-size: 44px; font-weight: 600; color: ${({ theme }) => theme.colors.accent}; letter-spacing: -0.02em; }
  h3 { margin: 0; font-size: 20px; font-weight: 700; }
  p { margin: 0; font-size: 15px; color: ${({ theme }) => theme.colors.muted}; line-height: 1.6; }
  ${({ theme }) => theme.mobile} {
    padding-top: 36px;
    grid-template-columns: 1fr;
    > div { padding: 20px 0; border-left: 0; border-top: 1px solid ${({ theme }) => theme.colors.line}; }
    > div:first-child { border-top: 0; }
    .n { font-size: 34px; }
  }
`;

export function StoriesPage() {
  const { t } = useI18n();
  const p = t.stories;
  const [filter, setFilter] = useState<Filter>("all");
  const [visible, setVisible] = useState(PAGE_SIZE);

  // Filter chips count the screenshots actually shown; the sector grid below keeps
  // the overall numbers from the content file.
  const countFor = (key: string) => p.items.filter((c) => c.sector === key).length;
  const sectorName = Object.fromEntries(p.sectors.map((s) => [s.key, s.name]));
  const options = [
    { key: "all", name: p.caseStudies.all, count: p.items.length },
    ...p.sectors.map((s) => ({ key: s.key, name: s.name, count: countFor(s.key) })),
  ].filter((o) => o.count > 0);

  const filtered = p.items.filter((c) => filter === "all" || c.sector === filter);
  const shown = filtered.slice(0, visible);

  return (
    <>
      <SiteHeader current="stories" />
      <main>
        <PageHero
          eyebrow={p.hero.eyebrow}
          title={p.hero.title}
          lead={p.hero.lead}
          aside={
            <Stats
              items={[
                { value: "500+", label: p.stats.clients },
                { value: String(p.items.length), label: p.stats.featured },
                { value: String(p.sectors.length), label: p.stats.sectors },
              ]}
            />
          }
        />

        <Mosaic as="section" id="stories">
          <HeadRow>
            <SectionHeading eyebrow={p.caseStudies.eyebrow} title={p.caseStudies.title} />
            <Filters role="group" aria-label={p.caseStudies.filterAria}>
              {options.map((o) => (
                <Chip
                  key={o.key}
                  type="button"
                  $on={filter === o.key}
                  aria-pressed={filter === o.key}
                  onClick={() => {
                    setFilter(o.key);
                    setVisible(PAGE_SIZE);
                  }}
                >
                  {o.name}
                  <span>{o.count}</span>
                </Chip>
              ))}
            </Filters>
          </HeadRow>

          <Masonry>
            {shown.map((c, i) => (
              <Shot key={`${c.title}-${i}`}>
                <a href={asset(c.image)} target="_blank" rel="noopener" aria-label={`${p.caseStudies.open} ${c.title}`}>
                  <img src={asset(c.image)} alt={`${c.title} — ${p.caseStudies.screenshotAlt}`} loading="lazy" decoding="async" />
                </a>
                <figcaption>
                  <span className="sector">{sectorName[c.sector]}</span>
                  <span className="title">{c.title}</span>
                  <span className="outcome">{c.outcome}</span>
                </figcaption>
              </Shot>
            ))}
          </Masonry>

          {visible < filtered.length && (
            <Button type="button" $variant="outline" style={{ alignSelf: "center" }} onClick={() => setVisible((v) => v + PAGE_SIZE)}>
              {p.caseStudies.loadMore}
            </Button>
          )}
        </Mosaic>

        <SectionDivider />

        <SectorGrid as="section">
          {p.sectors.map((s) => (
            <div key={s.key}>
              <span className="n">{s.count}</span>
              <h3>{s.name}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </SectorGrid>

        <CtaBanner title={p.cta.title} body={p.cta.body} />
      </main>
      <SiteFooter />
    </>
  );
}
