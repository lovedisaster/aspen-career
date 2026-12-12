"use client";

import styled from "styled-components";
import { routes } from "@/content/site";
import { fill } from "@/i18n";
import { useI18n } from "@/i18n/I18nProvider";
import { CtaBanner, PageHero, SectionHeading } from "../sections";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { ButtonLink, ButtonRow, Container, Eyebrow, Photo, SectionDivider, Stack, TextLink } from "../ui";

const TeamStats = styled.p`
  margin: 0;
  padding-top: 16px;
  border-top: 1px solid ${({ theme }) => theme.colors.line};
  color: ${({ theme }) => theme.colors.accent};
  font-weight: 600;
  line-height: 1.6;
`;

const FounderSection = styled(Container)`
  padding-top: 96px;
  padding-bottom: 40px;
  display: flex;
  flex-wrap: wrap;
  gap: 64px;
  align-items: center;
  scroll-margin-top: 104px;
  ${({ theme }) => theme.mobile} {
    padding-top: 40px;
    padding-bottom: 16px;
    gap: 24px;
  }
`;

const Portrait = styled.div`
  flex: 1 1 400px;
  max-width: 480px;
  ${({ theme }) => theme.mobile} {
    flex-basis: 100%;
    max-width: none;
  }
`;

const FounderText = styled(Stack)`
  flex: 1 1 520px;
  min-width: 0;
  h2 { margin: 0; font-size: 48px; letter-spacing: -0.025em; font-weight: 600; }
  .role { font-size: 14px; font-weight: 600; letter-spacing: 0.12em; color: ${({ theme }) => theme.colors.brown}; }
  blockquote {
    margin: 0;
    font-size: 20px;
    line-height: 1.6;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.inkSoft};
    padding-left: 20px;
    border-left: 1px solid ${({ theme }) => theme.colors.tan};
  }
  ${({ theme }) => theme.mobile} {
    h2 { font-size: 34px; }
    blockquote { font-size: 17px; }
  }
`;

const Facts = styled.dl`
  margin: 0;
  display: flex;
  flex-direction: column;
  border-top: 1px solid ${({ theme }) => theme.colors.line};
  > div {
    display: grid;
    grid-template-columns: 160px minmax(0, 1fr);
    gap: 16px;
    padding: 14px 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.lineSoft};
  }
  dt { font-size: 12px; font-weight: 600; letter-spacing: 0.14em; color: ${({ theme }) => theme.colors.brown}; text-transform: uppercase; padding-top: 2px; }
  dd { margin: 0; font-size: 15px; line-height: 1.55; }
  ${({ theme }) => theme.mobile} {
    > div { grid-template-columns: 1fr; gap: 4px; }
  }
`;

const CoachAudience = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  strong { display: block; margin-bottom: 4px; }
`;

const CoachesSection = styled(Container)`
  padding-top: 72px;
  padding-bottom: 32px;
  display: flex;
  flex-direction: column;
  gap: 36px;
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
  gap: 20px;
  p { margin: 0; font-size: 16px; color: ${({ theme }) => theme.colors.muted}; max-width: 380px; line-height: 1.6; }
`;

const CoachGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 24px;
  ${({ theme }) => theme.mobile} {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const CoachCard = styled.article`
  background: ${({ theme }) => theme.colors.paper};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.md};
  display: flex;
  flex-direction: column;
  scroll-margin-top: 104px;
  .photo { border-radius: ${({ theme }) => theme.radius.md} ${({ theme }) => theme.radius.md} 0 0; }
  .body { padding: 26px; display: flex; flex-direction: column; gap: 12px; flex: 1; }
  h3 { margin: 0; font-size: 22px; font-weight: 700; }
  .role { font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: ${({ theme }) => theme.colors.brown}; text-transform: uppercase; line-height: 1.5; }
  .current { margin: 0; font-size: 14px; font-weight: 600; color: ${({ theme }) => theme.colors.inkSoft}; padding-top: 12px; border-top: 1px solid ${({ theme }) => theme.colors.lineSoft}; }
  .bio { margin: 0; font-size: 14px; color: ${({ theme }) => theme.colors.muted}; line-height: 1.65; }
  ul { list-style: none; margin: auto 0 0; padding: 6px 0 0; display: flex; flex-wrap: wrap; gap: 6px; }
  li { font-size: 12px; font-weight: 500; color: ${({ theme }) => theme.colors.brown}; border: 1px solid ${({ theme }) => theme.colors.line}; border-radius: ${({ theme }) => theme.radius.sm}; padding: 4px 8px; }
  ${({ theme }) => theme.mobile} {
    .body { padding: 20px; }
  }
`;

const ExpertiseGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px 24px;
  padding-block: 20px;
  border-top: 1px solid ${({ theme }) => theme.colors.line};
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};
  > div { display: flex; flex-direction: column; gap: 8px; }
  h3 { margin: 0; font-size: 18px; font-weight: 700; }
  ul { margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 4px 14px; }
  a { display: inline-block; padding-block: 4px; font-size: 14px; text-underline-offset: 3px; }
  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  ${({ theme }) => theme.mobile} {
    grid-template-columns: 1fr;
  }
`;

const coachId = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

export function TeamPage() {
  const { t, href } = useI18n();
  const p = t.team;
  const f = p.founder;
  return (
    <>
      <SiteHeader current="team" />
      <main>
        <PageHero
          eyebrow={p.hero.eyebrow}
          title={p.hero.title}
          lead={p.hero.lead}
          asideBasis={380}
          aside={
            <TeamStats>{fill(p.stats.coaches, { n: p.coaches.items.length + 1 })} · {p.stats.clients}</TeamStats>
          }
        />

        <FounderSection as="section" id={coachId(f.name)} tabIndex={-1}>
          <Portrait>
            <Photo src={f.photo} alt={f.portraitAlt} ratio="4 / 5" eager />
          </Portrait>
          <FounderText $gap={22}>
            <Eyebrow>{f.eyebrow}</Eyebrow>
            <Stack $gap={6}>
              <h2>{f.name}</h2>
              <span className="role">{f.title}</span>
            </Stack>
            <blockquote>“{f.quote}”</blockquote>
            <Facts>
              {f.facts.map((x) => (
                <div key={x.k}>
                  <dt>{x.k}</dt>
                  <dd>{x.v}</dd>
                </div>
              ))}
            </Facts>
            <CoachAudience>
              <strong>{p.whoICanHelp}</strong>
              {f.audience}
            </CoachAudience>
            <ButtonRow>
              <ButtonLink href={href(`${routes.about}#chloe`)} $variant="outline">{f.storyLink}</ButtonLink>
              <ButtonLink href={href(routes.book)}>{f.cta}</ButtonLink>
            </ButtonRow>
          </FounderText>
        </FounderSection>

        <SectionDivider />

        <CoachesSection as="section">
          <HeadRow>
            <SectionHeading eyebrow={p.coaches.eyebrow} title={p.coaches.title} />
            <p>{p.coaches.lead}</p>
          </HeadRow>
          <ExpertiseGrid as="nav" aria-label={p.expertiseAria}>
            {p.expertise.map(({ area, who }) => (
              <div key={area}>
                <h3>{area}</h3>
                <ul>
                  {who.map((name) => (
                    <li key={name}><TextLink href={`#${coachId(name)}`}>{name}</TextLink></li>
                  ))}
                </ul>
              </div>
            ))}
          </ExpertiseGrid>
          <CoachGrid>
            {p.coaches.items.map((c) => (
              <CoachCard key={c.name} id={coachId(c.name)} tabIndex={-1}>
                <Photo src={c.photo} alt={`${c.name} ${p.coaches.portrait}`} ratio="1 / 1" focus="50% 25%" className="photo" />
                <div className="body">
                  <Stack $gap={4}>
                    <h3>{c.name}</h3>
                    <span className="role">{c.role}</span>
                  </Stack>
                  <p className="current">{c.current}</p>
                  <p className="bio">{c.bio}</p>
                  <CoachAudience>
                    <strong>{p.whoICanHelp}</strong>
                    {c.audience}
                  </CoachAudience>
                  <ul>
                    {c.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </CoachCard>
            ))}
          </CoachGrid>
        </CoachesSection>

        <CtaBanner title={p.cta.title} body={p.cta.body} enquiry />
      </main>
      <SiteFooter />
    </>
  );
}
