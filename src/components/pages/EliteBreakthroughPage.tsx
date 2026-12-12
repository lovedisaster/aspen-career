"use client";

import styled from "styled-components";
import { enquiryPath } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";
import {
  ConversionCTA, FAQAccordion, FeaturedSupportSection, ProgramCompletion, ProgramHero,
  ServiceColumns, ServiceHeading, ServiceInclusionCards, ServiceInclusionsBand,
  ServiceLandingPage, ServiceLineIcon, ServiceSection, ServiceTint,
} from "../ServiceLanding";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { CheckList, Stack } from "../ui";

const ReadinessColumns = styled(ServiceColumns)`
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr);
  ${({ theme }) => theme.mobile} { grid-template-columns: 1fr; }
`;

const highlightIconPaths = [
  "M5 5h14v15H5zM8 3v4m8-4v4M5 10h14m-10 4h2m2 0h2m-6 3h2",
  "M4 6h16v11h-9l-5 3v-3H4zM8 11l2 2 5-4",
  "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 4v5l3 2",
  "M7 3h7l4 4v14H6V3h1Zm7 0v5h4M9 14l2 2 4-4",
];

const iconPaths: Record<string, string> = {
  strategy: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.5 5.5-2 5-5 2 2-5 5-2Z",
  application: "M7 3h7l4 4v14H6V3h1Zm7 0v5h4M9 12h6m-6 4h6",
  interview: "M4 5h16v12h-9l-5 4v-4H4V5Zm4 5h8m-8 3h5",
  development: "M3 20h18M6 17v-4m6 4V9m6 8V5M5 10l6-4 6-3",
  transition: "M5 6h8l5 6-5 6H5l5-6-5-6Zm8 6h7",
  support: "M4 13a8 8 0 0 1 16 0v3a3 3 0 0 1-3 3h-3m-10-6h4v5H5a1 1 0 0 1-1-1v-4Zm16 0h-4v5h3a1 1 0 0 0 1-1v-4Z",
};

export function EliteBreakthroughPage({ price, tax }: { price: string; tax?: string }) {
  const { t, href } = useI18n();
  const program = t.services.details["elite-breakthrough"];
  const investment = { label: program.investmentLabel, value: price, tax };
  const cta = { href: href(enquiryPath("elite-breakthrough")), label: t.enquiry.enquire };

  return (
    <>
      <SiteHeader current="services" />
      <ServiceLandingPage>
        <ProgramHero
          category={t.services.labels.signature}
          title={program.title}
          headline={program.headline}
          description={program.lead}
          clarification={program.clarification}
          highlights={program.highlights.map((highlight, index) => ({
            ...highlight,
            icon: <ServiceLineIcon path={highlightIconPaths[index]} size={24} />,
          }))}
          investment={investment}
          cta={cta}
        />

        <ServiceInclusionsBand>
          <ServiceSection as="section" aria-labelledby="elite-included">
            <Stack $gap={22}>
              <ServiceHeading id="elite-included">{t.services.labels.included}</ServiceHeading>
              <ServiceInclusionCards items={program.included.map(({ icon, ...item }) => ({
                ...item,
                icon: <ServiceLineIcon path={iconPaths[icon]} size={28} />,
              }))} />
            </Stack>
          </ServiceSection>
        </ServiceInclusionsBand>

        <FeaturedSupportSection {...program.interviewSupport} />

        <ProgramCompletion {...program.completion} />

        <ServiceTint>
          <ServiceSection>
            <ReadinessColumns>
              <Stack as="section" aria-labelledby="elite-audience" $gap={16}>
                <ServiceHeading id="elite-audience">{t.services.labels.who}</ServiceHeading>
                <CheckList items={program.who} />
              </Stack>
              <Stack as="section" aria-labelledby="elite-faq" $gap={16}>
                <ServiceHeading id="elite-faq">{program.faqLabel}</ServiceHeading>
                <FAQAccordion items={program.faq} />
              </Stack>
            </ReadinessColumns>
          </ServiceSection>
        </ServiceTint>

        <ConversionCTA title={program.conversion.title} cta={cta} />
      </ServiceLandingPage>
      <SiteFooter />
    </>
  );
}
