# Website optimisation V1.0 review checklist

## Commercial terms

- [ ] Confirm the existing prices and GST presentation before publication. The listed prices are A$695 + GST for the resume-only package and A$495 + GST for Interview Coaching. The initial consultation is A$55 including GST for 15 minutes.
- [ ] Resume & Application Coaching. The resume and cover letter package is A$795 + GST. The resume, cover letter and Selection Criteria package is A$995. Confirm GST for the A$995 package, the number of revisions, delivery timeframe and any separate scope and pricing for KSC or statements of claims.
- [ ] Interview Coaching. Confirm the live session duration and how the earlier 120-minute listing relates to the 45–60 minutes of coach preparation.
- [ ] Essential Track. The agreement heading lists four one-to-one sessions and the supporting text lists three. Confirm the allocation before publishing a numerical entitlement. The latest website price is AUD $3,855 including GST. See the [Essential Track reference](../reference/Essential_Track.md).
- [ ] Progressive Coaching. Verify the identity of the Success Career Coaching Program agreement and confirm that AUD $5,500 plus GST (AUD $6,050 including GST in local preview) remains current. Resolve the 24 versus 24–48 business hour WeChat response-time discrepancy and confirm the exact early-completion condition. See the [Progressive Coaching reference](../reference/Progressive_Coaching.md).
- [ ] Elite Breakthrough. Confirm the contractual name, any fixed general coaching sessions and any fixed application development quantities. The latest website price is AUD $8,688 including GST. See the [service offering master](../reference/SERVICE_OFFERING_MASTER.md).
- [ ] Reconcile the Elite Breakthrough V3.0 completion rule before publication. The existing agreement language described in the V2.0 brief allowed eligible remaining sessions and post-offer guidance within the original term. The V3.0 website draft ends the program at formal acceptance of the first aligned target offer or at 12 months from commencement, whichever occurs first. Review which terms apply to current and future clients. Signed agreements remain in force as written.

## Publication materials and booking

- [ ] Provide the official WeChat QR image. Add it under `public/images/` and set `contact.wechatQr` in `src/content/site.ts` to its `/images/…` path. Scan it from a phone before publication.
- [ ] Confirm permission for the three anonymised homepage summaries and any coaching support to attribute to each case. Only already-published role, sector and outcome descriptions appear in the local preview.
- [ ] Confirm the booking sender and the approved channel for receiving resumes and job ads. The booking form uses the existing manual email or WeChat handoff when `FORM_ENDPOINT` is empty. No repository-level Actions form variable or existing automated confirmation template was found.
- [ ] After confirming an appointment, use the appropriate confirmation template. If an external sender is configured later, apply the template there and test a dummy recipient in that provider’s sandbox.

Preview both appointment confirmation templates locally. These commands write text to the terminal without sending any email.

```bash
node scripts/preview-booking-email.mjs en
node scripts/preview-booking-email.mjs zh
```
