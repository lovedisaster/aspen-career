"use client";

import styled from "styled-components";
import { isServiceSlug, routes, servicePath, type ServiceSlug } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";
import { PageHero, Steps } from "../sections";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { ButtonLink, ButtonRow, CheckList, Container, H2, Lead, Stack, TextLink } from "../ui";

const Section = styled(Container)`
  padding-block: 56px;
  scroll-margin-top: 104px;
  > p { margin: 0; line-height: 1.65; }
  ${({ theme }) => theme.mobile} { padding-block: 34px; }
`;

const AltBand = styled.div`
  background: ${({ theme }) => theme.colors.parchment};
`;

const OfferList = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: 16px;
  margin: 0;
  padding: 0;
  li {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 24px;
    background: ${({ theme }) => theme.colors.paper};
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: ${({ theme }) => theme.radius.md};
  }
  h3, p { margin: 0; }
  p { line-height: 1.6; color: ${({ theme }) => theme.colors.muted}; }
  a { margin-top: auto; align-self: start; }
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

function ProgramComparison() {
  const { t, href } = useI18n();
  const { comparison, labels } = t.services;
  const programs = t.home.programs.items;
  const rows = [
    { label: labels.investment, values: programs.map((offer) => `${offer.price} ${t.common.gst}`) },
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
              {programs.map((offer) => <th key={offer.slug} scope="col">{offer.title}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {row.values.map((value, index) => <td key={programs[index].slug}>{value}</td>)}
              </tr>
            ))}
          </tbody>
        </CompareTable>
        <CompareCards>
          {programs.map((offer, index) => (
            <article key={offer.slug}>
              <h3>{isServiceSlug(offer.slug) ? <TextLink href={href(servicePath(offer.slug))}>{offer.title}</TextLink> : offer.title}</h3>
              <dl>
                {rows.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.values[index]}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </CompareCards>
        <Lead>{labels.programTerms}</Lead>
      </Stack>
    </Section>
  );
}

export function ServicesPage() {
  const { t, href } = useI18n();
  const { title, lead, labels, framework, comparison } = t.services;
  const groups = [t.home.services, t.home.programs];
  return (
    <>
      <SiteHeader current="services" />
      <main>
        <PageHero title={title} lead={lead} compact />
        {groups.map((group) => (
          <Section key={group.title} as="section">
            <Stack $gap={16}>
              <H2>{group.title}</H2>
              <Lead>{group.lead}</Lead>
              <OfferList>
                {group.items.map((offer) => {
                  const slug = offer.slug;
                  const detail = slug && isServiceSlug(slug);
                  const location = detail ? servicePath(slug) : routes.book;
                  const action = detail ? labels.view : t.nav.book;
                  return (
                    <li key={offer.title}>
                      <h3>{offer.title}</h3>
                      <p>{offer.blurb}</p>
                      <TextLink href={href(location)} aria-label={detail ? `${action} · ${offer.title}` : undefined}>{action}</TextLink>
                    </li>
                  );
                })}
              </OfferList>
            </Stack>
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

export function ServiceDetailPage({ slug }: { slug: ServiceSlug }) {
  const { t, href } = useI18n();
  const { labels, comparison } = t.services;
  const detail = t.services.details[slug];
  const program = t.home.programs.items.find((offer) => offer.slug === slug);
  const offer = program ?? t.home.services.items.find((item) => item.slug === slug);
  if (!offer) return null;

  return (
    <>
      <SiteHeader current="services" />
      <main>
        <PageHero eyebrow={program ? labels.signature : labels.individual} title={detail.title} lead={detail.lead} compact />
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
              <p><strong>{offer.price}</strong> {t.common.gst}</p>
              <p>{program ? labels.programTerms : labels.individualTerms}</p>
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
                <ButtonLink href={href(program ? `${routes.services}#compare` : routes.services)} $variant="outline">
                  {program ? comparison.title : labels.all}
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
