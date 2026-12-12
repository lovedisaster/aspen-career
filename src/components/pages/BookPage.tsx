"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import styled from "styled-components";
import { resolveEnquiryService, type EnquiryServiceId } from "@/content/enquiry";
import { contact } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";
import { asset } from "@/lib/asset";
import { EnquiryForm, enquiryLanguageQuery } from "../EnquiryForm";
import { PageHero } from "../sections";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { Container, H2, RoundedPanel, Stack } from "../ui";

const FormSection = styled(Container)`
  max-width: 890px;
  padding-block: clamp(28px, 5vw, 68px);
  scroll-margin-top: 100px;
`;

const ContactSection = styled(Container)`
  max-width: 890px;
  padding-bottom: clamp(38px, 6vw, 88px);
  scroll-margin-top: 104px;
`;

const ContactPanel = styled(RoundedPanel)`
  h2 { color: ${({ theme }) => theme.colors.accent}; font-size: clamp(20px, 3vw, 27px); }
  a, span { overflow-wrap: anywhere; }
  img { display: block; height: auto; max-width: 140px; }
`;

function EnquiryPage({ initialService, source }: { initialService?: EnquiryServiceId; source?: EnquiryServiceId }) {
  const { t } = useI18n();
  const copy = t.enquiry;
  const [selected, setSelected] = useState(initialService);
  return (
    <>
      <SiteHeader current="book" languageQuery={enquiryLanguageQuery(selected, source)} />
      <main>
        <PageHero compact title={copy.heading} lead={copy.description} />
        <FormSection as="section" id="book" aria-label={copy.sections}>
          <EnquiryForm selected={selected} source={source} onSelect={setSelected} />
        </FormSection>
        <ContactSection as="section" id="wechat" aria-labelledby="enquiry-contact-title">
          <ContactPanel>
            <Stack $gap={12}>
              <H2 id="enquiry-contact-title">{copy.contactTitle}</H2>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <span>{copy.wechat} · {contact.wechat}</span>
              {contact.wechatQr && <img src={asset(contact.wechatQr)} alt={t.book.contact.qrAlt} loading="lazy" />}
            </Stack>
          </ContactPanel>
        </ContactSection>
      </main>
      <SiteFooter />
    </>
  );
}

function EnquiryFromQuery() {
  const searchParams = useSearchParams();
  const requested = searchParams.get("service");
  const initialService = resolveEnquiryService(requested);
  const source = resolveEnquiryService(searchParams.get("from"))
    ?? (requested && requested.includes("-") ? initialService : undefined);
  return <EnquiryPage key={requested ?? ""} initialService={initialService} source={source} />;
}

export function BookPage() {
  return (
    <Suspense fallback={<EnquiryPage />}>
      <EnquiryFromQuery />
    </Suspense>
  );
}
