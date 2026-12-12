"use client";

import styled from "styled-components";
import { routes } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";
import { PageHero } from "../sections";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { ButtonLink, ButtonRow, Container, H2, Photo, Stack } from "../ui";

const Section = styled(Container)`
  padding-block: 72px;
  ${({ theme }) => theme.mobile} {
    padding-block: 44px;
  }
`;

const Prose = styled(Stack)`
  max-width: 760px;
  min-width: 0;
  h2 { text-wrap: balance; }
  p { margin: 0; line-height: 1.75; }
`;

const FounderBand = styled.section`
  background: ${({ theme }) => theme.colors.parchment};
  scroll-margin-top: 104px;
`;

const FounderInner = styled(Section)`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 320px);
  align-items: center;
  gap: 48px;
  ${({ theme }) => theme.mobile} {
    grid-template-columns: 1fr;
    gap: 24px;
    img { max-width: 320px; }
  }
`;

const NextActions = styled(ButtonRow)`
  justify-content: center;
`;

export function AboutPage() {
  const { t, href } = useI18n();
  const { title, mission, founder, meetCoaches } = t.about;
  const { photo, portraitAlt } = t.team.founder;

  return (
    <>
      <SiteHeader current="about" />
      <main>
        <PageHero title={title} compact />
        <Section as="section" aria-labelledby="mission-title">
          <Prose $gap={16}>
            <H2 id="mission-title">{mission.title}</H2>
            {mission.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </Prose>
        </Section>
        <FounderBand id="chloe" aria-labelledby="chloe-title">
          <FounderInner>
            <Prose $gap={16}>
              <H2 id="chloe-title">{founder.title}</H2>
              {founder.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <strong>{founder.signature}</strong>
            </Prose>
            <Photo src={photo} alt={portraitAlt} ratio="4 / 5" />
          </FounderInner>
        </FounderBand>
        <Section>
          <NextActions>
            <ButtonLink href={href(routes.team)} $variant="outline">{meetCoaches}</ButtonLink>
            <ButtonLink href={href(routes.roadmap)}>{t.nav.roadmap}</ButtonLink>
          </NextActions>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
