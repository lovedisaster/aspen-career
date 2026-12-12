"use client";

import styled from "styled-components";
import { enquiryPath, interviewToolboxSample } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";
import { asset } from "@/lib/asset";
import {
  CoachingJourney,
  ConversionCTA,
  ProgramHero,
  ServiceColumns,
  ServiceHeading,
  ServiceInclusionCards,
  ServiceLandingPage,
  ServiceLineIcon,
  ServiceSection,
  ServiceTint,
} from "../ServiceLanding";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { ButtonLink, CheckList, Eyebrow, Lead, RoundedPanel, Stack } from "../ui";

const ResourceSection = styled(ServiceSection)`
  padding-block-start: 0;
  scroll-margin-top: 96px;
`;

const ResourcePanel = styled(RoundedPanel)`
  padding: clamp(22px, 4vw, 44px);
`;

const ResourceColumns = styled(ServiceColumns)`
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  align-items: center;
  gap: clamp(24px, 4vw, 56px);
  ${({ theme }) => theme.mobile} { grid-template-columns: minmax(0, 1fr); }
`;

const ToolboxCover = styled.img`
  display: block;
  width: min(100%, 340px);
  height: auto;
  margin-inline: auto;
  border: 1px solid ${({ theme }) => theme.colors.lineSoft};
  border-radius: ${({ theme }) => theme.radius.md};
`;

const SampleAction = styled(ButtonLink)`
  align-self: flex-start;
  gap: 10px;
  ${({ theme }) => theme.mobile} { width: 100%; }
`;

const SampleNote = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.brown};
`;

const documentIcon = "M5 3h9l5 5v13H5V3Zm9 0v5h5M8 12h8m-8 4h6";
const icons = [
  "M5 3h9l5 5v13H5v-4m9-14v5h5M9 11a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm2 4 2 2",
  "M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14",
  "M3 4h13v10H8l-5 4V4Zm15 4h3v12l-4-3h-5",
  "M9 5H5v16h14V5h-4M9 3h6v4H9zM8 13l3 3 5-6",
];

export function InterviewCoachingPage({ price, tax }: { price: string; tax?: string }) {
  const { t, href } = useI18n();
  const { labels } = t.services;
  const page = t.services.details["interview-coaching"];
  const cta = { href: href(enquiryPath("interview-coaching")), label: t.enquiry.enquire };

  return (
    <>
      <SiteHeader current="services" />
      <ServiceLandingPage>
        <ProgramHero
          category={labels.individual}
          title={page.title}
          headline={page.headline}
          description={page.overview}
          highlights={page.highlights.map((item, index) => ({
            ...item,
            icon: <ServiceLineIcon path={icons[index]} size={24} />,
          }))}
          investment={{ label: labels.investment, value: price, tax }}
          cta={cta}
        />

        <ResourceSection as="section" id="interview-toolbox-sample" aria-labelledby="interview-sample-title">
          <ResourcePanel>
            <Stack $gap={24}>
              <Eyebrow>{page.sample.label}</Eyebrow>
              <ResourceColumns>
                <ToolboxCover
                  src={asset(interviewToolboxSample.cover)}
                  alt={page.sample.coverAlt}
                  width={679}
                  height={960}
                  loading="lazy"
                />
                <Stack $gap={18}>
                  <ServiceHeading id="interview-sample-title">{page.sample.title}</ServiceHeading>
                  <Lead>{page.sample.description}</Lead>
                  <Lead>{page.sample.personalisation}</Lead>
                  <SampleAction href={asset(interviewToolboxSample.pdf)} target="_blank" rel="noopener noreferrer">
                    <ServiceLineIcon path={documentIcon} size={19} />
                    {page.sample.action}
                  </SampleAction>
                  <SampleNote>{page.sample.note}</SampleNote>
                </Stack>
              </ResourceColumns>
            </Stack>
          </ResourcePanel>
        </ResourceSection>

        <ServiceTint as="section" aria-labelledby="interview-coaching-process">
          <ServiceSection>
            <Stack $gap={28}>
              <ServiceHeading id="interview-coaching-process">{page.processTitle}</ServiceHeading>
              <CoachingJourney steps={page.steps} />
            </Stack>
          </ServiceSection>
        </ServiceTint>

        <ServiceSection as="section" aria-labelledby="interview-toolbox-title">
          <Stack $gap={28}>
            <Stack $gap={12}>
              <ServiceHeading id="interview-toolbox-title">{page.extraTitle}</ServiceHeading>
              <Lead $max={760}>{page.extraBody}</Lead>
            </Stack>
            <ServiceInclusionCards items={page.toolbox} />
          </Stack>
        </ServiceSection>

        <ServiceSection as="section">
          <ServiceColumns>
            <Stack $gap={14}>
              <ServiceHeading>{labels.who}</ServiceHeading>
              <CheckList items={page.who} />
            </Stack>
            <Stack $gap={14}>
              <ServiceHeading>{labels.outcomes}</ServiceHeading>
              <CheckList items={page.outcomes} />
            </Stack>
          </ServiceColumns>
        </ServiceSection>

        <ConversionCTA title={page.cta.title} text={page.cta.body} cta={cta} tone="light" />
      </ServiceLandingPage>
      <SiteFooter />
    </>
  );
}
