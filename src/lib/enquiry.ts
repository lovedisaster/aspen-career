import type { Answers, EnquiryField, EnquiryServiceId } from "@/content/enquiry";

export type EnquiryFiles = Record<string, File[]>;
export type UploadLimits = { fileBytes: number; totalBytes: number };
type IntakeSection = Record<string, string | string[]>;

export function selectAnswers(answers: Answers, fields: EnquiryField[]): IntakeSection {
  return Object.fromEntries(fields.flatMap((field) => {
    const values = (answers[field.id] ?? []).map((value) => value.trim()).filter(Boolean);
    if (!values.length) return [];
    return [[field.id, field.kind === "checkboxes" ? values : values[0]]];
  }));
}

type EnquiryRecord = {
  id: string;
  timestamp: string;
  serviceId: EnquiryServiceId;
  serviceName: string;
  subjectPrefix: string;
  productPrice?: string;
  sourcePage: string;
  language: string;
  customer: IntakeSection;
  serviceAnswers: IntakeSection;
  files: EnquiryFiles;
  consent: true;
};

const goalFields = new Set([
  "job_search_challenges", "resume_challenges", "interview_challenges",
  "career_goals", "expected_outcomes", "preferred_start", "additional_information",
]);

export function buildEnquirySubmission(record: EnquiryRecord) {
  const { id, timestamp, serviceId, serviceName, subjectPrefix, productPrice, sourcePage, language, customer, serviceAnswers, files, consent } = record;
  const name = String(customer.full_name ?? "").replace(/\s+/g, " ");
  const email = String(customer.email ?? "");
  const subject = `[${subjectPrefix}] ${serviceId === "not_sure" ? "" : "New Inquiry – "}${name}`;
  const submission: IntakeSection = {
    inquiry_id: id,
    submitted_at: timestamp,
    selected_service: serviceName,
    service_id: serviceId,
    source_product_page: sourcePage,
    website_language: language,
    ...(productPrice ? { product_price: productPrice } : {}),
  };
  const goals: IntakeSection = {};
  const requirements: IntakeSection = {};
  for (const [key, value] of Object.entries(serviceAnswers)) {
    (goalFields.has(key) ? goals : requirements)[key] = value;
  }

  const attachments = Object.entries(files).flatMap(([category, documents]) =>
    documents.map((file) => ({ category, file })));
  const supportingDocuments: IntakeSection = attachments.length
    ? { supporting_documents: attachments.map(({ category, file }) => `${category}: ${file.name} (${file.size} bytes)`) }
    : { supporting_documents: "none" };

  const privacy = { privacy_consent: consent ? "yes" : "no" };
  const sections = [
    { title: "SUBMISSION DETAILS", fields: submission },
    { title: "CUSTOMER INFORMATION", fields: customer },
    { title: "SERVICE-SPECIFIC INFORMATION", fields: requirements },
    { title: "CAREER GOALS AND COACHING REQUIREMENTS", fields: goals },
    { title: "SUPPORTING DOCUMENTS", fields: supportingDocuments },
    { title: "PRIVACY CONSENT", fields: privacy },
  ];
  const message = sections
    .filter(({ fields }) => Object.keys(fields).length)
    .map(({ title, fields }) => [
      title,
      ...Object.entries(fields).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(", ") : value}`),
    ].join("\n"))
    .join("\n\n");

  const formData = new FormData();
  for (const { fields } of sections) {
    for (const [key, value] of Object.entries(fields)) {
      for (const item of Array.isArray(value) ? value : [value]) formData.append(key, item);
    }
  }
  formData.set("subject", subject);
  formData.set("_subject", subject);
  formData.set("_replyto", email);
  formData.set("message", message);
  for (const { category, file } of attachments) formData.append(category, file, file.name);
  return { subject, message, formData };
}

const allowedMime: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

export const documentAccept = Object.entries(allowedMime).flatMap(([ext, mime]) => [`.${ext}`, mime]).join(",");

export function checkEnquiryFiles(files: EnquiryFiles, limits: UploadLimits) {
  const documents = Object.values(files).flat();
  const hasInvalidType = documents.some((file) => {
    const ext = file.name.toLowerCase().split(".").pop() ?? "";
    return !Object.hasOwn(allowedMime, ext) || (file.type && file.type !== "application/octet-stream" && file.type !== allowedMime[ext]);
  });
  if (hasInvalidType) return "fileType";
  if (documents.some((file) => file.size < 1 || file.size > limits.fileBytes)) return "fileSize";
  if (documents.reduce((sum, file) => sum + file.size, 0) > limits.totalBytes) return "fileTotal";
}

export function formatFileSize(bytes: number, locale = "en") {
  const units = bytes >= 1024 * 1024 ? "MB" : "KB";
  const value = bytes / (units === "MB" ? 1024 * 1024 : 1024);
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(value)} ${units}`;
}
