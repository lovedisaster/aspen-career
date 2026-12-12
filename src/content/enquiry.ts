export const enquiryServices = {
  career_opportunity_analysis: { slug: "career-opportunity-analysis", group: "career", subject: "Career Analysis" },
  resume_writing: { slug: "resume-coaching", group: "resume", subject: "Resume" },
  mock_interview: { slug: "interview-coaching", group: "interview", subject: "Mock Interview" },
  phone_screening: { slug: null, group: "phone", subject: "Phone Screening" },
  resume_interview_bundle: { slug: null, group: "bundle", subject: "Bundle" },
  essential_track: { slug: "essential-track", group: "package", subject: "Essential Track" },
  progressive_coaching: { slug: "progressive-coaching", group: "package", subject: "Progress" },
  elite_breakthrough: { slug: "elite-breakthrough", group: "package", subject: "Elite Breakthrough" },
  other: { slug: null, group: "general", subject: "Other Coaching" },
  not_sure: { slug: null, group: "general", subject: "General Inquiry" },
} as const;

export type EnquiryServiceId = keyof typeof enquiryServices;
export type Answers = Record<string, string[]>;
export const enquiryServiceIds = Object.keys(enquiryServices) as EnquiryServiceId[];

export function resolveEnquiryService(value: string | null) {
  if (!value) return undefined;
  return enquiryServiceIds.find((id) => id === value || enquiryServices[id].slug === value);
}

export const optionSets = {
  location: ["melbourne", "sydney", "brisbane", "perth", "adelaide", "canberra", "gold_coast", "other_australia", "overseas"],
  preferred_locations: ["melbourne", "sydney", "brisbane", "perth", "adelaide", "canberra", "other_australia", "relocate", "remote"],
  rights: ["citizen", "permanent_resident", "temporary_work_rights", "student_visa", "graduate_visa", "employer_sponsored", "other", "prefer_to_discuss"],
  language: ["english", "mandarin", "either"],
  employment: ["full_time_employed", "part_time_employed", "casual_employed", "seeking", "recent_graduate", "studying", "returning_to_work", "other"],
  experience: ["none", "internship_volunteer", "less_than_one_year", "one_to_three_years", "three_to_five_years", "more_than_five_years"],
  alternatives: ["yes", "no", "related", "seeking_recommendations"],
  employment_type: ["full_time", "part_time", "contract", "casual", "flexible"],
  challenges: ["direction", "applications_no_interviews", "interviews_no_offers", "limited_local_experience", "overseas_experience", "career_transition", "finding_roles", "structured_strategy", "other"],
  applying: ["yes", "not_started"],
  documents: ["resume", "cover_letter", "selection_criteria", "linkedin", "other"],
  date_status: ["confirmed", "not_confirmed"],
  format: ["online", "face_to_face", "panel", "behavioural_interview", "technical_interview", "assessment_centre", "not_confirmed"],
  focus: ["introduction", "behavioural", "star", "technical", "selection_criteria", "spoken_english", "confidence", "structure", "salary", "other"],
  upcoming: ["yes", "no"],
  start: ["asap", "within_two_weeks", "within_one_month", "flexible", "exploring"],
  stages: ["studying", "recent_graduate", "early_career", "experienced", "career_transition", "returning_to_work", "other"],
  support: ["career_direction", "applications", "interviews", "comprehensive_coaching", "other"],
} as const;

export type EnquiryField = {
  id: string;
  kind: "text" | "email" | "tel" | "url" | "textarea" | "number" | "date" | "time" | "select" | "checkboxes" | "radio";
  options?: keyof typeof optionSets;
  required?: boolean;
  when?: Visibility;
};
type Visibility = { id: string; value: string };
type EnquiryDocument = { id: string; required?: boolean; multiple?: boolean; when?: Visibility };

const started = { id: "application_history", value: "yes" };
const confirmed = { id: "interview_date_status", value: "confirmed" };
const screeningConfirmed = { id: "screening_date_status", value: "confirmed" };
const upcoming = { id: "has_upcoming_interview", value: "yes" };

export const profileFields: EnquiryField[] = [
  { id: "full_name", kind: "text", required: true },
  { id: "email", kind: "email", required: true },
  { id: "phone", kind: "tel" },
  { id: "wechat_id", kind: "text" },
  { id: "current_location", kind: "select", options: "location", required: true },
  { id: "work_rights", kind: "select", options: "rights", required: true },
  { id: "communication_language", kind: "select", options: "language" },
];

const employment: EnquiryField[] = [
  { id: "employment_status", kind: "select", options: "employment" },
  { id: "australian_work_experience", kind: "select", options: "experience" },
  { id: "target_career_directions", kind: "text" },
  { id: "preferred_job_locations", kind: "checkboxes", options: "preferred_locations" },
];
const history: EnquiryField[] = [
  { id: "job_search_challenges", kind: "checkboxes", options: "challenges" },
  { id: "application_history", kind: "select", options: "applying" },
  { id: "applications_last_three_months", kind: "number", when: started },
  { id: "interviews_last_three_months", kind: "number", when: started },
];
const resumeFields: EnquiryField[] = [
  { id: "target_job_titles", kind: "text" },
  { id: "target_industry", kind: "text" },
  { id: "preferred_job_locations", kind: "checkboxes", options: "preferred_locations" },
  { id: "job_advertisement_links", kind: "textarea" },
  { id: "application_deadline", kind: "date" },
  { id: "resume_challenges", kind: "textarea" },
  { id: "expected_outcomes", kind: "textarea" },
  { id: "document_support", kind: "checkboxes", options: "documents" },
];
const interviewDetails: EnquiryField[] = [
  { id: "employer_name", kind: "text" },
  { id: "interview_date_status", kind: "radio", options: "date_status" },
  { id: "interview_date", kind: "date", when: confirmed, required: true },
  { id: "interview_time", kind: "time", when: confirmed },
  { id: "interview_time_zone", kind: "text", when: confirmed },
  { id: "interview_format", kind: "checkboxes", options: "format" },
  { id: "previous_interview_feedback", kind: "textarea" },
  { id: "interview_challenges", kind: "textarea" },
  { id: "coaching_focus", kind: "checkboxes", options: "focus" },
];

const resume = { id: "current_resume", required: true };
const alternate = { id: "alternative_resumes", multiple: true };
const jobDescription = { id: "job_description", multiple: true };
const invitation = { id: "interview_invitation" };
const cover = { id: "cover_letter" };
const selectionCriteria = { id: "selection_criteria", multiple: true };
const otherDocuments = { id: "other_documents", multiple: true };

export const enquiryGroups: Record<(typeof enquiryServices)[EnquiryServiceId]["group"], {
  fields: EnquiryField[];
  documents: EnquiryDocument[];
  needsJobDescription?: boolean;
}> = {
  career: {
    fields: [
      ...employment,
      { id: "alternative_career_directions", kind: "select", options: "alternatives" },
      { id: "preferred_employment_type", kind: "checkboxes", options: "employment_type" },
      { id: "salary_expectations", kind: "text" },
      ...history,
      { id: "expected_outcomes", kind: "textarea", required: true },
      { id: "job_advertisement_links", kind: "textarea" },
    ],
    documents: [resume, alternate, jobDescription],
  },
  resume: { fields: resumeFields, documents: [resume, cover, jobDescription, selectionCriteria, alternate] },
  interview: {
    fields: [
      { id: "target_position", kind: "text" },
      { id: "job_advertisement_url", kind: "url" },
      ...interviewDetails,
    ],
    documents: [resume, jobDescription, invitation, cover, selectionCriteria, { id: "interview_feedback" }],
    needsJobDescription: true,
  },
  phone: {
    fields: [
      { id: "target_position", kind: "text" },
      { id: "employer_name", kind: "text" },
      { id: "recruiter_information", kind: "text" },
      { id: "screening_date_status", kind: "radio", options: "date_status" },
      { id: "screening_date", kind: "date", when: screeningConfirmed, required: true },
      { id: "screening_time", kind: "time", when: screeningConfirmed },
      { id: "interview_time_zone", kind: "text", when: screeningConfirmed },
      { id: "job_advertisement_url", kind: "url" },
      { id: "interview_challenges", kind: "textarea" },
    ],
    documents: [resume, jobDescription, { id: "recruiter_invitation" }],
    needsJobDescription: true,
  },
  bundle: {
    fields: [
      ...resumeFields,
      { id: "has_upcoming_interview", kind: "radio", options: "upcoming" },
      ...interviewDetails,
    ],
    documents: [resume, jobDescription, cover, { ...invitation, when: upcoming }, otherDocuments],
  },
  package: {
    fields: [
      ...employment,
      ...history,
      { id: "career_goals", kind: "textarea" },
      { id: "expected_outcomes", kind: "textarea" },
      { id: "preferred_start", kind: "select", options: "start" },
      { id: "additional_information", kind: "textarea" },
    ],
    documents: [resume, alternate, jobDescription, otherDocuments],
  },
  general: {
    fields: [
      { id: "career_stage", kind: "select", options: "stages" },
      { id: "job_search_challenges", kind: "checkboxes", options: "challenges" },
      { id: "career_goals", kind: "textarea" },
      { id: "support_requested", kind: "checkboxes", options: "support" },
      { id: "additional_information", kind: "textarea" },
    ],
    documents: [{ id: "current_resume" }],
  },
};

export function visibleEnquiryFields(service: EnquiryServiceId, answers: Answers) {
  const group = enquiryServices[service].group;
  const fields = enquiryGroups[group].fields;
  const visible = group === "bundle" && answers[upcoming.id]?.[0] !== upcoming.value
    ? fields.filter((field) => !interviewDetails.includes(field))
    : fields;
  return visible.filter((field) => !field.when || answers[field.when.id]?.[0] === field.when.value);
}

export function visibleEnquiryDocuments(service: EnquiryServiceId, answers: Answers) {
  return enquiryGroups[enquiryServices[service].group].documents.filter(
    (document) => !document.when || answers[document.when.id]?.[0] === document.when.value,
  );
}
