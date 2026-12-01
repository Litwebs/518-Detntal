# Consultation delivery test

The form at `/free-consultation/` is temporarily enabled for test delivery through FormSubmit to `litwebs@outlook.com`. Its banner, consent and success page identify the test and prohibit real patient details and photographs. No navigation link promoting this as a live patient service has been added.

## Recipient configuration

The central configuration is `src/config/consultation.ts`. `VITE_CONSULTATION_RECIPIENT_EMAIL` can override the recipient before building. This address is public; never put API keys or SMTP passwords in a `VITE_*` variable. Update `.env.local` and restart for local changes, or configure the build environment and rebuild for deployment.

The final step uses a native `multipart/form-data` POST to FormSubmit. All details are sent as named hidden fields; each compressed JPEG is assigned to its own native file input using `DataTransfer`. Browser support is checked before allowing photo submission. FormSubmit's CAPTCHA is kept enabled and a honeypot is included. No CC recipients or patient autoresponse copies are configured.

On first use, the recipient must activate the form using FormSubmit's email. An activation request does not prove delivery of a consultation or its attachments. After activation, send another synthetic test and verify all text fields and all ten attachments in the inbox. The return page explicitly states that it cannot verify inbox delivery.

## Upload budget

Allow up to 10 JPG, PNG or WebP source images. Re-encode on the device as JPEG, with a maximum of 800 KB per output image and an 8 MB combined limit. Source images are limited to 25 MB and 60 megapixels to bound browser work. Uploaded files are temporary browser objects until submission; nothing is persisted in local storage.

## Opening to patients

This test is not approval for processing real health information. Before a patient launch, the practice must approve the processor, mailbox access controls, privacy notice, lawful basis, retention and transfer arrangements. Replace the test consent and notices with approved patient-facing wording, configure the approved recipient, and retest delivery. Keep original photographs for clinician follow-up: compressed enquiry photographs do not provide a diagnosis.
