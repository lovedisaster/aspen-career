"use client";

import styled from "styled-components";
import { careerRoadmapSlug, roadmapEnquiryPath, roadmapPayment, roadmapSample } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";
import { asset } from "@/lib/asset";
import {
  CoachingJourney,
  ConversionCTA,
  FAQAccordion,
  ProgramHero,
  ServiceColumns,
  ServiceHeading,
  ServiceInclusionCards,
  ServiceInclusionsBand,
  ServiceLandingPage,
  ServiceLineIcon,
  ServiceSection,
  ServiceTint,
} from "../ServiceLanding";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { ButtonLink, CheckList, Lead, RoundedPanel, Stack } from "../ui";

const AnchoredSection = styled(ServiceSection)`
  scroll-margin-top: 94px;
`;

const SampleColumns = styled(ServiceColumns)<{ $withCover: boolean }>`
  row-gap: 24px;
  grid-template-areas: ${({ $withCover }) => $withCover ? '"intro cover" "contents cover"' : '"intro intro" "contents contents"'};

  > header { grid-area: intro; max-width: 760px; }
  > img { grid-area: cover; align-self: start; }
  > div { grid-area: contents; max-width: 760px; }

  ${({ theme }) => theme.mobile} {
    grid-template-areas: ${({ $withCover }) => $withCover ? '"intro" "cover" "contents"' : '"intro" "contents"'};
  }
`;

const SampleCover = styled.img`
  display: block;
  width: min(100%, 360px);
  height: auto;
  margin-inline: auto;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.line};
`;

const SampleAction = styled(ButtonLink)`
  align-self: flex-start;
`;

const SampleNote = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 14px;
  line-height: 1.6;
`;

const Audience = styled(ServiceColumns)`
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr);
  ${({ theme }) => theme.mobile} { grid-template-columns: 1fr; }
`;

const Example = styled(RoundedPanel)`
  width: min(100%, 620px);
  h3, dl, dd { margin: 0; }
  dl { margin-block: 12px 0; }
  dl > div {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 16px;
    padding: 10px 0;
    border-top: 1px solid ${({ theme }) => theme.colors.line};
  }
  dl > div:last-child { font-weight: 700; }
`;

const icons = [
  "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.5 5.5-2 5-5 2 2-5 5-2Z",
  "M5 8h14v12H5zM9 8V5h6v3M5 13h14m-8-1v2h2v-2",
  "M4 19h16M7 15v-4m5 4V8m5 7V5",
  "M5 5h14v15H5zM8 3v4m8-4v4M5 10h14m-10 4h2m2 0h2m-6 3h2",
];

export function CareerRoadmapPage({ price, tax, lead, showSample }: {
  price: string;
  tax?: string;
  lead: string;
  showSample: boolean;
}) {
  const { t, href } = useI18n();
  const product = t.services.details[careerRoadmapSlug];
  const checkout = roadmapPayment.checkoutUrl;
  const cta = checkout
    ? { href: checkout, label: t.nav.roadmap }
    : { href: href(roadmapEnquiryPath), label: product.purchase.contact };
  const sampleCta = showSample
    ? { href: asset(roadmapSample.pdf), label: product.sample.cta, newTab: true }
    : undefined;

  return (
    <>
      <SiteHeader current="services" />
      <ServiceLandingPage>
        <ProgramHero
          category={product.category}
          title={product.title}
          headline={product.headline}
          description={lead}
          highlights={product.highlights}
          investment={{ label: product.investment, value: price, tax }}
          cta={cta}
          secondaryCta={sampleCta}
        />

        <ServiceTint as="section" aria-labelledby="roadmap-benefits">
          <ServiceSection>
            <Stack $gap={28}>
              <ServiceHeading id="roadmap-benefits">{product.benefits.title}</ServiceHeading>
              <ServiceInclusionCards columns={2} items={product.benefits.items.map((item, index) => ({
                ...item,
                icon: <ServiceLineIcon path={icons[index]} size={28} />,
              }))} />
            </Stack>
          </ServiceSection>
        </ServiceTint>

        <ServiceInclusionsBand as="section" aria-labelledby="roadmap-inclusions">
          <AnchoredSection id="whats-included">
            <Stack $gap={28}>
              <ServiceHeading id="roadmap-inclusions">{product.included.title}</ServiceHeading>
              <ServiceInclusionCards items={product.included.items} />
            </Stack>
          </AnchoredSection>
        </ServiceInclusionsBand>

        <ServiceTint as="section" aria-labelledby="roadmap-sample-title">
          <AnchoredSection id="sample-report">
            <SampleColumns $withCover={showSample}>
              <Stack as="header" $gap={18}>
                <ServiceHeading id="roadmap-sample-title">{product.sample.title}</ServiceHeading>
                <Lead>{product.sample.lead}</Lead>
                {sampleCta && (
                  <>
                    <SampleAction href={sampleCta.href} target="_blank" rel="noopener noreferrer">
                      {sampleCta.label}
                    </SampleAction>
                    <SampleNote>{product.sample.note}</SampleNote>
                  </>
                )}
              </Stack>
              {showSample && (
                <SampleCover
                  src={asset(roadmapSample.cover)}
                  alt={product.sample.coverAlt}
                  width={893}
                  height={1263}
                  loading="lazy"
                />
              )}
              <Stack $gap={12}>
                <strong>{product.sample.contents}</strong>
                <CheckList items={product.sample.items} />
              </Stack>
            </SampleColumns>
          </AnchoredSection>
        </ServiceTint>

        <ServiceSection as="section" aria-labelledby="roadmap-audience">
          <Audience>
            <Stack $gap={12}>
              <ServiceHeading id="roadmap-audience">{product.audience.title}</ServiceHeading>
              <Lead>{product.audience.lead}</Lead>
            </Stack>
            <CheckList items={product.audience.items} />
          </Audience>
        </ServiceSection>

        <ServiceTint as="section" aria-labelledby="roadmap-process">
          <ServiceSection>
            <Stack $gap={28}>
              <ServiceHeading id="roadmap-process">{product.process.title}</ServiceHeading>
              <CoachingJourney columns={4} steps={product.process.items} />
            </Stack>
          </ServiceSection>
        </ServiceTint>

        <ServiceSection as="section" aria-labelledby="roadmap-upgrade">
          <Stack $gap={24}>
            <ServiceHeading id="roadmap-upgrade">{product.upgrade.title}</ServiceHeading>
            <ServiceInclusionCards items={product.upgrade.items} />
            <Example>
              <h3>{product.upgrade.example.title}</h3>
              <dl>
                {product.upgrade.example.items.map(({ label, amount }) => (
                  <div key={label}><dt>{label}</dt><dd>{amount}</dd></div>
                ))}
              </dl>
            </Example>
            <Lead>{product.upgrade.note}</Lead>
          </Stack>
        </ServiceSection>

        <ServiceTint as="section" aria-labelledby="roadmap-faq">
          <ServiceSection>
            <Stack $gap={24}>
              <ServiceHeading id="roadmap-faq">{product.faqTitle}</ServiceHeading>
              <FAQAccordion items={product.faq} />
            </Stack>
          </ServiceSection>
        </ServiceTint>

        <ConversionCTA title={product.purchase.title} text={checkout ? product.purchase.lead : product.purchase.unavailable} cta={cta} />
      </ServiceLandingPage>
      <SiteFooter />
    </>
  );
}
