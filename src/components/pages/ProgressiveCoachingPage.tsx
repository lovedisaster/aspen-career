"use client";

import styled from "styled-components";
import { enquiryPath, servicePath } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";
import {
  ConversionCTA, FAQAccordion, ProgramCompletion, ProgramHero, ServiceColumns, ServiceHeading,
  ServiceInclusionCards, ServiceInclusionsBand, ServiceLandingPage, ServiceLineIcon, ServiceSection, ServiceTint,
} from "../ServiceLanding";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { ButtonLink, ButtonRow, CheckList, Eyebrow, Lead, Stack } from "../ui";

const UpgradePath = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  gap: 10px;
  align-items: stretch;
  p {
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    margin: 0;
    padding: 14px 10px;
    border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.warmWhite};
    font-weight: 600;
  }
  p:first-child {
    background: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.onAccent};
  }
  span {
    align-self: center;
    color: ${({ theme }) => theme.colors.brown};
  }
`;

const iconPaths: Record<string, string> = {
  application: "M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6",
  coaching: "M12 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 20v-2a6 6 0 0 1 12 0v2H6z",
  calendar: "M5 5h14v15H5zM8 3v4m8-4v4M5 10h14m-10 4h2m2 0h2m-6 3h2",
  support: "M4 5h16v12h-9l-5 4v-4H4zM8 10h8m-8 3h5",
  direction: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.5 5.5-2 5-5 2 2-5 5-2Z",
  interview: "M5 18v-3m5 3v-6m5 6V9m5 9V5M3 21h18",
};

export function ProgressiveCoachingPage({ price, tax }: { price: string; tax?: string }) {
  const { t, href } = useI18n();
  const program = t.services.details["progressive-coaching"];
  const cta = { href: href(enquiryPath("progressive-coaching")), label: t.enquiry.enquire };
  const { upgrade } = program;

  return (
    <>
      <SiteHeader current="services" />
      <ServiceLandingPage>
        <ProgramHero
          category={`${t.services.labels.signature} · 02`}
          title={program.title}
          headline={program.headline}
          description={program.lead}
          highlights={program.highlights.map(({ icon, ...highlight }) => ({
            ...highlight,
            icon: <ServiceLineIcon path={iconPaths[icon]} size={24} />,
          }))}
          investment={{ label: program.investmentLabel, value: price, tax }}
          cta={cta}
        />

        <ServiceInclusionsBand>
          <ServiceSection as="section" aria-labelledby="progressive-included">
            <Stack $gap={22}>
              <ServiceHeading id="progressive-included">{program.inclusionsLabel}</ServiceHeading>
              <ServiceInclusionCards items={program.included.map(({ icon, ...item }) => ({
                ...item,
                icon: <ServiceLineIcon path={iconPaths[icon]} size={28} />,
              }))} />
            </Stack>
          </ServiceSection>
        </ServiceInclusionsBand>

        <ServiceSection as="section" aria-labelledby="progressive-audience">
          <Stack $gap={22}>
            <ServiceHeading id="progressive-audience">{program.audienceLabel}</ServiceHeading>
            <ServiceInclusionCards columns={2} items={program.audience.map(({ icon, ...profile }) => ({
              ...profile,
              icon: <ServiceLineIcon path={iconPaths[icon]} size={26} />,
            }))} />
          </Stack>
        </ServiceSection>

        <ProgramCompletion {...program.duration} tone="sand" />

        <ServiceTint>
          <ServiceSection as="section" aria-labelledby="progressive-upgrade">
            <Stack $gap={24}>
              <Stack $gap={12}>
                <Eyebrow>{upgrade.label}</Eyebrow>
                <ServiceHeading id="progressive-upgrade">{upgrade.title}</ServiceHeading>
                <Lead $max={780}>{upgrade.lead}</Lead>
              </Stack>
              <ServiceColumns>
                <CheckList items={upgrade.items} />
                <UpgradePath>
                  <p>{program.title}</p>
                  <span aria-hidden="true">→</span>
                  <p>{t.services.details["elite-breakthrough"].title}</p>
                </UpgradePath>
              </ServiceColumns>
              <ButtonRow>
                <ButtonLink href={href(servicePath("elite-breakthrough"))} $variant="outline">{upgrade.cta}</ButtonLink>
              </ButtonRow>
            </Stack>
          </ServiceSection>
        </ServiceTint>

        <ServiceSection as="section" aria-labelledby="progressive-faq">
          <Stack $gap={16}>
            <ServiceHeading id="progressive-faq">{program.faqLabel}</ServiceHeading>
            <FAQAccordion items={program.faq} />
          </Stack>
        </ServiceSection>

        <ConversionCTA title={program.conversion.title} text={program.conversion.text} cta={cta} tone="light" />
      </ServiceLandingPage>
      <SiteFooter />
    </>
  );
}
