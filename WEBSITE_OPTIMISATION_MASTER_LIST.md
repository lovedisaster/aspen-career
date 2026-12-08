# Aspen Career Coaching website optimisation V1.0

Local review branch `content/website-optimisation-v1`. The pre-change Git tag is `checkpoint/pre-website-optimisation-v1` at `b58c1b4`. The local branch head is the V1 checkpoint.

## Review the site

- [English homepage](http://127.0.0.1:3000/) and [Simplified Chinese homepage](http://127.0.0.1:3000/zh/)
- [English services and comparison](http://127.0.0.1:3000/services/#compare) and [Simplified Chinese services and comparison](http://127.0.0.1:3000/zh/services/#compare)
- [English booking](http://127.0.0.1:3000/book/) and [Simplified Chinese booking](http://127.0.0.1:3000/zh/book/)

## Master List

| ID | Area | Local review status |
| --- | --- | --- |
| HP-01 | Hero image | Both homepages use the latest owner-selected photo of two Chinese-Australian women reviewing a resume. The image is `public/images/hero-career-coaching-resume-review.jpg`. |
| HP-02 | Employer logos | A higher-contrast heading and more space above the grid. All ten existing logo assets retained. |
| HP-03 | Coaching process | Removed the Marketing Executive example from step one. The four coaching steps remain. |
| HP-04 | Coaching categories | Made Individual Coaching and Signature Coaching Programs primary headings. Mobile heading treatments distinguish the categories while keeping the desktop card grid. |
| HP-05 | Success stories | Replaced placeholder testimonials with three anonymised role, sector and outcome summaries drawn from the site's published Stories entries. Case-specific coaching support and permission for wider reuse remain for review. |
| HP-06 | Featured coaches | Homepage order is Chloe, Harley and Jessie. Chloe is identified as founder. The full team is still accessible from the homepage. |
| HP-07 | WeChat | Kept booking as primary and made the existing WeChat contact more visible on the Chinese homepage. The booking page can display an approved QR asset when supplied. |
| SV-01 | Service navigation | The bilingual Services overview shares the homepage’s service and program cards, including prices and features. Five detail buttons and the initial consultation booking button lead to their respective pages. |
| SV-02 | Resume & Application Coaching | Added resume, cover letter and Selection Criteria package choices. Updated the process from reviewing the resume and job description through draft feedback, revisions and delivery. Included a video tutorial for future resume updates. |
| SV-03 | Interview Coaching | Added intake, 45–60 minutes of coach preparation, the Interview Toolbox, mock interview timing, independent practice and a brief post-interview review. |
| SV-04 | Pathway to Success | Introduced Discover, Position, Plan, Apply, Perform and Progress as the Signature Coaching Programs framework. |
| SV-05 | Essential Track Service Content & Visual Design V3.0 | Option B+ detail page, updated homepage card and comparison column. AUD $3,855 including GST, up to two job directions, allocated 60-minute coaching sessions, four months of support and a direct upgrade path. The session count discrepancy is recorded in the [Essential Track reference](reference/Essential_Track.md). |
| SV-06 | Progressive Coaching Service Content & Visual Design V3.0 | Bilingual Option B+ page and updated program card and comparison column. Local review price of AUD $6,050 including GST, up to three job directions, ten allocated 60–75-minute sessions with mock practice and post-session notes, and up to six months of support. See the [Progressive Coaching reference](reference/Progressive_Coaching.md) for pending business terms. |
| SV-07 | Elite Breakthrough Content V3.0 | Bilingual Option B+ landing page opens with the offer and six inclusion cards. It explains unlimited mock interviews for confirmed opportunities and completion at the first accepted aligned offer or 12 months, whichever occurs first. |
| SV-08 | Elite Breakthrough Comparison Update | Updated the Elite column and homepage summary to reflect the V3.0 inclusions and completion rule. The website review price is AUD $8,688 including GST. |
| BK-01 | Booking confirmation | Added a preparation checklist to both Booking pages and a previewable bilingual confirmation email. The site uses manual email and WeChat handoff. An automatic confirmation still needs a configured sender and verified document-submission instructions. |

See the [separate review checklist](docs/WEBSITE_OPTIMISATION_REVIEW_CHECKLIST.md) for commercial terms and assets still requiring confirmation.
See the [service offering master](reference/SERVICE_OFFERING_MASTER.md) for the latest Elite Breakthrough scope and outstanding publication terms.

## Sources and history

Reviewed the complete 37-page brief supplied as `优化网站流程.pdf`, including the service drafts, customer journey, comparison and change list. Checked the current repository, historical commits and local file index. Git history recovered earlier short service descriptions and listed package terms from `974902c`. The two legacy service HTML files named in the reference were not present in the checked history or local search results. The detail pages use the reference copy where the older full descriptions could not be recovered.

## QA results

- `npm run check` passed. The static export passed with the custom-domain root path and with `PAGES_BASE_PATH=/aspen-career`.
- Checked 11 exported pages per language, including reciprocal service language links, consultation links, image references, and the framework and comparison anchors.
- Checked Homepage, Services, Interview Coaching, Elite Breakthrough and Booking in both languages at 1200 px desktop, 820 px tablet and 390 px phone widths. The selected hero loaded at all three sizes. The comparison switched from a table to cards on mobile. No horizontal page overflow appeared in the 30 combinations.
- Clicked all five Homepage detail links in each language and switched languages on an Interview Coaching detail page. Submitted dummy data through both Booking variants in a local static build with the form endpoint blank and checked the draft. Previewed both confirmation templates offline. No messages were sent.

## File inventory

| Change | Files |
| --- | --- |
| Modified | `README.md`, `src/components/SiteHeader.tsx`, `src/components/sections.tsx` |
| Modified | `src/components/pages/HomePage.tsx`, `src/components/pages/BookPage.tsx` |
| Modified | `src/content/en.json`, `src/content/zh.json`, `src/content/site.ts` |
| Added | `src/components/pages/ServicesPage.tsx` |
| Added | `src/app/(en)/services/page.tsx`, `src/app/(en)/services/[slug]/page.tsx` |
| Added | `src/app/(zh)/zh/services/page.tsx`, `src/app/(zh)/zh/services/[slug]/page.tsx` |
| Added | `public/images/hero-career-coaching.jpg`, `public/images/hero-career-coaching-resume-review.jpg`, `scripts/preview-booking-email.mjs` |
| Added | `WEBSITE_OPTIMISATION_MASTER_LIST.md`, `docs/WEBSITE_OPTIMISATION_REVIEW_CHECKLIST.md` |

## Hero image record

The current hero is the original of the image Chloe selected in the latest review. It was created using the built-in ImageGen tool and exported as `public/images/hero-career-coaching-resume-review.jpg`.

<details>
<summary>Current image prompt</summary>

Candid editorial photograph for the homepage hero of a boutique career coaching practice in Melbourne, Australia. Two fictional Chinese-Australian women, an experienced career coach with shoulder-length dark hair and a younger professional job seeker, sitting together at a small oak table and reviewing a printed resume. Both are clearly visible in an intimate three-quarter medium shot, interacting naturally, warmly engaged. A contemporary Australian office, soft window daylight, warm parchment walls and subtle oxblood detail. Photorealistic, natural skin texture and hands, subtle depth of field. Square composition with both faces and the resume grouped within the middle 70 percent, enough margin to survive the website’s slightly wider mobile crop. No legible text on the document, no logos or watermarks, no real client or public figure likeness.

</details>

The three images below were generated for the first review using the built-in OpenAI image tool. Original option A showed a fictional consultation scene. It used no supplied stock images, logos or client likenesses. OpenAI's guidance permits commercial use of output under its applicable terms. See [commercial use of ChatGPT output](https://help.openai.com/en/articles/6783457-what-is-chatgpt#can-i-use-output-from-chatgpt-for-commercial-uses).

- A. One-to-one coaching, selected for the first homepage draft.
- B. Career growth and confidence, generated as a review option.
- C. Minimalist consultation, generated as a review option.

<details>
<summary>Image prompts</summary>

**A**

Use case: photorealistic-natural. Commercial website hero alternative A for a premium Australian career coaching studio, landscape 3:2. Authentic, candid one-on-one career coaching: a professional woman coach and a job seeker of different backgrounds seated across a small warm-wood table reviewing an unbranded resume together, a genuine engaged expression, relaxed natural hands, not posing for camera. Contemporary understated Australian office, tall diffuse windows, neutral fabrics. Parchment cream, muted tan and one restrained oxblood accent, soft natural daylight, premium editorial photograph with realistic texture. Keep both people’s faces and the hands/paper interaction close to the center for a 1:1 desktop and landscape phone crop, with breathing room above. No high five, no visible legible text, no logos, no watermark, no resemblance to public figures.

**B**

Use case: photorealistic-natural. Commercial website hero alternative B for a premium Australian career coaching studio, landscape 3:2. Warm modern professional woman planning her next career move in a subdued, contemporary office, seated with a notebook and a closed unbranded laptop, looking thoughtfully across the table toward a person visible only as a soft shoulder at the edge. Candid and composed, career growth and quiet confidence, no model pose. Warm natural side light, neutral and parchment palette with tan, oxblood detail, premium editorial photography, authentic skin and realistic anatomy. Keep the main face near center, allow 1:1 and mobile wide crop. No legible text, logo, watermark or recognisable public figure.

**C**

Use case: photorealistic-natural. Commercial website hero alternative C for a premium Australian career coaching studio, landscape 3:2. Quiet minimalist career strategy consultation through a candid over-the-shoulder frame. Two people are partially visible, leaning toward a simple oak table with an unbranded paper and pen, a coach indicating a point naturally. Emphasis on refined space, believable human detail, parchment walls, subdued tan and a very small deep oxblood accent, indirect soft daylight. Photographic, not illustration. Keep the key interaction close to center to survive square and landscape mobile crops. No legible text, logo, watermark, high five, or recognizable figures.

</details>
