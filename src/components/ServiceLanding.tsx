"use client";

import type { ReactNode } from "react";
import styled from "styled-components";
import { ButtonLink, CheckList, Container, Eyebrow, H1, H2, Lead, Stack } from "./ui";

export const ServiceSection = styled(Container)`
  padding-block: clamp(46px, 7vw, 96px);
`;

export const ServiceLandingPage = styled.main`
  background: ${({ theme }) => theme.colors.warmWhite};
`;

export const ServiceInclusionsBand = styled.div`
  border-top: 1px solid ${({ theme }) => theme.colors.warmParchment};
`;

export const ServiceTint = styled.div`
  background: ${({ theme }) => theme.colors.warmParchment};
`;

export const ServiceHeading = styled(H2)`
  color: ${({ theme }) => theme.colors.accent};
`;

export const ServiceColumns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
  align-items: start;
  gap: clamp(24px, 6vw, 96px);
  ${({ theme }) => theme.mobile} { grid-template-columns: 1fr; }
`;

const DarkBand = styled.section`
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.onAccent};
  --service-muted: ${({ theme }) => theme.colors.onAccentMuted};
  --service-line: ${({ theme }) => theme.colors.tan};
  --service-marker: ${({ theme }) => theme.colors.accent};
`;

const BandCopy = styled(Lead)`
  color: var(--service-muted, ${({ theme }) => theme.colors.muted});
`;

const Hero = styled.section`
  background: ${({ theme }) => theme.colors.warmWhite};
  color: ${({ theme }) => theme.colors.ink};
  h1 { color: ${({ theme }) => theme.colors.accent}; }
`;

const HeroColumns = styled(ServiceColumns)`
  align-items: center;
`;

const HeroHeadline = styled.p`
  margin: 0;
  max-width: 27ch;
  font-size: clamp(23px, 3vw, 34px);
  font-weight: 600;
  line-height: 1.25;
  color: ${({ theme }) => theme.colors.accent};
`;

const HeroDescription = styled(Lead)`
  color: ${({ theme }) => theme.colors.ink};
`;

const HeroClarification = styled.p`
  margin: 4px 0 0;
  max-width: 60ch;
  padding: 12px 16px;
  border-left: 2px solid ${({ theme }) => theme.colors.tan};
  background: ${({ theme }) => theme.colors.warmParchment};
  font-size: 15px;
  line-height: 1.55;
`;

const Highlights = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  list-style: none;
  margin: 0;
  padding: 0;
  li {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 9px;
    padding: clamp(12px, 2vw, 20px);
    border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.warmParchment};
    font-weight: 600;
    line-height: 1.4;
  }
  svg {
    flex: none;
    color: ${({ theme }) => theme.colors.tan};
  }
  strong { display: block; color: ${({ theme }) => theme.colors.accent}; }
  .detail { display: block; margin-top: 3px; font-size: 14px; font-weight: 400; }
  ${({ theme }) => theme.mobile} { li { font-size: 14px; } }
`;

const BookingPanel = styled(Stack)`
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.onAccentMuted};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: clamp(16px, 2.5vw, 26px);
`;

const HeroBookingLink = styled(ButtonLink)`
  background: ${({ theme }) => theme.colors.warmWhite};
  &:hover { background: ${({ theme }) => theme.colors.warmParchment}; }
  &:focus-visible { outline-color: ${({ theme }) => theme.colors.warmWhite}; }
`;

const Investment = styled.p`
  margin: 0;
  strong {
    display: block;
    color: ${({ theme }) => theme.colors.onAccent};
    font-size: clamp(30px, 4vw, 42px);
    line-height: 1.18;
  }
`;

type Cta = { href: string; label: string };
type Stage = { title: string; body: string; label?: string };
type Fact = { label: string; value: string; tax?: string };
type Highlight = { label: string; detail?: string; icon?: ReactNode };

export function ProgramHighlights({ items }: { items: Highlight[] }) {
  return (
    <Highlights role="list">
      {items.map(({ label, detail, icon }) => (
        <li key={label}>
          {icon}
          <div>
            <strong>{label}</strong>
            {detail && <span className="detail">{detail}</span>}
          </div>
        </li>
      ))}
    </Highlights>
  );
}

export function ProgramHero({ category, title, headline, description, clarification, highlights, investment, cta, secondaryCta }: {
  category: string;
  title: string;
  headline: string;
  description: string;
  clarification?: string;
  highlights: Highlight[];
  investment: Fact;
  cta: Cta;
  secondaryCta?: Cta & { newTab?: boolean };
}) {
  return (
    <Hero aria-labelledby="program-title">
      <ServiceSection>
        <HeroColumns>
          <Stack $gap={18}>
            <Eyebrow>{category}</Eyebrow>
            <H1 id="program-title">{title}</H1>
            <HeroHeadline>{headline}</HeroHeadline>
            <HeroDescription $max={630}>{description}</HeroDescription>
            {clarification && <HeroClarification>{clarification}</HeroClarification>}
          </Stack>
          <Stack $gap={12}>
            <ProgramHighlights items={highlights} />
            <BookingPanel $gap={14}>
              <Investment>{investment.label}<strong>{investment.value}</strong>{investment.tax}</Investment>
              <HeroBookingLink $variant="light" href={cta.href} $block>{cta.label}</HeroBookingLink>
              {secondaryCta && (
                <ButtonLink
                  $variant="outlineLight"
                  href={secondaryCta.href}
                  target={secondaryCta.newTab ? "_blank" : undefined}
                  rel={secondaryCta.newTab ? "noopener noreferrer" : undefined}
                  $block
                >
                  {secondaryCta.label}
                </ButtonLink>
              )}
            </BookingPanel>
          </Stack>
        </HeroColumns>
      </ServiceSection>
    </Hero>
  );
}

const CardGrid = styled.div<{ $columns: 2 | 3 }>`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
  gap: 16px;
  @media (max-width: 950px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 560px) { grid-template-columns: 1fr; }
`;

const Card = styled(Stack)`
  padding: clamp(20px, 3vw, 30px);
  background: ${({ theme }) => theme.colors.warmParchment};
  border-radius: ${({ theme }) => theme.radius.md};
  h3 { margin: 0; font-size: 20px; line-height: 1.3; color: ${({ theme }) => theme.colors.accent}; }
  > svg { color: ${({ theme }) => theme.colors.tan}; }
  > ul { border: 0; padding: 0; }
  > ul > li { border: 0; padding: 4px 0; }
`;

const CardHighlight = styled.p`
  margin: 0;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.brown};
`;

const CardText = styled(Lead)`
  font-size: 16px;
`;

const CardCallout = styled(Stack)`
  padding: 12px 14px;
  border-left: 2px solid ${({ theme }) => theme.colors.tan};
  background: ${({ theme }) => theme.colors.warmWhite};
  strong { color: ${({ theme }) => theme.colors.accent}; }
  p { font-size: 15px; }
`;

type ServiceCard = {
  title: string;
  icon?: ReactNode;
  highlight?: string;
  items?: string[];
  description?: string;
  callout?: { title: string; body: string };
};

export function ServiceInclusionCards({ items, columns = 3 }: { items: ServiceCard[]; columns?: 2 | 3 }) {
  return (
    <CardGrid $columns={columns}>
      {items.map(({ title, items: points, icon, highlight, description, callout }) => (
        <Card as="article" key={title} $gap={14}>
          {icon}
          <h3>{title}</h3>
          {highlight && <CardHighlight>{highlight}</CardHighlight>}
          {points && <CheckList items={points} />}
          {description && <CardText>{description}</CardText>}
          {callout && (
            <CardCallout $gap={4}>
              <strong>{callout.title}</strong>
              <Lead>{callout.body}</Lead>
            </CardCallout>
          )}
        </Card>
      ))}
    </CardGrid>
  );
}

export function ServiceLineIcon({ path, size }: { path: string; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

const Timeline = styled.ol<{ $columns: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
  gap: 32px 0;
  list-style: none;
  margin: 0;
  padding: 0;
  li {
    position: relative;
    min-width: 0;
    padding-right: clamp(14px, 3vw, 32px);
  }
  li::before {
    content: "";
    position: absolute;
    top: 16px;
    left: 0;
    right: 0;
    height: 1px;
    background: var(--service-line, ${({ theme }) => theme.colors.line});
  }
  li:nth-child(${({ $columns }) => $columns}n)::before,
  li:last-child::before { right: auto; width: 32px; }
  .number {
    position: relative;
    display: grid;
    place-items: center;
    width: 33px;
    height: 33px;
    margin-bottom: 14px;
    border: 1px solid var(--service-line, ${({ theme }) => theme.colors.line});
    border-radius: 50%;
    background: var(--service-marker, ${({ theme }) => theme.colors.page});
    font-size: 12px;
    font-weight: 600;
  }
  .stage-label {
    color: var(--service-muted, ${({ theme }) => theme.colors.brown});
    font-size: 13px;
    font-weight: 600;
  }
  h3 { font-size: 19px; line-height: 1.35; margin: 0; }
  p {
    margin: 0;
    line-height: 1.6;
    color: var(--service-muted, ${({ theme }) => theme.colors.muted});
  }
  ${({ theme }) => theme.mobile} {
    grid-template-columns: 1fr;
    gap: 0;
    li { padding: 0 0 24px 50px; }
    li:last-child { padding-bottom: 0; }
    li::before, li:nth-child(${({ $columns }) => $columns}n)::before {
      top: 0;
      bottom: 0;
      left: 16px;
      right: auto;
      width: 1px;
      height: auto;
    }
    li:last-child::before { display: none; }
    .number { position: absolute; left: 0; top: 0; }
  }
`;

export function CoachingJourney({ steps, columns = 3 }: { steps: Stage[]; columns?: number }) {
  return (
    <Timeline $columns={columns}>
      {steps.map(({ title, body, label }, index) => (
        <li key={title}>
          <span className="number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <Stack $gap={8}>
            {label && <span className="stage-label">{label}</span>}
            <h3>{title}</h3>
            <p>{body}</p>
          </Stack>
        </li>
      ))}
    </Timeline>
  );
}

const FeatureBand = styled.section`
  background: ${({ theme }) => theme.colors.softSand};
  --service-line: ${({ theme }) => theme.colors.tan};
  --service-marker: ${({ theme }) => theme.colors.softSand};
`;

const SupportNote = styled(Lead)`
  border-top: 1px solid ${({ theme }) => theme.colors.line};
  padding-top: 14px;
  font-size: 15px;
`;

export function FeaturedSupportSection({ title, lead, steps, note }: {
  title: string;
  lead: string;
  steps: Stage[];
  note: string;
}) {
  return (
    <FeatureBand aria-labelledby="featured-support">
      <ServiceSection>
        <Stack $gap={26}>
          <Stack $gap={12}>
            <ServiceHeading id="featured-support">{title}</ServiceHeading>
            <Lead $max={760}>{lead}</Lead>
          </Stack>
          <CoachingJourney steps={steps} columns={4} />
          <SupportNote $max={900}>{note}</SupportNote>
        </Stack>
      </ServiceSection>
    </FeatureBand>
  );
}

const Milestones = styled.div<{ $hasConnector: boolean }>`
  display: grid;
  grid-template-columns: ${({ $hasConnector }) => $hasConnector
    ? "minmax(0, 1fr) auto minmax(0, 1fr)"
    : "repeat(2, minmax(0, 1fr))"};
  gap: 16px;
  align-items: stretch;
  article {
    background: ${({ theme }) => theme.colors.warmParchment};
    padding: clamp(18px, 3vw, 28px);
    border-radius: ${({ theme }) => theme.radius.md};
  }
  h3 { margin: 0; font-size: clamp(20px, 2.4vw, 25px); color: ${({ theme }) => theme.colors.accent}; }
  > span { align-self: center; justify-self: center; font-weight: 700; color: ${({ theme }) => theme.colors.accent}; }
  ${({ theme }) => theme.mobile} { grid-template-columns: 1fr; gap: 10px; }
`;

export function ProgramCompletion({ title, lead, first, second, connector, note, tone = "default" }: {
  title: string;
  lead?: string;
  first: Stage;
  second: Stage;
  connector?: string;
  note?: string;
  tone?: "sand" | "default";
}) {
  const Surface = tone === "sand" ? FeatureBand : "section";
  return (
    <Surface aria-labelledby="program-completion">
      <ServiceSection>
        <Stack $gap={20}>
          <ServiceHeading id="program-completion">{title}</ServiceHeading>
          {lead && <Lead>{lead}</Lead>}
          <Milestones $hasConnector={Boolean(connector)}>
            <Stack as="article" $gap={8}>
              <h3>{first.title}</h3>
              <Lead>{first.body}</Lead>
            </Stack>
            {connector && <span>{connector}</span>}
            <Stack as="article" $gap={8}>
              <h3>{second.title}</h3>
              <Lead>{second.body}</Lead>
            </Stack>
          </Milestones>
          {note && <Lead><strong>{note}</strong></Lead>}
        </Stack>
      </ServiceSection>
    </Surface>
  );
}

const Facts = styled.dl`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin: 0;
  > div { border-top: 1px solid ${({ theme }) => theme.colors.line}; padding-top: 12px; }
  dt { font-weight: 600; }
  dd { margin: 5px 0 0; color: ${({ theme }) => theme.colors.muted}; line-height: 1.55; }
  @media (max-width: 950px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 560px) { grid-template-columns: 1fr; }
`;

export function ProgramDetails({ items }: { items: Fact[] }) {
  return <Facts>{items.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</Facts>;
}

const FaqItem = styled.details`
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};
  summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 16px 0;
    min-height: 44px;
    cursor: pointer;
    font-weight: 600;
    line-height: 1.5;
    list-style: none;
  }
  summary::-webkit-details-marker { display: none; }
  .marker {
    font-size: 21px;
    font-weight: 400;
    color: ${({ theme }) => theme.colors.accent};
  }
  .marker::before { content: "+"; }
  &[open] .marker::before { content: "−"; }
  p { padding-bottom: 16px; }
`;

export function FAQAccordion({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div>
      {items.map(({ question, answer }) => (
        <FaqItem key={question}>
          <summary>{question}<span className="marker" aria-hidden="true" /></summary>
          <Lead $max={760}>{answer}</Lead>
        </FaqItem>
      ))}
    </div>
  );
}

const ConversionInner = styled(ServiceSection)`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 22px;
  ${({ theme }) => theme.mobile} { > a { width: 100%; } }
`;

export function ConversionCTA({ title, text, cta, tone = "dark" }: {
  title: string;
  text?: string;
  cta: Cta;
  tone?: "light" | "dark";
}) {
  const Surface = tone === "light" ? ServiceTint : DarkBand;
  const Heading = tone === "light" ? ServiceHeading : H2;
  return (
    <Surface as="section" aria-labelledby="conversion-title">
      <ConversionInner>
        <Stack $gap={12}>
          <Heading id="conversion-title">{title}</Heading>
          {text && <BandCopy>{text}</BandCopy>}
        </Stack>
        <ButtonLink $variant={tone === "light" ? "primary" : "light"} href={cta.href}>{cta.label}</ButtonLink>
      </ConversionInner>
    </Surface>
  );
}
