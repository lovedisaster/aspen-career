"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import styled from "styled-components";
import { careerRoadmapSlug, contact } from "@/content/site";
import type { Dictionary } from "@/i18n";
import { useI18n } from "@/i18n/I18nProvider";
import { asset } from "@/lib/asset";
import { PageHero, Steps } from "../sections";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { Button, ButtonLink, CheckList, Container, Eyebrow, H2, Label, Lead, SectionDivider, SHINE_ON_DARK, SHINE_ON_LIGHT, shine, Stack, Tick } from "../ui";

// GitHub Pages is static, so the form needs a third-party endpoint
// (e.g. Formspree, Getform, Basin). Set NEXT_PUBLIC_FORM_ENDPOINT at build
// time; without it visitors can copy their request or open an email draft.
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

const Perks = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid ${({ theme }) => theme.colors.line};
  li {
    display: flex;
    gap: 12px;
    align-items: center;
    padding: 12px 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.line};
    font-size: 15px;
    font-weight: 500;
  }
`;

const FormSection = styled(Container)`
  padding-top: 64px;
  scroll-margin-top: 104px;
  padding-bottom: 64px;
  display: flex;
  justify-content: center;
  ${({ theme }) => theme.mobile} {
    padding-top: 28px;
    padding-bottom: 8px;
  }
`;

const Form = styled.form`
  flex: 0 1 760px;
  min-width: 0;
  background: ${({ theme }) => theme.colors.paper};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 40px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  h2 { margin: 0; font-size: 26px; font-weight: 600; letter-spacing: -0.01em; }
  .fine { margin: 0; font-size: 12px; color: ${({ theme }) => theme.colors.muted}; line-height: 1.6; }
  ${({ theme }) => theme.mobile} {
    padding: 0;
    border: 0;
    background: transparent;
    gap: 16px;
    h2 { font-size: 22px; }
  }
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  ${({ theme }) => theme.mobile} {
    grid-template-columns: 1fr;
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  label { font-size: 14px; font-weight: 600; }
  label span { font-weight: 500; color: ${({ theme }) => theme.colors.muted}; }
  input, select, textarea {
    font: inherit;
    font-size: 16px;
    padding: 13px 14px;
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: ${({ theme }) => theme.radius.sm};
    background: ${({ theme }) => theme.colors.paper};
    color: ${({ theme }) => theme.colors.ink};
    min-height: 48px;
    width: 100%;
  }
  textarea { resize: vertical; }
`;

const Needs = styled.fieldset`
  margin: 0;
  padding: 0;
  border: 0;
  legend { font-size: 14px; font-weight: 600; padding: 0 0 10px; }
  div { display: flex; flex-wrap: wrap; gap: 8px; }
`;

const NeedChip = styled.button<{ $on: boolean }>`
  ${shine}
  --shine: ${({ $on }) => ($on ? SHINE_ON_DARK : SHINE_ON_LIGHT)};
  min-height: 40px;
  padding: 9px 14px;
  border-radius: ${({ theme }) => theme.radius.sm};
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border: 1px solid ${({ theme, $on }) => ($on ? theme.colors.accent : theme.colors.line)};
  background: ${({ theme, $on }) => ($on ? theme.colors.accent : "transparent")};
  color: ${({ theme, $on }) => ($on ? theme.colors.onAccent : theme.colors.ink)};
`;

const Status = styled.p<{ $error?: boolean }>`
  margin: 0;
  padding: 12px 14px;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: 14px;
  background: ${({ theme, $error }) => ($error ? "#F6E3E0" : theme.colors.parchment)};
  color: ${({ theme, $error }) => ($error ? "#7A1E16" : theme.colors.ink)};
`;

const NextSection = styled(Container)`
  padding-top: 72px;
  padding-bottom: 32px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  ${({ theme }) => theme.mobile} {
    padding-top: 28px;
    gap: 8px;
  }
`;

const Preparation = styled(Stack)`
  margin-top: 16px;
  padding: clamp(20px, 4vw, 36px);
  background: ${({ theme }) => theme.colors.parchment};
  border-radius: ${({ theme }) => theme.radius.md};
  h2 { font-size: clamp(23px, 3vw, 30px); }
`;

const ContactSection = styled(Container)`
  padding-top: 48px;
  padding-bottom: 96px;
  scroll-margin-top: 104px;
  ${({ theme }) => theme.mobile} {
    padding-top: 28px;
    padding-bottom: 40px;
  }
`;

const ContactBox = styled.div`
  display: flex;
  flex-wrap: wrap;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.md};
  > div { flex: 1 1 360px; padding: 32px; display: flex; gap: 10px; }
  > div:first-child { flex-direction: column; }
  > div:last-child { border-left: 1px solid ${({ theme }) => theme.colors.line}; gap: 20px; align-items: center; }
  h3 { margin: 0; font-size: 22px; font-weight: 600; }
  .email { font-size: 17px; font-weight: 600; }
  .qr { display: block; width: min(42%, 144px); height: auto; align-self: start; }
  ${({ theme }) => theme.mobile} {
    > div { flex-basis: 100%; padding: 20px; }
    > div:last-child { border-left: 0; border-top: 1px solid ${({ theme }) => theme.colors.line}; }
    h3 { font-size: 18px; }
  }
`;

type SendState = { kind: "idle" | "sending" | "sent" | "error" | "manual"; message?: string };

const Manual = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  border: 1px solid ${({ theme }) => theme.colors.tan};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.parchment};
  h3 { margin: 0; font-size: 17px; font-weight: 700; }
  p { margin: 0; font-size: 14px; color: ${({ theme }) => theme.colors.muted}; line-height: 1.6; }
  pre {
    margin: 0;
    padding: 14px;
    background: ${({ theme }) => theme.colors.paper};
    border: 1px solid ${({ theme }) => theme.colors.lineSoft};
    border-radius: ${({ theme }) => theme.radius.sm};
    font: inherit;
    font-size: 14px;
    line-height: 1.6;
    white-space: pre-wrap;
    word-break: break-word;
  }
  .row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
  .contact { font-size: 14px; font-weight: 600; }
`;

type EnquiryForm = Dictionary["book"]["form"];

function EnquiryNeeds({ form, roadmapTitle, initialNeed }: {
  form: EnquiryForm;
  roadmapTitle: string;
  initialNeed: string;
}) {
  const [selected, setSelected] = useState([initialNeed]);
  const options = [roadmapTitle, ...form.needOptions];

  function toggle(option: string) {
    setSelected((current) => current.includes(option)
      ? current.filter((item) => item !== option)
      : [...current, option]);
  }

  return (
    <Needs>
      <legend>{form.needs}</legend>
      <input type="hidden" name="needs" value={selected.join(", ")} />
      <div>
        {options.map((option) => {
          const isSelected = selected.includes(option);
          return (
            <NeedChip key={option} type="button" $on={isSelected} aria-pressed={isSelected} onClick={() => toggle(option)}>
              {option}
            </NeedChip>
          );
        })}
      </div>
    </Needs>
  );
}

function EnquiryServiceChoice({ form, roadmapTitle }: { form: EnquiryForm; roadmapTitle: string }) {
  const selection = useSearchParams().get("service");
  const initialNeed = selection === careerRoadmapSlug ? roadmapTitle : form.needOptions[form.defaultNeed];
  return <EnquiryNeeds key={initialNeed} form={form} roadmapTitle={roadmapTitle} initialNeed={initialNeed} />;
}

export function BookPage() {
  const { t } = useI18n();
  const p = t.book;
  const f = p.form;
  const roadmapTitle = t.services.details[careerRoadmapSlug].title;
  const [status, setStatus] = useState<SendState>({ kind: "idle" });
  const [summary, setSummary] = useState("");
  const [copied, setCopied] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!FORM_ENDPOINT) {
      // No form service configured: show the details so the visitor can send
      // them by email or WeChat. (Opening the mail app via mailto: is unreliable.)
      const labels: Record<string, string> = {
        name: f.name, email: f.email, phone: f.phone, wechat: f.wechat,
        stage: f.stage, role: f.role, needs: f.needs, message: f.message,
      };
      const text = [...data.entries()]
        .filter(([, v]) => String(v).trim())
        .map(([k, v]) => `${(labels[k] ?? k).replace(/[?？:：\s]+$/, "")}: ${v}`)
        .join("\n");
      setSummary(text);
      setCopied(false);
      setStatus({ kind: "manual" });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus({ kind: "sent", message: f.sent });
    } catch {
      setStatus({ kind: "error", message: `${f.error} ${contact.email}` });
    }
  }

  async function copySummary() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(summary);
      ok = true;
    } catch {
      // Clipboard API refused (permissions, older browser): fall back to a hidden textarea.
      const ta = document.createElement("textarea");
      ta.value = summary;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      ta.remove();
    }
    if (!ok) {
      // Last resort: select the text so the visitor can press Cmd/Ctrl+C.
      const pre = document.getElementById("booking-summary");
      if (pre) window.getSelection()?.selectAllChildren(pre);
    }
    setCopied(ok);
  }

  const subject = encodeURIComponent(f.emailSubject);
  const body = encodeURIComponent(summary);
  const to = encodeURIComponent(contact.email);
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`;
  const outlookHref = `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${subject}&body=${body}`;

  return (
    <>
      <SiteHeader current="book" />
      <main>
        <PageHero
          compact
          eyebrow={p.hero.eyebrow}
          title={p.hero.title}
          lead={p.hero.lead}
          asideBasis={360}
          aside={
            <Perks>
              {p.perks.map((perk) => (
                <li key={perk}>
                  <Tick size={14} />
                  {perk}
                </li>
              ))}
            </Perks>
          }
        />

        <FormSection as="section" id="book">
          <Form onSubmit={onSubmit}>
            <h2>{f.title}</h2>
            <Row>
              <Field>
                <label htmlFor="name">{f.name}</label>
                <input id="name" name="name" type="text" placeholder={f.namePlaceholder} autoComplete="name" required />
              </Field>
              <Field>
                <label htmlFor="email">{f.email}</label>
                <input id="email" name="email" type="email" placeholder={f.emailPlaceholder} autoComplete="email" required />
              </Field>
            </Row>
            <Row>
              <Field>
                <label htmlFor="phone">{f.phone}</label>
                <input id="phone" name="phone" type="tel" placeholder={f.phonePlaceholder} autoComplete="tel" />
              </Field>
              <Field>
                <label htmlFor="wechat">
                  {f.wechat} <span>{f.optional}</span>
                </label>
                <input id="wechat" name="wechat" type="text" />
              </Field>
            </Row>
            <Field>
              <label htmlFor="stage">{f.stage}</label>
              <select id="stage" name="stage" defaultValue={f.stages[0]}>
                {f.stages.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Field>
            <Field>
              <label htmlFor="role">{f.role}</label>
              <input id="role" name="role" type="text" placeholder={f.rolePlaceholder} />
            </Field>
            <Suspense fallback={
              <EnquiryNeeds form={f} roadmapTitle={roadmapTitle} initialNeed={f.needOptions[f.defaultNeed]} />
            }>
              <EnquiryServiceChoice form={f} roadmapTitle={roadmapTitle} />
            </Suspense>
            <Field>
              <label htmlFor="message">
                {f.message} <span>{f.optional}</span>
              </label>
              <textarea id="message" name="message" rows={3} placeholder={f.messagePlaceholder} />
            </Field>
            {status.kind === "manual" && (
              <Manual role="status">
                <h3>{f.manualTitle}</h3>
                <p>{f.manualBody}</p>
                <pre id="booking-summary">{summary}</pre>
                <div className="row">
                  <Button type="button" $variant="outline" onClick={copySummary}>
                    {copied ? f.copied : f.copy}
                  </Button>
                  <ButtonLink href={gmailHref} target="_blank" rel="noopener" $variant="outline">
                    {f.openGmail}
                  </ButtonLink>
                  <ButtonLink href={outlookHref} target="_blank" rel="noopener" $variant="outline">
                    {f.openOutlook}
                  </ButtonLink>
                </div>
                <div className="row">
                  <span className="contact">
                    {f.emailUs}: <a href={`mailto:${contact.email}?subject=${subject}&body=${body}`}>{contact.email}</a>
                  </span>
                  <span className="contact">
                    {f.wechatUs}: {contact.wechat}
                  </span>
                </div>
              </Manual>
            )}
            {status.message && (
              <Status role="status" $error={status.kind === "error"}>
                {status.message}
              </Status>
            )}
            <Button type="submit" $block disabled={status.kind === "sending"} style={{ minHeight: 52 }}>
              {status.kind === "sending" ? f.sending : f.submit}
            </Button>
            <p className="fine">{f.fine}</p>
          </Form>
        </FormSection>

        <SectionDivider />

        <NextSection as="section">
          <Eyebrow>{p.next.eyebrow}</Eyebrow>
          <Steps items={p.next.steps} min={260} />
          <Preparation as="section" aria-labelledby="prepare-title" $gap={12}>
            <H2 id="prepare-title">{p.preparation.title}</H2>
            <Lead>{p.preparation.intro}</Lead>
            <CheckList items={p.preparation.items} />
            <Lead>{p.preparation.submission}</Lead>
          </Preparation>
        </NextSection>

        <ContactSection as="section" id="wechat">
          <ContactBox>
            <div>
              <Label>{p.contact.eyebrow}</Label>
              <h3>{p.contact.email}</h3>
              <a className="email" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </div>
            <div>
              {contact.wechatQr && (
                // eslint-disable-next-line @next/next/no-img-element -- keep the complete, uncropped QR image
                <img className="qr" src={asset(contact.wechatQr)} alt={p.contact.qrAlt} loading="lazy" />
              )}
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <h3>{p.contact.wechat}</h3>
                <span>{contact.wechat}</span>
              </div>
            </div>
          </ContactBox>
        </ContactSection>
      </main>
      <SiteFooter />
    </>
  );
}
