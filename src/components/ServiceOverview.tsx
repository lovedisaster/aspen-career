"use client";

import styled from "styled-components";
import { routes } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";
import { ServiceLineIcon } from "./ServiceLanding";
import { Eyebrow, H2, Lead, RoundedPanel, Stack, TextLink } from "./ui";

export const serviceSectionIds = {
  individual: "individual-coaching",
  signature: "signature-programs",
} as const;

const OverviewPanel = styled(RoundedPanel)`
  display: grid;
  gap: clamp(20px, 2.6vw, 32px);
`;

const OverviewTitle = styled(H2)`
  font-size: clamp(27px, 3.6vw, 40px);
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

const ChoiceTitle = styled.h3`
  margin: 0;
  font-size: clamp(21px, 2.5vw, 28px);
  line-height: 1.2;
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

export function ServiceOverview({ titleId, pageHeading = false }: { titleId: string; pageHeading?: boolean }) {
  const { t, href } = useI18n();
  const overview = t.home.serviceOverview;

  return (
    <OverviewPanel>
      <Stack $gap={12}>
        <Eyebrow>{overview.eyebrow}</Eyebrow>
        <OverviewTitle as={pageHeading ? "h1" : "h2"} id={titleId}>{overview.title}</OverviewTitle>
        <Lead $max={880}>{overview.lead}</Lead>
      </Stack>

      <ServiceChoices>
        <ServiceChoice as="article" $gap={16}>
          <ServiceLineIcon size={35} path="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm0 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
          <ChoiceTitle as={pageHeading ? "h2" : "h3"}>{overview.individual.title}</ChoiceTitle>
          <Lead>{overview.individual.body}</Lead>
          <div>
            <TextLink href={`#${serviceSectionIds.individual}`}>
              {overview.individual.link} <span aria-hidden="true">↓</span>
            </TextLink>
          </div>
        </ServiceChoice>

        <ServiceChoice as="article" $gap={16} $signature>
          <ServiceLineIcon size={35} path="M7 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm10-14a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-3 3h-3a3 3 0 0 0-2 5l5 4a3 3 0 0 1-2 5h-2" />
          <ChoiceTitle as={pageHeading ? "h2" : "h3"}>{overview.signature.title}</ChoiceTitle>
          <Lead>{overview.signature.body}</Lead>
          <div>
            <TextLink href={`#${serviceSectionIds.signature}`} $light>
              {overview.signature.link} <span aria-hidden="true">↓</span>
            </TextLink>
          </div>
        </ServiceChoice>
      </ServiceChoices>

      <ServiceHelp as="div">
        <span>{overview.help}</span>
        <TextLink href={href(routes.roadmap)}>{t.nav.roadmap}</TextLink>
      </ServiceHelp>
    </OverviewPanel>
  );
}
