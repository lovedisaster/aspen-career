"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import styled from "styled-components";
import {
  enquiryGroups,
  enquiryServiceIds,
  enquiryServices,
  optionSets,
  profileFields,
  resolveEnquiryService,
  visibleEnquiryDocuments,
  visibleEnquiryFields,
  type Answers,
  type EnquiryField,
  type EnquiryServiceId,
} from "@/content/enquiry";
import { contact, enquiryReceiver, routes, servicePath } from "@/content/site";
import { getDictionary, type Dictionary } from "@/i18n";
import { useI18n } from "@/i18n/I18nProvider";
import {
  buildEnquirySubmission,
  checkEnquiryFiles,
  documentAccept,
  formatFileSize,
  selectAnswers,
  type EnquiryFiles,
  type UploadLimits,
} from "@/lib/enquiry";
import { Button, ButtonLink, H2, RoundedPanel, Stack } from "./ui";
import { recordSuccessfulInquiry } from "@/lib/googleAds";
import { deliverEnquiry } from "@/lib/enquiryDelivery";

type EnquiryCopy = Dictionary["enquiry"];
type Status =
  | { kind: "ready" | "sending" }
  | { kind: "error" | "sent"; message: string }
  | { kind: "manual"; email: string };

const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || (process.env.NODE_ENV === "production" ? enquiryReceiver.endpoint : "");
const privacyUrl = process.env.NEXT_PUBLIC_ENQUIRY_PRIVACY_URL ?? "";
const uploadsApproved = process.env.NEXT_PUBLIC_ENQUIRY_UPLOADS === "1";
const perFile = Number(process.env.NEXT_PUBLIC_ENQUIRY_MAX_FILE_BYTES);
const perEnquiry = Number(process.env.NEXT_PUBLIC_ENQUIRY_MAX_TOTAL_BYTES);

function approvedEndpoint() {
  if (!formEndpoint) return undefined;
  try {
    const target = new URL(formEndpoint);
    const localPreview = typeof window !== "undefined"
      && target.protocol === "http:"
      && target.hostname === "127.0.0.1"
      && window.location.hostname === target.hostname;
    if ((target.protocol === "https:" || localPreview) && !target.username && !target.password) return target.href;
  } catch {
    return undefined;
  }
}

const Form = styled.form`
  display: grid;
  gap: 22px;
  min-width: 0;
`;

const FormFields = styled.fieldset`
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
  display: grid;
  gap: 22px;
`;

const Panel = styled(RoundedPanel)`
  padding: clamp(18px, 3.3vw, 36px);
  background: ${({ theme }) => theme.colors.paper};
`;

const FormHeading = styled(H2)`
  color: ${({ theme }) => theme.colors.accent};
  font-size: clamp(22px, 3vw, 28px);
`;

const Fields = styled.div`
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  ${({ theme }) => theme.mobile} { grid-template-columns: minmax(0, 1fr); }
`;

const Field = styled.div<{ $wide?: boolean }>`
  grid-column: ${({ $wide }) => $wide ? "1 / -1" : "auto"};
  min-width: 0;
  display: grid;
  gap: 7px;
  color: ${({ theme }) => theme.colors.ink};
  > label, legend { font-weight: 600; line-height: 1.5; }
  legend { padding: 0; }
  input:not([type="checkbox"], [type="radio"]), select, textarea {
    min-height: 46px;
    width: 100%;
    min-width: 0;
    border: 1px solid ${({ theme }) => theme.colors.tan};
    border-radius: ${({ theme }) => theme.radius.sm};
    padding: 10px 12px;
    font: inherit;
    font-size: 16px;
    color: inherit;
    background: ${({ theme }) => theme.colors.warmWhite};
  }
  textarea { resize: vertical; }
`;

const FieldNote = styled.span`
  margin-inline-start: 8px;
  font-size: 12px;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.muted};
`;

const Choices = styled.fieldset`
  border: 0;
  padding: 0;
  margin: 0;
  min-width: 0;
  > div {
    margin-top: 8px;
    display: grid;
    gap: 4px 18px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  ${({ theme }) => theme.mobile} { > div { grid-template-columns: minmax(0, 1fr); } }
`;

const TickLabel = styled.label`
  min-height: 44px;
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding-block: 8px;
  font-size: 15px;
  line-height: 1.5;
  cursor: pointer;
  input {
    margin: 3px 0 0;
    flex: none;
    width: 17px;
    height: 17px;
    accent-color: ${({ theme }) => theme.colors.accent};
  }
`;

const FinePrint = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 14px;
  line-height: 1.6;
`;

const FileList = styled.ul`
  display: grid;
  gap: 8px;
  list-style: none;
  padding: 0;
  margin: 0;
  li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding-block: 4px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.lineSoft};
  }
  span { overflow-wrap: anywhere; min-width: 0; }
`;

const StatusPanel = styled(Panel)<{ $error?: boolean }>`
  border-color: ${({ theme, $error }) => $error ? theme.colors.accent : theme.colors.lineSoft};
  background: ${({ theme }) => theme.colors.warmParchment};
  scroll-margin-top: 100px;

  pre {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    background: ${({ theme }) => theme.colors.paper};
    border: 1px solid ${({ theme }) => theme.colors.lineSoft};
    padding: 14px;
    margin: 0;
    font: inherit;
    line-height: 1.6;
    font-size: 14px;
  }
`;

const autoComplete: Record<string, string> = { full_name: "name", email: "email", phone: "tel" };
const wideKinds = new Set<EnquiryField["kind"]>(["textarea", "checkboxes", "radio"]);
const optionLabels = (copy: EnquiryCopy) => copy.options as Record<string, string>;
const fieldLabels = (copy: EnquiryCopy) => copy.fields as Record<string, string>;

function serviceName(t: Dictionary, id: EnquiryServiceId) {
  const slug = enquiryServices[id].slug;
  if (slug) {
    const offer = [...t.home.services.items, ...t.home.programs.items].find((item) => item.slug === slug);
    return offer?.title ?? t.services.details[slug].title;
  }
  return t.enquiry[id as "phone_screening" | "resume_interview_bundle" | "other" | "not_sure"];
}

export function enquiryLanguageQuery(selected: EnquiryServiceId | undefined, source: EnquiryServiceId | undefined) {
  const params = new URLSearchParams();
  if (selected) params.set("service", selected);
  const sourceSlug = source && enquiryServices[source].slug;
  if (sourceSlug) params.set("from", sourceSlug);
  return params.size ? `?${params}#book` : "";
}

function EnquiryInput({ field, values, copy, onChange }: {
  field: EnquiryField;
  values: string[];
  copy: EnquiryCopy;
  onChange: (id: string, value: string[]) => void;
}) {
  const { id, kind, required } = field;
  const name = `enquiry-${id}`;
  const options = field.options ? optionSets[field.options] : [];
  const label = <>{fieldLabels(copy)[id]}<FieldNote>({required ? copy.required : copy.optional})</FieldNote></>;
  const value = values[0] ?? "";
  const setValue = (input: string) => onChange(id, [input]);

  if (kind === "checkboxes" || kind === "radio") {
    return (
      <Field $wide>
        <Choices>
          <legend>{label}</legend>
          <div>
            {options.map((option) => (
              <TickLabel key={option}>
                <input
                  type={kind === "radio" ? "radio" : "checkbox"}
                  name={id}
                  value={option}
                  checked={values.includes(option)}
                  required={kind === "radio" && required}
                  onChange={(event) => {
                    if (kind === "radio") setValue(option);
                    else onChange(id, event.target.checked ? [...values, option] : values.filter((item) => item !== option));
                  }}
                />
                {optionLabels(copy)[option]}
              </TickLabel>
            ))}
          </div>
        </Choices>
      </Field>
    );
  }

  return (
    <Field $wide={wideKinds.has(kind)}>
      <label htmlFor={name}>{label}</label>
      {kind === "select" ? (
        <select id={name} name={id} value={value} required={required} onChange={(event) => setValue(event.target.value)}>
          <option value="">{copy.choose}</option>
          {options.map((option) => <option key={option} value={option}>{optionLabels(copy)[option]}</option>)}
        </select>
      ) : kind === "textarea" ? (
        <textarea id={name} name={id} value={value} rows={3} maxLength={2000} required={required} onChange={(event) => setValue(event.target.value)} />
      ) : (
        <input
          id={name}
          name={id}
          type={kind}
          pattern={id === "full_name" ? ".*\\S.*" : kind === "url" ? "https?://.+" : undefined}
          min={kind === "number" ? 0 : undefined}
          step={kind === "number" ? 1 : undefined}
          maxLength={kind === "url" ? 2048 : 256}
          autoComplete={autoComplete[id]}
          required={required}
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
      )}
    </Field>
  );
}

function DocumentInput({ category, required, multiple, files, copy, locale, onChange }: {
  category: string;
  required?: boolean;
  multiple?: boolean;
  files: File[];
  copy: EnquiryCopy;
  locale: string;
  onChange: (category: string, selected: File[]) => void;
}) {
  const label = (copy.documents as Record<string, string>)[category];
  return (
    <Field>
      <label htmlFor={category}>{label}<FieldNote>({required ? copy.required : copy.optional})</FieldNote></label>
      <input
        id={category}
        type="file"
        accept={documentAccept}
        multiple={multiple}
        onChange={(event) => {
          const next = Array.from(event.target.files ?? []);
          if (next.length) onChange(category, multiple ? [...files, ...next] : next);
          event.target.value = "";
        }}
      />
      {files.length ? (
        <FileList>
          {files.map((file, index) => (
            <li key={`${file.name}-${file.lastModified}-${index}`}>
              <span>{file.name} · {formatFileSize(file.size, locale)}</span>
              <Button type="button" $variant="outline" aria-label={`${copy.remove} ${file.name}`} onClick={() => onChange(category, files.filter((_, i) => i !== index))}>
                {copy.remove}
              </Button>
            </li>
          ))}
        </FileList>
      ) : <FinePrint>{copy.emptyFile}</FinePrint>}
    </Field>
  );
}

export function EnquiryForm({ selected, source, onSelect }: {
  selected?: EnquiryServiceId;
  source?: EnquiryServiceId;
  onSelect: (value: EnquiryServiceId | undefined) => void;
}) {
  const { t, href, locale } = useI18n();
  const copy = t.enquiry;
  const en = getDictionary("en");
  const [interactive, setInteractive] = useState(false);
  const [answers, setAnswers] = useState<Answers>({});
  const [files, setFiles] = useState<EnquiryFiles>({});
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "ready" });
  const [fileError, setFileError] = useState("");
  const [copied, setCopied] = useState(false);
  const busy = useRef(false);
  const submissionIdentity = useRef<{ id: string; timestamp: string } | null>(null);
  const statusPanel = useRef<HTMLDivElement>(null);
  useEffect(() => setInteractive(true), []);
  const endpoint = approvedEndpoint();
  const policyLink = /^\/(?!\/)/.test(privacyUrl) ? href(privacyUrl) : /^https:\/\//.test(privacyUrl) ? privacyUrl : undefined;
  const limits: UploadLimits | undefined =
    endpoint && new URL(endpoint).hostname !== "script.google.com" && policyLink && uploadsApproved && Number.isSafeInteger(perFile) && Number.isSafeInteger(perEnquiry)
      && perFile > 0 && perEnquiry >= perFile ? { fileBytes: perFile, totalBytes: perEnquiry } : undefined;
  const questions = selected ? visibleEnquiryFields(selected, answers) : [];
  const categories = selected ? visibleEnquiryDocuments(selected, answers) : [];
  const isResume = selected === "resume_writing" || selected === "resume_interview_bundle";
  const needsJobDescription = !!selected && !!enquiryGroups[enquiryServices[selected].group].needsJobDescription;

  function showStatus(next: Status) {
    setStatus(next);
    requestAnimationFrame(() => statusPanel.current?.focus());
  }

  function setAnswer(id: string, values: string[]) {
    setAnswers((previous) => ({ ...previous, [id]: values }));
    if (status.kind !== "ready") setStatus({ kind: "ready" });
  }

  function changeFiles(category: string, selectedFiles: File[]) {
    if (!limits) return;
    const candidate = { ...files, [category]: selectedFiles };
    const active = Object.fromEntries(categories.map(({ id }) => [id, candidate[id] ?? []]));
    const problem = checkEnquiryFiles(active, limits);
    setFileError(problem ? copy[problem] : "");
    if (!problem) setFiles(candidate);
  }

  function changeService(value: string) {
    onSelect(resolveEnquiryService(value));
    setFiles({});
    setFileError("");
    setStatus({ kind: "ready" });
    submissionIdentity.current = null;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const honeypot = event.currentTarget.elements.namedItem("website_url");
    if (honeypot instanceof HTMLInputElement && honeypot.value.trim()) return;
    if (!selected || !consent || busy.current || status.kind === "sent") return;
    const activeFiles: EnquiryFiles = limits
      ? Object.fromEntries(categories.map(({ id }) => [id, files[id] ?? []]))
      : {};
    if (limits) {
      const problem = checkEnquiryFiles(activeFiles, limits);
      if (problem) {
        showStatus({ kind: "error", message: copy[problem] });
        return;
      }
      if (categories.some((category) => category.required && !activeFiles[category.id]?.length)) {
        showStatus({ kind: "error", message: copy.fileRequired });
        return;
      }
      if (needsJobDescription && !activeFiles.job_description?.length && !answers.job_advertisement_url?.[0]?.trim()) {
        showStatus({ kind: "error", message: copy.jobRequired });
        return;
      }
    }

    const sourceSlug = source && enquiryServices[source].slug;
    const productPrice = selected === "career_opportunity_analysis"
      ? `AUD ${en.home.services.items[0].price} ${en.common.gstIncluded}`
      : undefined;
    submissionIdentity.current ??= {
      id: `INQ-${crypto.randomUUID()}`,
      timestamp: new Date().toISOString(),
    };
    const result = buildEnquirySubmission({
      ...submissionIdentity.current,
      serviceId: selected,
      serviceName: serviceName(en, selected),
      subjectPrefix: enquiryServices[selected].subject,
      productPrice,
      sourcePage: href(sourceSlug ? servicePath(sourceSlug) : routes.book),
      language: locale === "zh" ? "zh-CN" : "en",
      customer: selectAnswers(answers, profileFields),
      serviceAnswers: selectAnswers(answers, questions),
      files: activeFiles,
      consent: true,
    });

    if (!endpoint) {
      setCopied(false);
      showStatus({ kind: "manual", email: `Subject: ${result.subject}\n\n${result.message}` });
      return;
    }
    busy.current = true;
    setStatus({ kind: "sending" });
    try {
      await deliverEnquiry(endpoint, result.formData);
      const hasAttachments = Object.values(activeFiles).some((files) => files.length > 0);
      showStatus({ kind: "sent", message: hasAttachments ? copy.success : copy.successWithoutDocuments });
      try { recordSuccessfulInquiry(submissionIdentity.current.id); } catch { /* Advertising measurement must never affect an enquiry. */ }
      setAnswers({});
      setFiles({});
      setConsent(false);
    } catch {
      showStatus({ kind: "error", message: copy.error });
    } finally {
      busy.current = false;
    }
  }

  async function copyEmail() {
    if (status.kind !== "manual") return;
    try {
      await navigator.clipboard.writeText(status.email);
      setCopied(true);
    } catch {
      const summary = document.getElementById("enquiry-email-summary");
      if (summary) window.getSelection()?.selectAllChildren(summary);
    }
  }

  if (status.kind === "sent") {
    return (
      <StatusPanel ref={statusPanel} tabIndex={-1} role="status">
        <Stack $gap={12}>
          <FormHeading>{copy.successTitle}</FormHeading>
          <FinePrint>{status.message}</FinePrint>
        </Stack>
      </StatusPanel>
    );
  }

  const locked = status.kind === "sending";
  return (
    <Form method="post" onSubmit={submit} aria-label={copy.sections} aria-busy={locked}>
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}><input name="website_url" type="text" tabIndex={-1} autoComplete="off" /></div>
      <FormFields disabled={!interactive || locked}>
        <Panel as="section" aria-labelledby="enquiry-service-title">
          <Stack $gap={16}>
            <FormHeading id="enquiry-service-title">{copy.steps_service}</FormHeading>
            <Field>
              <label htmlFor="enquiry-service">{copy.choose_service}<FieldNote>({copy.required})</FieldNote></label>
              <select id="enquiry-service" name="service" value={selected ?? ""} required disabled={locked} onChange={(event) => changeService(event.target.value)}>
                <option value="">{copy.choose}</option>
                {enquiryServiceIds.map((id) => (
                  <option key={id} value={id}>
                    {serviceName(t, id)}
                  </option>
                ))}
              </select>
            </Field>
          </Stack>
        </Panel>

        <Panel as="section" aria-labelledby="enquiry-profile-title">
          <Stack $gap={18}>
            <FormHeading id="enquiry-profile-title">{copy.steps_profile}</FormHeading>
            <Fields>
              {profileFields.map((field) => <EnquiryInput key={field.id} field={field} values={answers[field.id] ?? []} copy={copy} onChange={setAnswer} />)}
            </Fields>
          </Stack>
        </Panel>

        {selected && (
          <Panel as="section" aria-labelledby="enquiry-requirements-title">
            <Stack $gap={18}>
              <FormHeading id="enquiry-requirements-title">{copy.steps_needs}</FormHeading>
              {isResume && <FinePrint>{copy.scopeNote}</FinePrint>}
              <Fields>
                {questions.map((field) => <EnquiryInput key={field.id} field={field} values={answers[field.id] ?? []} copy={copy} onChange={setAnswer} />)}
              </Fields>
            </Stack>
          </Panel>
        )}

        {selected && (
          <Panel as="section" aria-labelledby="enquiry-documents-title">
            <Stack $gap={16}>
              <FormHeading id="enquiry-documents-title">{copy.steps_files}</FormHeading>
              {limits ? (
                <>
                  <FinePrint>{copy.fileLimits.replace("{file}", formatFileSize(limits.fileBytes, locale)).replace("{total}", formatFileSize(limits.totalBytes, locale))}</FinePrint>
                  {needsJobDescription && <FinePrint>{copy.jobOrLink}</FinePrint>}
                  {fileError && <FinePrint role="alert">{fileError}</FinePrint>}
                  <Fields>
                    {categories.map(({ id, required, multiple }) => (
                      <DocumentInput key={id} category={id} required={required} multiple={multiple} files={files[id] ?? []} copy={copy} locale={locale} onChange={changeFiles} />
                    ))}
                  </Fields>
                </>
              ) : <FinePrint>{copy.fileUnavailable}</FinePrint>}
            </Stack>
          </Panel>
        )}

        <Panel>
          <Stack $gap={12}>
            <TickLabel>
              <input type="checkbox" name="privacy_consent" required checked={consent} onChange={(event) => setConsent(event.target.checked)} />
              <span>{policyLink ? copy.consentWithFiles : copy.consent} {policyLink && <a href={policyLink} target="_blank" rel="noopener noreferrer">{copy.privacy}</a>}</span>
            </TickLabel>
            {!endpoint && <FinePrint>{copy.manualIntro}</FinePrint>}
            <Button type="submit" disabled={locked} $block>{locked ? copy.sending : endpoint ? copy.submit : copy.prepare}</Button>
          </Stack>
        </Panel>
      </FormFields>

      {status.kind === "error" && <StatusPanel $error role="alert" tabIndex={-1} ref={statusPanel}>{status.message}</StatusPanel>}
      {status.kind === "manual" && (
        <StatusPanel ref={statusPanel} tabIndex={-1} role="status">
          <Stack $gap={14}>
            <FormHeading>{copy.manualTitle}</FormHeading>
            <FinePrint>{copy.manualBody}</FinePrint>
            <pre id="enquiry-email-summary">{status.email}</pre>
            <Button type="button" $variant="outline" onClick={copyEmail}>{copied ? copy.copied : copy.copy}</Button>
            <ButtonLink href={`mailto:${contact.email}`}>{copy.email} · {contact.email}</ButtonLink>
          </Stack>
        </StatusPanel>
      )}
    </Form>
  );
}
