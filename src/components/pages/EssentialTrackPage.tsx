"use client";

import styled from "styled-components";
import { enquiryPath, routes, servicePath } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";
import {
  ConversionCTA, FAQAccordion, ProgramHero, ServiceColumns, ServiceHeading, ServiceInclusionCards,
  ServiceInclusionsBand, ServiceLandingPage, ServiceLineIcon, ServiceSection, ServiceTint,
} from "../ServiceLanding";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { ButtonLink, ButtonRow, CheckList, Eyebrow, Lead, Stack, TextLink } from "../ui";

const DurationBand = styled.section`
  background: ${({ theme }) => theme.colors.softSand};
`;

const UpgradeRoutes = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);
  gap: 12px;
  align-items: center;
  .current {
    margin: 0;
    padding: 14px;
    border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.onAccent};
    font-weight: 600;
  }
  ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
  li { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 8px; }
  li span { color: ${({ theme }) => theme.colors.brown}; }
  li a {
    padding: 12px;
    border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.warmWhite};
  }
  @media (max-width: 380px) { grid-template-columns: 1fr; }
`;

const iconPaths: Record<string, string> = {
  application: "M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6",
  coaching: "M12 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 20v-2a6 6 0 0 1 12 0v2H6z",
  calendar: "M5 5h14v15H5zM8 3v4m8-4v4M5 10h14m-10 4h2m2 0h2m-6 3h2",
  support: "M4 5h16v12h-9l-5 4v-4H4zM8 10h8m-8 3h5",
  direction: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.5 5.5-2 5-5 2 2-5 5-2Z",
  interview: "M5 18v-3m5 3v-6m5 6V9m5 9V5M3 21h18",
};

export function EssentialTrackPage({ price, tax }: { price: string; tax?: string }) {
  const { t, href } = useI18n();
  const program = t.services.details["essential-track"];
  const cta = { href: href(enquiryPath("essential-track")), label: t.enquiry.enquire };
  const { upgrade } = program;
  const higherTiers = ["progressive-coaching", "elite-breakthrough"] as const;

  return (
    <>
      <SiteHeader current="services" />
      <ServiceLandingPage>
        <ProgramHero
          category={`${t.services.labels.signature} · 01`}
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
          <ServiceSection as="section" aria-labelledby="essential-included">
            <Stack $gap={22}>
              <ServiceHeading id="essential-included">{program.inclusionsLabel}</ServiceHeading>
              <ServiceInclusionCards items={program.included.map(({ icon, ...item }) => ({
                ...item,
                icon: <ServiceLineIcon path={iconPaths[icon]} size={28} />,
              }))} />
            </Stack>
          </ServiceSection>
        </ServiceInclusionsBand>

        <ServiceSection as="section" aria-labelledby="essential-audience">
          <Stack $gap={22}>
            <ServiceHeading id="essential-audience">{program.audienceLabel}</ServiceHeading>
            <ServiceInclusionCards items={program.audience.map(({ icon, ...profile }) => ({
              ...profile,
              icon: <ServiceLineIcon path={iconPaths[icon]} size={26} />,
            }))} />
          </Stack>
        </ServiceSection>

        <DurationBand aria-labelledby="essential-duration">
          <ServiceSection>
            <Stack $gap={14}>
              <ServiceHeading id="essential-duration">{program.duration.title}</ServiceHeading>
              <Lead $max={780}>{program.duration.body}</Lead>
            </Stack>
          </ServiceSection>
        </DurationBand>

        <ServiceTint>
          <ServiceSection as="section" aria-labelledby="essential-upgrade">
            <Stack $gap={24}>
              <Stack $gap={12}>
                <Eyebrow>{upgrade.label}</Eyebrow>
                <ServiceHeading id="essential-upgrade">{upgrade.title}</ServiceHeading>
                <Lead $max={780}>{upgrade.lead}</Lead>
              </Stack>
              <ServiceColumns>
                <CheckList items={upgrade.items} />
                <UpgradeRoutes aria-label={upgrade.label}>
                  <p className="current">{program.title}</p>
                  <ul role="list">
                    {higherTiers.map((slug) => (
                      <li key={slug}>
                        <span aria-hidden="true">→</span>
                        <TextLink href={href(servicePath(slug))}>{t.services.details[slug].title}</TextLink>
                      </li>
                    ))}
                  </ul>
                </UpgradeRoutes>
              </ServiceColumns>
              <ButtonRow>
                <ButtonLink href={href(`${routes.services}#compare`)} $variant="outline">{t.services.comparison.title}</ButtonLink>
              </ButtonRow>
            </Stack>
          </ServiceSection>
        </ServiceTint>

        <ServiceSection as="section" aria-labelledby="essential-faq">
          <Stack $gap={16}>
            <ServiceHeading id="essential-faq">{program.faqLabel}</ServiceHeading>
            <FAQAccordion items={program.faq} />
          </Stack>
        </ServiceSection>

        <ConversionCTA title={program.conversion.title} text={program.conversion.text} cta={cta} tone="light" />
      </ServiceLandingPage>
      <SiteFooter />
    </>
  );
}
