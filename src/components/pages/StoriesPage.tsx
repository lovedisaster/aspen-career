"use client";

import { useState } from "react";
import styled from "styled-components";
import { useI18n } from "@/i18n/I18nProvider";
import { CtaBanner, PageHero, SectionHeading } from "../sections";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { Button, Container, SectionDivider, Stats } from "../ui";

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
  display: inline-flex;
  gap: 8px;
  align-items: center;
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
  columns: 4 240px;
  column-gap: 16px;
  ${({ theme }) => theme.mobile} {
    columns: 2;
    column-gap: 12px;
  }
`;

const Shot = styled.figure`
  margin: 0 0 16px;
  break-inside: avoid;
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
  }
  .img {
    background: ${({ theme }) => theme.colors.placeholder};
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${({ theme }) => theme.colors.muted};
    font-size: 12px;
    letter-spacing: 0.08em;
  }
  figcaption { display: flex; flex-direction: column; gap: 3px; }
  .sector { font-size: 11px; font-weight: 600; letter-spacing: 0.16em; color: ${({ theme }) => theme.colors.brown}; text-transform: uppercase; }
  .title { font-size: 14px; font-weight: 600; line-height: 1.4; }
  ${({ theme }) => theme.mobile} {
    margin-bottom: 12px;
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

  // Counts come from the design (36 featured stories); only 16 placeholders exist so far.
  const total = p.sectors.reduce((n, s) => n + s.count, 0);
  const sectorName = Object.fromEntries(p.sectors.map((s) => [s.key, s.name]));
  const options = [{ key: "all", name: p.caseStudies.all, count: total }, ...p.sectors];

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
                { value: String(total), label: p.stats.featured },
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
                {/* TODO: link to the full case study once pages exist */}
                <a href="#stories" aria-label={`${p.caseStudies.open} ${c.title}`}>
                  <div className="img" role="img" aria-label={p.caseStudies.screenshotAlt} style={{ height: c.height }}>
                    {p.caseStudies.screenshot}
                  </div>
                </a>
                <figcaption>
                  <span className="sector">{sectorName[c.sector]}</span>
                  <span className="title">{c.title}</span>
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
