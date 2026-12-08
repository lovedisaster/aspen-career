"use client";

import styled from "styled-components";
import { isServiceSlug, routes, servicePath } from "@/content/site";
import type { Dictionary } from "@/i18n";
import { useI18n } from "@/i18n/I18nProvider";
import { asset } from "@/lib/asset";
import { CtaBanner, SectionHeading, Steps } from "../sections";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import {
  ButtonLink,
  ButtonRow,
  CheckList,
  Container,
  Divider,
  Eyebrow,
  H1,
  H2,
  Lead,
  Photo,
  SectionDivider,
  Stack,
  TextLink,
} from "../ui";

/* ---------- Hero ---------- */

const Hero = styled.section`
  background: ${({ theme }) => theme.colors.parchment};
`;

const HeroInner = styled(Container)`
  padding-top: 96px;
  padding-bottom: 88px;
  display: flex;
  flex-wrap: wrap;
  gap: 56px;
  align-items: center;
  h1 { text-wrap: balance; }
  > div:first-child { flex: 1 1 520px; min-width: 0; }
  > div:last-child { flex: 1 1 420px; min-width: 0; }
  ${({ theme }) => theme.mobile} {
    padding-top: 36px;
    padding-bottom: 36px;
    gap: 28px;
  }
`;

const BrandCard = styled(Stack)`
  background: ${({ theme }) => theme.colors.paper};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 20px 22px;
  p { margin: 0; line-height: 1.6; color: ${({ theme }) => theme.colors.muted}; }
`;

const HeroPhoto = styled(Photo)`
  height: 420px;
  /* Floating card: a tight contact shadow plus a wide, soft oxblood-tinted one. */
  box-shadow:
    0 1px 3px rgba(72, 37, 36, 0.08),
    0 8px 16px -6px rgba(72, 37, 36, 0.16),
    0 14px 28px -14px rgba(72, 37, 36, 0.28);
  transition:
    transform 600ms cubic-bezier(0.34, 1.56, 0.64, 1),
    box-shadow 600ms cubic-bezier(0.22, 1, 0.36, 1);
  @media (hover: hover) {
    &:hover {
      transform: translateY(-4px);
      box-shadow:
        0 2px 4px rgba(72, 37, 36, 0.08),
        0 10px 20px -6px rgba(72, 37, 36, 0.18),
        0 18px 32px -14px rgba(72, 37, 36, 0.32);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    &:hover { transform: none; }
  }
  ${({ theme }) => theme.mobile} {
    height: 260px;
  }
`;

/* ---------- Logos ---------- */

const LogoSection = styled.section`
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};
`;

const LogoInner = styled(Container)`
  padding-top: 56px;
  padding-bottom: 56px;
  display: flex;
  flex-direction: column;
  gap: 36px;
  align-items: center;
  ${({ theme }) => theme.mobile} {
    padding-top: 36px;
    padding-bottom: 36px;
  }
`;

const LogoTitle = styled(H2)`
  font-size: clamp(22px, 3vw, 34px);
  font-weight: 700;
  text-align: center;
  text-wrap: balance;
`;

const LogoGrid = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  border-top: 1px solid ${({ theme }) => theme.colors.line};
  border-left: 1px solid ${({ theme }) => theme.colors.line};
  li {
    border-right: 1px solid ${({ theme }) => theme.colors.line};
    border-bottom: 1px solid ${({ theme }) => theme.colors.line};
    padding: 28px 16px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 14px;
    text-align: center;
  }
  .mark {
    width: 100%;
    height: 72px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .mark img {
    display: block;
    max-width: min(170px, 100%);
    max-height: 100%;
    object-fit: contain;
  }
  .name { font-size: 13px; font-weight: 600; color: ${({ theme }) => theme.colors.muted}; line-height: 1.35; }
  /* Full-colour logos with a soft bounce on hover. */
  @media (hover: hover) {
    .mark img { transition: transform 520ms cubic-bezier(0.34, 1.56, 0.64, 1); }
    li:hover .mark img { transform: scale(1.06); }
  }
  @media (prefers-reduced-motion: reduce) {
    li:hover .mark img { transform: none; }
  }
  ${({ theme }) => theme.mobile} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    li { padding: 20px 10px 14px; gap: 10px; }
    .mark { height: 52px; }
    .mark img { max-width: min(130px, 100%); }
    .name { font-size: 12px; }
  }
`;

/* ---------- Services ---------- */

const Section = styled(Container)<{ $top?: number; $bottom?: number }>`
  padding-top: ${({ $top = 96 }) => $top}px;
  padding-bottom: ${({ $bottom = 96 }) => $bottom}px;
  display: flex;
  flex-direction: column;
  gap: 40px;
  &[id] { scroll-margin-top: 104px; }
  ${({ theme }) => theme.mobile} {
    padding-top: 48px;
    padding-bottom: 40px;
    gap: 24px;
  }
`;

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  ${({ theme }) => theme.mobile} {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const ServiceGroup = styled.section<{ $signature?: boolean }>`
  display: grid;
  gap: 32px;
  ${({ theme }) => theme.mobile} {
    gap: 16px;
    > div:first-child {
      padding: 18px 20px;
      border-radius: ${({ theme }) => theme.radius.md};
      background: ${({ theme, $signature }) => $signature ? theme.colors.accent : theme.colors.parchment};
      color: ${({ theme, $signature }) => $signature ? theme.colors.onAccent : theme.colors.ink};
    }
    > div:first-child > span, > div:first-child > p {
      color: ${({ theme, $signature }) => $signature ? theme.colors.onAccentMuted : theme.colors.muted};
    }
  }
`;

const Card = styled.article<{ $featured?: boolean }>`
  border: 1px solid ${({ theme, $featured }) => ($featured ? theme.colors.accent : theme.colors.line)};
  background: ${({ theme, $featured }) => ($featured ? theme.colors.parchment : theme.colors.paper)};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  h3 { margin: 0; font-size: 22px; font-weight: 700; }
  .blurb { margin: 0; color: ${({ theme }) => theme.colors.muted}; line-height: 1.6; }
  .price { margin: 0; font-size: 36px; font-weight: 600; letter-spacing: -0.02em; }
  .price small { font-size: 14px; font-weight: 500; color: ${({ theme }) => theme.colors.muted}; }
  > a:last-child { margin-top: auto; }
  ${({ theme }) => theme.mobile} {
    padding: 24px;
    .price { font-size: 30px; }
  }
`;

const ProgramLabel = styled.span<{ $featured?: boolean }>`
  align-self: flex-start;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  ${({ theme, $featured }) =>
    $featured
      ? `background: ${theme.colors.accent}; color: ${theme.colors.onAccent}; padding: 6px 10px; border-radius: ${theme.radius.sm};`
      : `color: ${theme.colors.brown}; border-bottom: 1px solid ${theme.colors.tan}; padding-bottom: 4px;`}
`;

type Offer = Dictionary["home"]["programs"]["items"][number] | Dictionary["home"]["services"]["items"][number];

function OfferCard({ offer }: { offer: Offer }) {
  const { t, href } = useI18n();
  const label = "label" in offer ? offer.label : undefined;
  const gst = "gstIncluded" in offer && offer.gstIncluded ? t.common.gstIncluded : t.common.gst;
  const featured = "featured" in offer ? offer.featured : false;
  const destination = offer.slug && isServiceSlug(offer.slug) ? servicePath(offer.slug) : routes.book;
  return (
    <Card $featured={featured}>
      {label && <ProgramLabel $featured={featured}>{label}</ProgramLabel>}
      <h3>{offer.title}</h3>
      <p className="blurb">{offer.blurb}</p>
      <p className="price">
        {offer.price} <small>{gst}</small>
      </p>
      <CheckList items={offer.features} />
      <ButtonLink href={href(destination)} aria-label={offer.slug ? `${offer.cta} · ${offer.title}` : undefined} $variant={featured ? "primary" : "outline"} $block>
        {offer.cta}
      </ButtonLink>
    </Card>
  );
}

const Note = styled.p`
  margin: 0;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.muted};
`;

/* ---------- Stories (dark band) ---------- */

const StoriesBand = styled.section`
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.onAccent};
`;

const StoryRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  article {
    border: 1px solid rgba(197, 179, 157, 0.45);
    border-radius: ${({ theme }) => theme.radius.md};
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .sector { font-size: 12px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: ${({ theme }) => theme.colors.onAccentMuted}; }
  h3 { margin: 0; font-size: 21px; }
  .outcome { margin: auto 0 0; padding-top: 12px; border-top: 1px solid rgba(197, 179, 157, 0.45); font-size: 14px; color: ${({ theme }) => theme.colors.onAccentMuted}; }
  ${({ theme }) => theme.mobile} {
    grid-template-columns: 1fr;
    gap: 14px;
    article { padding: 20px; }
  }
`;

const StoryNote = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.onAccentMuted};
  line-height: 1.6;
`;

/* ---------- Team teaser ---------- */

const TeamBand = styled.section`
  background: ${({ theme }) => theme.colors.parchment};
`;

const TeamInner = styled(Container)`
  padding-top: 96px;
  padding-bottom: 96px;
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
  align-items: center;
  > div:first-child { flex: 1 1 420px; min-width: 0; }
  > div:last-child { flex: 1 1 520px; min-width: 0; }
  ${({ theme }) => theme.mobile} {
    padding-top: 48px;
    padding-bottom: 48px;
    gap: 28px;
  }
`;

const CoachRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  > div { flex: 1 1 150px; display: flex; flex-direction: column; gap: 10px; }
  span { font-size: 14px; color: ${({ theme }) => theme.colors.muted}; }
  ${({ theme }) => theme.mobile} {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
    strong { font-size: 14px; }
    span { font-size: 12px; }
  }
`;

export function HomePage() {
  const { t, href, locale } = useI18n();
  const h = t.home;
  return (
    <>
      <SiteHeader current="home" />
      <main>
        <Hero id="top">
          <HeroInner>
            <Stack $gap={24}>
              <Eyebrow color="#482524">{h.hero.eyebrow}</Eyebrow>
              <H1 $max={64}>{h.hero.title}</H1>
              <Lead $max={560}>{h.hero.lead}</Lead>
              <ButtonRow style={{ paddingTop: 8 }}>
                <ButtonLink href={href(routes.book)} style={{ fontSize: 17, padding: "16px 28px" }}>
                  {h.hero.primary}
                </ButtonLink>
                <ButtonLink href="#services" $variant="outline" style={{ fontSize: 17 }}>
                  {h.hero.secondary}
                </ButtonLink>
              </ButtonRow>
            </Stack>
            <Stack $gap={16}>
              <HeroPhoto src={h.hero.photo} alt={h.hero.photoAlt} focus="50% 46%" eager />
              <BrandCard $gap={4}>
                <strong>{h.hero.brandCard.title}</strong>
                <p>{h.hero.brandCard.body}</p>
              </BrandCard>
            </Stack>
          </HeroInner>
        </Hero>

        <LogoSection aria-label={h.logos.aria}>
          <LogoInner>
            <LogoTitle>{h.logos.title}</LogoTitle>
            <LogoGrid>
              {h.logos.items.map((l) => (
                <li key={l.short}>
                  <div className="mark">
                    {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                    <img src={asset(l.logo)} alt={`${l.name} ${h.logos.logoSuffix}`} loading="lazy" decoding="async" />
                  </div>
                  <span className="name">{l.name}</span>
                </li>
              ))}
            </LogoGrid>
          </LogoInner>
        </LogoSection>

        <Section as="section" $bottom={40}>
          <SectionHeading eyebrow={h.process.eyebrow} title={h.process.title} />
          <Steps items={h.process.steps} />
        </Section>

        <SectionDivider />

        <Section as="section" id="services" $top={64}>
          <ServiceGroup>
            <SectionHeading eyebrow={h.services.eyebrow} title={h.services.title} lead={h.services.lead} />
            <CardGrid>
              {h.services.items.map((o) => <OfferCard key={o.title} offer={o} />)}
            </CardGrid>
          </ServiceGroup>
          <Divider />
          <ServiceGroup $signature>
            <SectionHeading eyebrow={h.programs.eyebrow} title={h.programs.title} lead={h.programs.lead} />
            <CardGrid>
              {h.programs.items.map((o) => <OfferCard key={o.title} offer={o} />)}
            </CardGrid>
            <Note>{h.pricingNote}</Note>
            <ButtonRow>
              <ButtonLink href={href(`${routes.services}#pathway`)} $variant="outline">{t.services.framework.title}</ButtonLink>
              <ButtonLink href={href(`${routes.services}#compare`)} $variant="outline">{t.services.comparison.title}</ButtonLink>
            </ButtonRow>
          </ServiceGroup>
        </Section>

        <StoriesBand id="stories">
          <Section>
            <Stack $gap={12}>
              <Eyebrow color="#C5B39D">{h.stories.eyebrow}</Eyebrow>
              <H2>{h.stories.title}</H2>
              <StoryNote>{h.stories.lead}</StoryNote>
            </Stack>
            <StoryRow>
              {h.stories.items.map((s) => (
                <article key={s.title}>
                  <span className="sector">{s.sector}</span>
                  <h3>{s.title}</h3>
                  <p className="outcome">{s.outcome}</p>
                </article>
              ))}
            </StoryRow>
            <StoryNote>{h.stories.privacy}</StoryNote>
            <TextLink href={href(routes.stories)} $light>
              {h.stories.more}
            </TextLink>
          </Section>
        </StoriesBand>

        <TeamBand id="team">
          <TeamInner>
            <Stack $gap={16}>
              <Eyebrow>{h.team.eyebrow}</Eyebrow>
              <H2>{h.team.title}</H2>
              <Lead>{h.team.lead}</Lead>
              <TextLink href={href(routes.team)}>{h.team.more}</TextLink>
            </Stack>
            <CoachRow>
              {h.team.coaches.map((c) => (
                <div key={c.name}>
                  <Photo src={c.photo} alt={c.name} ratio="1 / 1" focus="50% 25%" />
                  <strong>{c.name}</strong>
                  <span>{c.background}</span>
                </div>
              ))}
            </CoachRow>
          </TeamInner>
        </TeamBand>

        <CtaBanner title={h.cta.title} body={h.cta.body} wechatNote={locale === "zh" ? h.cta.wechatNote : undefined} />
      </main>
      <SiteFooter />
    </>
  );
}
