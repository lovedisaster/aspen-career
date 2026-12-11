"use client";

import styled from "styled-components";
import { routes } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";
import { asset } from "@/lib/asset";
import { CtaBanner, SectionHeading, Steps } from "../sections";
import { ServiceCards, ServiceGroup } from "../ServiceCards";
import { ServiceLineIcon } from "../ServiceLanding";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import {
  ButtonLink,
  ButtonRow,
  Container,
  Divider,
  Eyebrow,
  H1,
  H2,
  Label,
  Lead,
  Photo,
  SectionDivider,
  Stack,
  TextLink,
  Tick,
} from "../ui";

/* ---------- Hero ---------- */

const HeroInner = styled(Container)`
  padding-block: clamp(24px, 4vw, 52px);
`;

const HomePanel = styled.div`
  padding: clamp(16px, 2.4vw, 32px);
  background: ${({ theme }) => theme.colors.warmParchment};
  border: 1px solid ${({ theme }) => theme.colors.lineSoft};
  border-radius: 20px;
`;

const HeroFrame = styled(HomePanel)`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  gap: clamp(20px, 2.4vw, 32px);

  ${({ theme }) => theme.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const HeroIntro = styled(Stack)`
  h1 {
    font-size: clamp(32px, 3.7vw, 46px);
    line-height: 1.14;
    text-wrap: balance;
  }

  ${({ theme }) => theme.mobile} {
    h1:lang(zh) { font-size: 28px; }
  }

  ${ButtonLink} {
    min-height: 48px;
    border-radius: 8px;
  }

  ${ButtonLink}:last-child {
    background: transparent;
    &:hover { background: ${({ theme }) => theme.colors.softSand}; }
  }
`;

const HeroLabel = styled(Label)`
  color: inherit;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

const OutcomeCard = styled(Stack)`
  padding: clamp(20px, 2.4vw, 32px);
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.onAccent};

  ${HeroLabel} { color: ${({ theme }) => theme.colors.onAccentMuted}; }
  h2, h3 { margin: 0; }

  section, footer {
    border-top: 1px solid ${({ theme }) => theme.colors.tan};
    padding-top: 20px;
  }

  ${TextLink} {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    text-underline-offset: 4px;
    &::after { content: none; }
    &:focus-visible { outline-color: ${({ theme }) => theme.colors.onAccent}; }
  }
`;

const OutcomeStat = styled.p`
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: clamp(18px, 2vw, 25px);
  font-weight: 600;
  strong {
    font-size: clamp(56px, 7vw, 86px);
    line-height: 1;
    letter-spacing: -0.035em;
  }
`;

const SectorList = styled.ul`
  display: grid;
  gap: 12px;
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
  font-size: clamp(16px, 1.6vw, 20px);

  li {
    display: flex;
    align-items: baseline;
    gap: 12px;
  }

  .check {
    display: inline-grid;
    place-items: center;
    flex: 0 0 19px;
    height: 19px;
    border: 1px solid currentColor;
    border-radius: 50%;
    color: ${({ theme }) => theme.colors.onAccentMuted};
  }

  svg path { stroke: currentColor; }
`;

/* ---------- Employer logos ---------- */

const LogoBand = styled.section`
  grid-column: 1 / -1;
  padding: clamp(16px, 2.4vw, 26px);
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.softSand};
`;

const LogoTitle = styled(H2)`
  color: ${({ theme }) => theme.colors.accent};
  font-size: clamp(19px, 2.2vw, 25px);
  text-align: center;
  text-wrap: balance;
`;

const LogoGrid = styled.ul`
  list-style: none;
  margin: 20px 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 18px 12px;

  li {
    display: grid;
    grid-template-rows: 46px auto;
    justify-items: center;
    align-items: center;
    gap: 8px;
    text-align: center;
    font-size: 12px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.inkSoft};
    line-height: 1.35;
  }

  img {
    display: block;
    max-width: min(126px, 100%);
    max-height: 100%;
    object-fit: contain;
  }

  ${({ theme }) => theme.mobile} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    li { grid-template-rows: 38px auto; }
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

const ServiceOverview = styled(HomePanel)`
  display: grid;
  gap: clamp(20px, 2.6vw, 32px);

  h2 { font-size: clamp(27px, 3.6vw, 40px); }
`;

const ServiceChoices = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  ${({ theme }) => theme.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const ServiceChoice = styled(Stack)<{ $signature?: boolean }>`
  padding: clamp(18px, 2.3vw, 28px);
  border: 1px solid ${({ theme, $signature }) => $signature ? theme.colors.accent : theme.colors.line};
  border-radius: 10px;
  background: ${({ theme, $signature }) => $signature ? theme.colors.accent : theme.colors.paper};
  color: ${({ theme, $signature }) => $signature ? theme.colors.onAccent : theme.colors.accent};

  > svg, ${Lead} {
    color: ${({ theme, $signature }) => $signature ? theme.colors.onAccentMuted : theme.colors.muted};
  }
  h3 {
    margin: 0;
    font-size: clamp(21px, 2.5vw, 28px);
    line-height: 1.2;
  }
  > div {
    margin-top: auto;
    padding-top: 12px;
    border-top: 1px solid ${({ theme, $signature }) => $signature ? theme.colors.tan : theme.colors.lineSoft};
  }
  ${TextLink} {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    text-decoration: none;

    &:hover { text-decoration: underline; }
    &:focus-visible { outline-color: currentColor; }
  }
`;

const ServiceHelp = styled(Lead)`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0 10px;
  text-align: center;
  ${TextLink} {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    text-underline-offset: 4px;
  }
`;

const HomeServiceGroup = styled(ServiceGroup)`
  scroll-margin-top: 104px;
`;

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
        <section id="top" aria-labelledby="home-title">
          <HeroInner>
            <HeroFrame>
              <HeroIntro $gap={20}>
                <HeroLabel>{h.hero.eyebrow}</HeroLabel>
                <H1 id="home-title">{h.hero.title}</H1>
                <Lead $max={480}>{h.hero.lead}</Lead>
                <Stack $gap={12}>
                  <ButtonLink href={href(routes.book)} $block>
                    {h.hero.primary}
                  </ButtonLink>
                  <ButtonLink href="#services" $variant="outline" $block>
                    {h.hero.secondary}
                  </ButtonLink>
                </Stack>
              </HeroIntro>

              <OutcomeCard as="section" aria-labelledby="home-outcomes" $gap={22}>
                <HeroLabel as="h2" id="home-outcomes">{h.hero.outcomes.heading}</HeroLabel>
                <OutcomeStat>
                  <strong>500+</strong>
                  <span>{h.hero.outcomes.statLabel}</span>
                </OutcomeStat>
                <section aria-labelledby="home-sectors">
                  <HeroLabel as="h3" id="home-sectors">{h.hero.outcomes.sectorHeading}</HeroLabel>
                  <SectorList role="list">
                    {h.hero.outcomes.sectors.map((sector) => (
                      <li key={sector}>
                        <span className="check" aria-hidden="true"><Tick size={12} /></span>
                        <span>{sector}</span>
                      </li>
                    ))}
                  </SectorList>
                </section>
                <footer>
                  <TextLink href={href(routes.stories)} $light>
                    {h.hero.outcomes.stories} <span aria-hidden="true">→</span>
                  </TextLink>
                </footer>
              </OutcomeCard>

              <LogoBand aria-labelledby="home-employers">
                <LogoTitle id="home-employers">{h.logos.title}</LogoTitle>
                <LogoGrid role="list">
                  {h.logos.items.map((l) => (
                    <li key={l.short}>
                      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                      <img src={asset(l.logo)} alt="" loading="lazy" decoding="async" />
                      <span>{l.name}</span>
                    </li>
                  ))}
                </LogoGrid>
              </LogoBand>
            </HeroFrame>
          </HeroInner>
        </section>

        <Section as="section" $bottom={40}>
          <SectionHeading eyebrow={h.process.eyebrow} title={h.process.title} />
          <Steps items={h.process.steps} />
        </Section>

        <SectionDivider />

        <Section as="section" id="services" aria-labelledby="home-services-title" $top={64}>
          <ServiceOverview>
            <Stack $gap={12}>
              <Eyebrow>{h.serviceOverview.eyebrow}</Eyebrow>
              <H2 id="home-services-title">{h.serviceOverview.title}</H2>
              <Lead $max={880}>{h.serviceOverview.lead}</Lead>
            </Stack>

            <ServiceChoices>
              <ServiceChoice as="article" $gap={16}>
                <ServiceLineIcon size={35} path="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm0 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
                <h3>{h.serviceOverview.individual.title}</h3>
                <Lead>{h.serviceOverview.individual.body}</Lead>
                <div>
                  <TextLink href="#individual-coaching">
                    {h.serviceOverview.individual.link} <span aria-hidden="true">↓</span>
                  </TextLink>
                </div>
              </ServiceChoice>

              <ServiceChoice as="article" $gap={16} $signature>
                <ServiceLineIcon size={35} path="M7 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm10-14a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-3 3h-3a3 3 0 0 0-2 5l5 4a3 3 0 0 1-2 5h-2" />
                <h3>{h.serviceOverview.signature.title}</h3>
                <Lead>{h.serviceOverview.signature.body}</Lead>
                <div>
                  <TextLink href="#signature-programs" $light>
                    {h.serviceOverview.signature.link} <span aria-hidden="true">↓</span>
                  </TextLink>
                </div>
              </ServiceChoice>
            </ServiceChoices>

            <ServiceHelp as="div">
              <span>{h.serviceOverview.help}</span>
              <TextLink href={href(routes.book)}>{h.hero.primary}</TextLink>
            </ServiceHelp>
          </ServiceOverview>

          <HomeServiceGroup id="individual-coaching">
            <SectionHeading eyebrow={h.services.eyebrow} title={h.services.title} lead={h.services.lead} />
            <ServiceCards items={h.services.items} />
          </HomeServiceGroup>
          <Divider />
          <HomeServiceGroup id="signature-programs" $signature>
            <SectionHeading eyebrow={h.programs.eyebrow} title={h.programs.title} lead={h.programs.lead} />
            <ServiceCards items={h.programs.items} />
            <Note>{h.pricingNote}</Note>
            <ButtonRow>
              <ButtonLink href={href(`${routes.services}#pathway`)} $variant="outline">{t.services.framework.title}</ButtonLink>
              <ButtonLink href={href(`${routes.services}#compare`)} $variant="outline">{t.services.comparison.title}</ButtonLink>
            </ButtonRow>
          </HomeServiceGroup>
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
