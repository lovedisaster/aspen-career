"use client";

import styled from "styled-components";
import { careerRoadmapSlug, isServiceSlug, routes, servicePath, type ServiceSlug } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";
import { getOfferPrice } from "@/lib/offerPricing";
import { PageHero, SectionHeading, Steps } from "../sections";
import { ServiceCards, ServiceGroup } from "../ServiceCards";
import { ServiceOverview, serviceSectionIds } from "../ServiceOverview";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { ButtonLink, ButtonRow, CheckList, Container, H2, Lead, Stack, TextLink } from "../ui";
import { CareerRoadmapPage } from "./CareerRoadmapPage";
import { EliteBreakthroughPage } from "./EliteBreakthroughPage";
import { EssentialTrackPage } from "./EssentialTrackPage";
import { ProgressiveCoachingPage } from "./ProgressiveCoachingPage";

const Section = styled(Container)`
  padding-block: 56px;
  scroll-margin-top: 104px;
  > p { margin: 0; line-height: 1.65; }
  ${({ theme }) => theme.mobile} { padding-block: 34px; }
`;

const AltBand = styled.div`
  background: ${({ theme }) => theme.colors.parchment};
`;

const CompareTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  th, td {
    padding: 13px 12px;
    text-align: left;
    vertical-align: top;
    border-bottom: 1px solid ${({ theme }) => theme.colors.lineSoft};
    line-height: 1.5;
    overflow-wrap: anywhere;
  }
  thead { background: ${({ theme }) => theme.colors.parchment}; }
  th[scope="row"] { font-weight: 600; }
  ${({ theme }) => theme.mobile} { display: none; }
`;

const CompareCards = styled.div`
  display: none;
  ${({ theme }) => theme.mobile} {
    display: grid;
    gap: 14px;
    article {
      padding: 20px;
      border: 1px solid ${({ theme }) => theme.colors.line};
      border-radius: ${({ theme }) => theme.radius.md};
      background: ${({ theme }) => theme.colors.paper};
    }
    h3, dl, dd { margin: 0; }
    dl { margin-top: 12px; }
    dl > div {
      display: grid;
      grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
      padding: 9px 0;
      gap: 10px;
      border-top: 1px solid ${({ theme }) => theme.colors.lineSoft};
      font-size: 14px;
      line-height: 1.55;
    }
    dt { font-weight: 600; }
  }
`;

const DetailColumns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr);
  gap: 40px;
  align-items: start;
  > :only-child { grid-column: 1 / -1; }
  p { margin: 0; line-height: 1.65; }
  ${({ theme }) => theme.mobile} {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

const Investment = styled(Stack)`
  padding: 24px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.parchment};
  h2 { font-size: 24px; }
  strong { font-size: 28px; color: ${({ theme }) => theme.colors.accent}; }
`;

const PackagePrices = styled.dl`
  margin: 0;
  > div {
    padding-block: 10px;
    border-top: 1px solid ${({ theme }) => theme.colors.line};
  }
  dt { font-weight: 600; }
  dd { margin: 0; }
`;

function ProgramComparison() {
  const { t, href } = useI18n();
  const { comparison, labels } = t.services;
  const programs = t.home.programs.items;
  const rows = [
    {
      label: labels.investment,
      values: programs.map((offer) => {
        const { prefix, amount, tax } = getOfferPrice(offer, t.common);
        return [prefix, amount, tax].filter(Boolean).join(" ");
      }),
    },
    comparison.bestFor,
    ...comparison.rows,
  ];

  return (
    <Section as="section" id="compare" aria-labelledby="compare-title">
      <Stack $gap={20}>
        <H2 id="compare-title">{comparison.title}</H2>
        <Lead>{comparison.lead}</Lead>
        <CompareTable aria-labelledby="compare-title">
          <thead>
            <tr>
              <th scope="col">{comparison.feature}</th>
              {programs.map((offer) => (
                <th key={offer.slug} scope="col">
                  {isServiceSlug(offer.slug) ? <TextLink href={href(servicePath(offer.slug))}>{offer.title}</TextLink> : offer.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {row.values.map((value, index) => <td key={programs[index].slug}>{value || "—"}</td>)}
              </tr>
            ))}
          </tbody>
        </CompareTable>
        <CompareCards>
          {programs.map((offer, index) => (
            <article key={offer.slug}>
              <h3>{isServiceSlug(offer.slug) ? <TextLink href={href(servicePath(offer.slug))}>{offer.title}</TextLink> : offer.title}</h3>
              <dl>
                {rows.filter((row) => row.values[index]).map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.values[index]}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </CompareCards>
        <Lead>{comparison.priceNote}</Lead>
      </Stack>
    </Section>
  );
}

export function ServicesPage({ showRoadmapSample }: { showRoadmapSample: boolean }) {
  const { t, href } = useI18n();
  const { labels, framework, comparison } = t.services;
  const groups = [
    { group: t.home.services, id: serviceSectionIds.individual },
    { group: t.home.programs, id: serviceSectionIds.signature },
  ];
  return (
    <>
      <SiteHeader current="services" />
      <main>
        <Section as="section" aria-labelledby="services-title">
          <ServiceOverview titleId="services-title" pageHeading />
        </Section>
        {groups.map(({ group, id }) => (
          <Section id={id} key={id}>
            <ServiceGroup $signature={group === t.home.programs}>
              <SectionHeading eyebrow={group.eyebrow} title={group.title} lead={group.lead} />
              <ServiceCards items={group.items} detailLabel={labels.view} showRoadmapSample={showRoadmapSample} />
            </ServiceGroup>
          </Section>
        ))}
        <ProgramComparison />
        <AltBand>
          <Section as="section" id="pathway">
            <Stack $gap={20}>
              <H2>{framework.title}</H2>
              <Lead>{framework.lead}</Lead>
              <Steps items={framework.steps} min={290} />
              <ButtonRow>
                <ButtonLink href={href(routes.book)}>{t.nav.book}</ButtonLink>
                <ButtonLink href="#compare" $variant="outline">{comparison.title}</ButtonLink>
              </ButtonRow>
            </Stack>
          </Section>
        </AltBand>
      </main>
      <SiteFooter />
    </>
  );
}

export function ServiceDetailPage({ slug, showRoadmapSample }: { slug: ServiceSlug; showRoadmapSample: boolean }) {
  const { t, href } = useI18n();
  const { labels } = t.services;
  const offer = [...t.home.programs.items, ...t.home.services.items].find((item) => item.slug === slug);
  if (!offer) return null;
  const { prefix, amount, tax } = getOfferPrice(offer, t.common);
  const price = prefix ? `${prefix} ${amount}` : amount;
  switch (slug) {
    case careerRoadmapSlug:
      return <CareerRoadmapPage price={price} tax={tax} lead={offer.blurb} showSample={showRoadmapSample} />;
    case "essential-track":
      return <EssentialTrackPage price={price} tax={tax} />;
    case "progressive-coaching":
      return <ProgressiveCoachingPage price={price} tax={tax} />;
    case "elite-breakthrough":
      return <EliteBreakthroughPage price={price} tax={tax} />;
  }

  const detail = t.services.details[slug];
  const resumePricing = slug === "resume-coaching" ? t.services.details[slug].pricing : undefined;
  const packagePrices = resumePricing && [
    { name: resumePricing.basePackage, price: offer.price, tax: t.common.gst },
    ...resumePricing.bundles,
  ];

  return (
    <>
      <SiteHeader current="services" />
      <main>
        <PageHero eyebrow={labels.individual} title={detail.title} lead={detail.lead} compact />
        <Section as="section">
          <DetailColumns>
            <Stack $gap={16}>
              <H2>{labels.overview}</H2>
              <Lead>{detail.overview}</Lead>
              <H2>{labels.who}</H2>
              <CheckList items={detail.who} />
            </Stack>
            <Investment $gap={12}>
              <H2>{labels.investment}</H2>
              {resumePricing && packagePrices ? (
                <>
                  <PackagePrices>
                    {packagePrices.map(({ name, price, tax }) => (
                      <div key={name}>
                        <dt>{name}</dt>
                        <dd><strong>{price}</strong> {tax}</dd>
                      </div>
                    ))}
                  </PackagePrices>
                  <p>{resumePricing.currency}</p>
                </>
              ) : (
                <>
                  <p><strong>{offer.price}</strong> {t.common.gst}</p>
                  <p>{labels.individualTerms}</p>
                </>
              )}
              <ButtonLink href={href(routes.book)} $block>{t.nav.book}</ButtonLink>
            </Investment>
          </DetailColumns>
        </Section>
        <AltBand>
          <Section as="section">
            <Stack $gap={20}>
              <H2>{labels.process}</H2>
              <Steps items={detail.steps} min={290} />
            </Stack>
          </Section>
        </AltBand>
        <Section as="section">
          <DetailColumns>
            <Stack $gap={12}>
              <H2>{labels.included}</H2>
              <CheckList items={detail.included} />
            </Stack>
            <Stack $gap={12}>
              <H2>{labels.outcomes}</H2>
              <CheckList items={detail.outcomes} />
            </Stack>
          </DetailColumns>
        </Section>
        <AltBand>
          <Section as="section">
            <Stack $gap={20}>
              <H2>{detail.extraTitle}</H2>
              <Lead>{detail.extraBody}</Lead>
              <ButtonRow>
                <ButtonLink href={href(routes.book)}>{t.nav.book}</ButtonLink>
                <ButtonLink href={href(routes.services)} $variant="outline">
                  {labels.all}
                </ButtonLink>
              </ButtonRow>
            </Stack>
          </Section>
        </AltBand>
      </main>
      <SiteFooter />
    </>
  );
}
