"use client";

import styled from "styled-components";
import { careerRoadmapSlug, enquiryPath, isServiceSlug, roadmapSample, routes, servicePath } from "@/content/site";
import type { Dictionary } from "@/i18n";
import { useI18n } from "@/i18n/I18nProvider";
import { asset } from "@/lib/asset";
import { getOfferPrice } from "@/lib/offerPricing";
import { ButtonLink, CheckList, Eyebrow, Stack, TextLink } from "./ui";

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  ${({ theme }) => theme.mobile} {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

export const ServiceGroup = styled.section<{ $signature?: boolean }>`
  display: grid;
  gap: 32px;
  ${({ theme }) => theme.mobile} {
    gap: 16px;
    > div:first-child {
      padding: 18px 20px;
      border-radius: ${({ theme }) => theme.radius.md};
      background: ${({ theme, $signature }) => $signature ? theme.colors.accent : theme.colors.parchment};
      color: ${({ theme, $signature }) => $signature ? theme.colors.onAccent : theme.colors.ink};
    }
    > div:first-child > span, > div:first-child > p {
      color: ${({ theme, $signature }) => $signature ? theme.colors.onAccentMuted : theme.colors.muted};
    }
  }
`;

const Card = styled.article<{ $featured?: boolean }>`
  border: 1px solid ${({ theme, $featured }) => ($featured ? theme.colors.accent : theme.colors.line)};
  background: ${({ theme, $featured }) => ($featured ? theme.colors.parchment : theme.colors.paper)};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  h3 { margin: 0; font-size: 22px; font-weight: 700; }
  .blurb { margin: 0; color: ${({ theme }) => theme.colors.muted}; line-height: 1.6; }
  .price { margin: 0; font-size: 36px; font-weight: 600; letter-spacing: -0.02em; }
  .price small { font-size: 14px; font-weight: 500; color: ${({ theme }) => theme.colors.muted}; }
  > .actions { margin-top: auto; }
  .enquiry { align-self: center; line-height: 1.4; padding: 10px 0; }
  ${({ theme }) => theme.mobile} {
    padding: 24px;
    .price { font-size: 30px; }
  }
`;

const RoadmapCard = styled(Card)`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: clamp(20px, 3vw, 40px);
  h3 {
    color: ${({ theme }) => theme.colors.accent};
    font-size: clamp(23px, 3vw, 32px);
  }
  h4 {
    margin: 0;
    font-size: 17px;
    color: ${({ theme }) => theme.colors.accent};
  }
  ${({ theme }) => theme.mobile} {
    grid-template-columns: 1fr;
  }
`;

const RoadmapActions = styled(Stack)`
  align-items: flex-start;
  a:not(:first-child) {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }
`;

const ProgramLabel = styled.span<{ $featured?: boolean }>`
  align-self: flex-start;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  ${({ theme, $featured }) =>
    $featured
      ? `background: ${theme.colors.accent}; color: ${theme.colors.onAccent}; padding: 6px 10px; border-radius: ${theme.radius.sm};`
      : `color: ${theme.colors.brown}; border-bottom: 1px solid ${theme.colors.tan}; padding-bottom: 4px;`}
`;

type Offer = Dictionary["home"]["programs"]["items"][number] | Dictionary["home"]["services"]["items"][number];

function RoadmapOfferCard({ offer, showSample }: { offer: Offer; showSample: boolean }) {
  const { t, href } = useI18n();
  const detail = t.services.details[careerRoadmapSlug];
  const { prefix, amount, tax } = getOfferPrice(offer, t.common);
  const productUrl = href(routes.roadmap);
  return (
    <RoadmapCard $featured>
      <Stack $gap={14}>
        <Eyebrow>{detail.card.recommended}</Eyebrow>
        <h3>{offer.title}</h3>
        <p className="price"><small>{prefix}</small> {amount} <small>{tax}</small></p>
        <strong>{detail.headline}</strong>
        <p className="blurb">{offer.blurb}</p>
        <RoadmapActions $gap={4}>
          <ButtonLink href={productUrl}>{offer.cta}</ButtonLink>
          <TextLink href={href(enquiryPath(careerRoadmapSlug))} aria-label={`${t.enquiry.enquire} · ${offer.title}`}>{t.enquiry.enquire}</TextLink>
          <TextLink href={`${productUrl}#whats-included`}>{detail.card.details}</TextLink>
          {showSample && (
            <TextLink href={asset(roadmapSample.pdf)} target="_blank" rel="noopener noreferrer">
              {detail.card.sample}
            </TextLink>
          )}
        </RoadmapActions>
      </Stack>
      <Stack $gap={16}>
        <Stack $gap={8}>
          <h4>{detail.card.included}</h4>
          <CheckList items={offer.features} />
        </Stack>
        <Stack $gap={8}>
          <h4>{detail.card.upgrade}</h4>
          <CheckList items={detail.card.benefits} />
        </Stack>
      </Stack>
    </RoadmapCard>
  );
}

function OfferCard({ offer, detailLabel }: { offer: Offer; detailLabel?: string }) {
  const { t, href } = useI18n();
  const label = "label" in offer ? offer.label : undefined;
  const { prefix, amount, tax } = getOfferPrice(offer, t.common);
  const featured = "featured" in offer ? offer.featured : false;
  const slug = offer.slug;
  const hasDetails = slug && isServiceSlug(slug);
  const destination = hasDetails ? servicePath(slug) : routes.book;
  const action = hasDetails && detailLabel ? detailLabel : offer.cta;
  return (
    <Card $featured={featured}>
      {label && <ProgramLabel $featured={featured}>{label}</ProgramLabel>}
      <h3>{offer.title}</h3>
      <p className="blurb">{offer.blurb}</p>
      <p className="price">
        {prefix && <><small>{prefix}</small>{" "}</>}{amount}
        {tax && <> <small>{tax}</small></>}
      </p>
      <CheckList items={offer.features} />
      <Stack className="actions" $gap={4}>
        <ButtonLink href={href(destination)} aria-label={hasDetails ? `${action} · ${offer.title}` : undefined} $variant={featured ? "primary" : "outline"} $block>
          {action}
        </ButtonLink>
        {hasDetails && (
          <TextLink className="enquiry" href={href(enquiryPath(slug))} aria-label={`${t.enquiry.enquire} · ${offer.title}`}>
            {t.enquiry.enquire}
          </TextLink>
        )}
      </Stack>
    </Card>
  );
}

export function ServiceCards({ items, detailLabel, showRoadmapSample = false }: {
  items: Offer[];
  detailLabel?: string;
  showRoadmapSample?: boolean;
}) {
  const roadmap = items.find((offer) => offer.slug === careerRoadmapSlug);
  const grid = (
    <CardGrid>
      {items.filter((offer) => offer !== roadmap).map((offer) => (
        <OfferCard key={offer.title} offer={offer} detailLabel={detailLabel} />
      ))}
    </CardGrid>
  );
  if (!roadmap) return grid;

  return (
    <Stack $gap={24}>
      <RoadmapOfferCard offer={roadmap} showSample={showRoadmapSample} />
      {grid}
    </Stack>
  );
}
