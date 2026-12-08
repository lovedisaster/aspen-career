# Website optimisation V1.0 review checklist

## Commercial terms

- [ ] Confirm the five service and program prices and the GST presentation before publication. The local preview displays the existing listed values of A$695 + GST for Resume Coaching, A$495 + GST for Interview Coaching and A$2,899, A$5,500 and A$7,899 + GST for the three programs. The previously confirmed initial consultation stays at A$55 including GST for 15 minutes.
- [ ] Resume Coaching. Confirm how many revisions are included and the delivery timeframe. Confirm prices and scope for additional cover letters, Selection Criteria, KSC and statements of claims.
- [ ] Interview Coaching. Confirm the live session duration and how the earlier 120-minute listing relates to the 45–60 minutes of coach preparation.
- [ ] Essential Track. Confirm the number and duration of one-to-one sessions, the WeChat support period and the mock interview allowance. The earlier listing used three sessions and two months of WeChat support. The strategy draft suggested four 60-minute sessions and four months.
- [ ] Progressive Coaching. Confirm the mock interview allowance and when an Interview Toolbox is included.
- [ ] Elite Breakthrough. Confirm coaching and mock interview limits, priority or urgent support, the WeChat support period and what happens after the first offer. Earlier unlimited and termination terms require explicit approval.

## Publication materials and booking

- [ ] Provide the official WeChat QR image. Add it under `public/images/` and set `contact.wechatQr` in `src/content/site.ts` to its `/images/…` path. Scan it from a phone before publication.
- [ ] Confirm permission for the three anonymised homepage summaries and any coaching support to attribute to each case. Only already-published role, sector and outcome descriptions appear in the local preview.
- [ ] Confirm the booking sender and the approved channel for receiving résumés and job ads. The booking form uses the existing manual email or WeChat handoff when `FORM_ENDPOINT` is empty. No repository-level Actions form variable or existing automated confirmation template was found.
- [ ] After confirming an appointment, use the appropriate confirmation template. If an external sender is configured later, apply the template there and test a dummy recipient in that provider’s sandbox.

Preview both appointment confirmation templates locally. These commands write text to the terminal without sending any email.

```bash
node scripts/preview-booking-email.mjs en
node scripts/preview-booking-email.mjs zh
```
