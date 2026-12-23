"use client";

import { useState } from "react";
import styled from "styled-components";
import { useI18n } from "@/i18n/I18nProvider";
import { asset } from "@/lib/asset";
import { EmployerLogoBand } from "../EmployerLogoBand";
import { CtaBanner, SectionHeading } from "../sections";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { Container, Eyebrow, H1, Lead, SectionDivider, SHINE_ON_DARK, SHINE_ON_LIGHT, shine, Stack, TextLink } from "../ui";

const Hero = styled.section`
  background: ${({ theme }) => theme.colors.parchment};
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};
`;

const HeroLayout = styled(Container)`
  display: grid;
  gap: clamp(24px, 3vw, 36px);
  padding-block: clamp(28px, 4vw, 54px);
  h1 { color: ${({ theme }) => theme.colors.accent}; }
`;

const Mosaic = styled(Container)`
  padding-top: 52px;
  padding-bottom: 32px;
  scroll-margin-top: 64px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  ${({ theme }) => theme.mobile} {
    padding-top: 36px;
    gap: 20px;
  }
`;

const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const FilterBar = styled.div`
  display: grid;
  gap: 16px;
  padding: clamp(12px, 2.2vw, 24px);
  border: 1px solid ${({ theme }) => theme.colors.lineSoft};
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.warmParchment};
  strong { font-size: 14px; font-weight: 600; }
  > div + div {
    padding-top: 16px;
    border-top: 1px solid ${({ theme }) => theme.colors.lineSoft};
  }
`;

const SectorFilters = styled(Filters)`
  > button {
    flex: 1 1 auto;
    justify-content: center;
    text-align: center;
  }
  ${({ theme }) => theme.mobile} {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    > button { padding-inline: 8px; white-space: normal; }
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
`;

const Gallery = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(178px, 1fr));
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
  &[data-summary] {
    justify-content: center;
    padding: clamp(12px, 2vw, 24px);
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: ${({ theme }) => theme.radius.sm};
    background: ${({ theme }) => theme.colors.paper};
    overflow-wrap: anywhere;
  }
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
    object-fit: contain;
    background: ${({ theme }) => theme.colors.placeholder};
    border-radius: 2px;
  }
  .category { font-size: 11px; font-weight: 600; line-height: 1.45; color: ${({ theme }) => theme.colors.brown}; }
  .title { font-size: 14px; font-weight: 600; line-height: 1.4; }
  .outcome { font-size: 13px; color: ${({ theme }) => theme.colors.muted}; }
  &[data-summary] .title { font-size: clamp(14px, 1.6vw, 18px); }
  ${({ theme }) => theme.mobile} {
    a { padding: 5px; }
    .title { font-size: 12px; }
    .category { font-size: 10px; }
  }
`;

const Caption = styled.figcaption`
  display: flex;
  flex-direction: column;
  gap: 3px;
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
  h3 { margin: 0; font-size: 20px; font-weight: 700; }
  p { margin: 0; font-size: 15px; color: ${({ theme }) => theme.colors.muted}; line-height: 1.6; }
  ${({ theme }) => theme.mobile} {
    padding-top: 36px;
    grid-template-columns: 1fr;
    > div { padding: 20px 0; border-left: 0; border-top: 1px solid ${({ theme }) => theme.colors.line}; }
    > div:first-child { border-top: 0; }
  }
`;

export function StoriesPage() {
  const { t } = useI18n();
  const p = t.stories;
  const [role, setRole] = useState("all");
  const [sector, setSector] = useState("all");

  const sectorName = Object.fromEntries(p.sectors.map((s) => [s.key, s.name]));
  const roleNames = Object.entries(p.caseStudies.roles);
  const roleName = new Map(roleNames);
  const roleOptions = [["all", p.caseStudies.all], ...roleNames];

  const filtered = p.items.filter((c) =>
    (role === "all" || c.role === role) && (sector === "all" || c.sector === sector),
  );

  return (
    <>
      <SiteHeader current="stories" />
      <main>
        <Hero>
          <HeroLayout>
            <Stack $gap={16}>
              <Eyebrow>{p.hero.eyebrow}</Eyebrow>
              <H1 $max={54}>{p.hero.title}</H1>
              <Lead>{p.hero.lead}</Lead>
              <div>
                <TextLink href="#stories">{p.hero.galleryLink} <span aria-hidden="true">↓</span></TextLink>
              </div>
            </Stack>
            <EmployerLogoBand headingId="stories-employers" />
          </HeroLayout>
        </Hero>

        <Mosaic as="section" id="stories">
          <SectionHeading eyebrow={p.caseStudies.eyebrow} title={p.caseStudies.title} lead={p.caseStudies.consent} />
          <FilterBar>
            <SectorFilters role="group" aria-label={p.caseStudies.sectorFilter}>
              <Chip
                type="button"
                $on={sector === "all" && role === "all"}
                aria-pressed={sector === "all" && role === "all"}
                onClick={() => {
                  setSector("all");
                  setRole("all");
                }}
              >
                {p.caseStudies.allSectors}
              </Chip>
              {p.sectors.map((s) => (
                <Chip
                  key={s.key}
                  type="button"
                  $on={sector === s.key}
                  aria-pressed={sector === s.key}
                  onClick={() => setSector(sector === s.key ? "all" : s.key)}
                >
                  {s.filterLabel}
                </Chip>
              ))}
            </SectorFilters>
            <Stack $gap={8}>
              <strong id="stories-role-filter">{p.caseStudies.filterAria}</strong>
              <Filters role="group" aria-labelledby="stories-role-filter">
                {roleOptions.map(([key, name]) => (
                  <Chip
                    key={key}
                    type="button"
                    $on={role === key}
                    aria-pressed={role === key}
                    onClick={() => setRole(key)}
                  >
                    {name}
                  </Chip>
                ))}
              </Filters>
            </Stack>
          </FilterBar>

          {!filtered.length && <Lead role="status">{p.caseStudies.noMatches}</Lead>}

          <Gallery>
            {filtered.map((c) => (
              <Shot as={c.image ? "figure" : "article"} key={c.image ?? c.title} data-summary={c.image ? undefined : ""}>
                {c.image && (
                  <a href={asset(c.image)} target="_blank" rel="noopener" aria-label={`${p.caseStudies.open} ${c.title}`}>
                    <img src={asset(c.image)} alt={`${c.title} — ${p.caseStudies.screenshotAlt}`} loading="lazy" decoding="async" />
                  </a>
                )}
                <Caption as={c.image ? "figcaption" : "div"}>
                  <span className="category">{c.image && `${roleName.get(c.role)} · `}{sectorName[c.sector]}</span>
                  <span className="title">{c.title}</span>
                  <span className="outcome">{c.outcome}</span>
                </Caption>
              </Shot>
            ))}
          </Gallery>
        </Mosaic>

        <SectionDivider />

        <SectorGrid as="section">
          {p.sectors.map((s) => (
            <div key={s.key}>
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
