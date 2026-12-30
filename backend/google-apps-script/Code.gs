// Aspen Careers enquiry receiver. Public HTTPS POST, fixed internal recipient.
// No Gmail inbox access, attachments, or more than one recipient per request.
const RECIPIENT = 'hello@aspencareer.com';
const SERVICES = {
  career_opportunity_analysis: 'Career Analysis', resume_writing: 'Resume',
  mock_interview: 'Mock Interview', phone_screening: 'Phone Screening',
  resume_interview_bundle: 'Bundle', essential_track: 'Essential Track',
  progressive_coaching: 'Progress', elite_breakthrough: 'Elite Breakthrough',
  other: 'Other Coaching', not_sure: 'General Inquiry'
};
const LOCATIONS = ['melbourne','sydney','brisbane','perth','adelaide','canberra','gold_coast','other_australia','overseas'];
const RIGHTS = ['citizen','permanent_resident','temporary_work_rights','student_visa','graduate_visa','employer_sponsored','other','prefer_to_discuss'];
const FIELDS = ('submitted_at selected_service source_product_page website_language product_price full_name email phone wechat_id current_location work_rights communication_language employment_status australian_work_experience target_career_directions preferred_job_locations alternative_career_directions preferred_employment_type salary_expectations job_search_challenges application_history applications_last_three_months interviews_last_three_months expected_outcomes job_advertisement_links target_job_titles target_industry application_deadline resume_challenges document_support target_position job_advertisement_url employer_name interview_date_status interview_date interview_time interview_time_zone interview_format previous_interview_feedback interview_challenges coaching_focus recruiter_information screening_date_status screening_date screening_time has_upcoming_interview career_goals preferred_start additional_information career_stage support_requested privacy_consent').split(' ');
function output_(data) { return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON); }
function first_(p,k) { return String((p[k] || [''])[0] || '').trim(); }
function hash_(s) { return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s).map(b => ((b+256)%256).toString(16).padStart(2,'0')).join('').slice(0,32); }
function doGet() { return output_({ok:true,service:'Aspen Careers enquiry receiver'}); }
function doPost(e) {
  const p = e && e.parameters || {};
  const id = first_(p,'inquiry_id');
  const service = first_(p,'service_id');
  const name = first_(p,'full_name');
  const email = first_(p,'email').toLowerCase();
  const invalid = () => output_({ok:false,error:'INVALID_ENQUIRY'});
  if (!e || !e.postData || e.postData.length > 30000 || !/^application\/x-www-form-urlencoded(?:;|$)/i.test(e.postData.type || '')) return invalid();
  if (first_(p,'website_url') || !/^INQ-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) return invalid();
  if (!Object.prototype.hasOwnProperty.call(SERVICES,service) || !name || name.length > 150 || /[\r\n]/.test(name) || email.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return invalid();
  if (LOCATIONS.indexOf(first_(p,'current_location')) < 0 || RIGHTS.indexOf(first_(p,'work_rights')) < 0 || first_(p,'privacy_consent') !== 'yes') return invalid();
  if (service === 'career_opportunity_analysis' && !first_(p,'expected_outcomes')) return invalid();
  if (first_(p,'interview_date_status') === 'confirmed' && !first_(p,'interview_date')) return invalid();
  if (first_(p,'screening_date_status') === 'confirmed' && !first_(p,'screening_date')) return invalid();
  const rows = [];
  for (const field of FIELDS) {
    if (!p[field]) continue;
    const values = p[field].map(v=>String(v).trim()).filter(Boolean);
    if (values.length > 20 || values.some(v=>v.length > 4000)) return invalid();
    if (values.length) rows.push(field + ': ' + values.join(' | '));
  }
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return output_({ok:false,error:'RETRY_LATER'});
  try {
    const properties = PropertiesService.getScriptProperties();
    const day = Utilities.formatDate(new Date(),'Australia/Melbourne','yyyyMMdd');
    const todayKey = 'rate_' + day;
    const emailKey = 'email_' + day + '_' + hash_(email);
    const dedupKey = 'id_' + id;
    const now = Date.now();
    for (const [key,value] of Object.entries(properties.getProperties())) {
      if ((key.startsWith('rate_') || key.startsWith('email_')) && !key.includes(day)) properties.deleteProperty(key);
      if (key.startsWith('id_') && now - Number(value) > 7*86400000) properties.deleteProperty(key);
    }
    if (properties.getProperty(dedupKey)) return output_({ok:true,inquiry_id:id});
    const total = Number(properties.getProperty(todayKey)||0);
    const emailTotal = Number(properties.getProperty(emailKey)||0);
    if (total >= 40 || emailTotal >= 3 || MailApp.getRemainingDailyQuota() < 1) return output_({ok:false,error:'RETRY_LATER'});
    const subject = '[' + SERVICES[service] + '] New Inquiry – ' + name;
    const body = 'Website enquiry\nInquiry ID: ' + id + '\nService: ' + service + '\n\n' + rows.join('\n');
    // Fixed recipient. Reply-to validated, no customer-controlled recipients.
    MailApp.sendEmail({to:RECIPIENT,subject:subject,body:body,replyTo:email,name:'Aspen Careers Website'});
    properties.setProperties({[dedupKey]:String(now),[todayKey]:String(total+1),[emailKey]:String(emailTotal+1)});
    return output_({ok:true,inquiry_id:id});
  } catch (_) { return output_({ok:false,error:'RETRY_LATER'}); }
  finally { lock.releaseLock(); }
}
