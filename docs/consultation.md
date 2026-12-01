# Free online consultation

The consultation form at `/free-consultation/` is linked from the homepage hero, introduction section, desktop and mobile navigation, patient-facing page promotions and footer. It accepts enquiry details and up to ten optional photographs. A native multipart submission sends all details and the compressed JPEG files through FormSubmit.

## Recipient

The recipient currently remains `litwebs@outlook.com`, as requested. Configure `VITE_CONSULTATION_RECIPIENT_EMAIL` before building to change it. This value is public; never add SMTP credentials or private API keys to a VITE variable. Keep the recipient disclosure, consent text and any operational privacy documentation aligned when changing it.

FormSubmit must activate each new recipient. It queues text before activation but does not retain attachments in the queue, so activate first and send a new submission afterwards when verifying file delivery. Keep provider CAPTCHA and the honeypot enabled.

## Photos

Images are processed on the visitor's device, re-encoded to JPEG and capped at 800 KB each, allowing ten photos within an 8 MB total. Originals are not modified. Photos are optional and support an enquiry rather than a clinical diagnosis. Files remain in temporary browser memory until submitted; the app does not persist them in local storage.

## Information handling

The form discloses FormSubmit processing and delivery to Litwebs, offers phone contact as an alternative, and requires consent without subscribing visitors to marketing. No CC or automatic copies to the sender are configured. FormSubmit documents a 30-day text archive; attachments are not recoverable from that archive. Email copies require management in the recipient mailbox.

The form copy is not a certification of GDPR compliance. The practice and website provider remain responsible for appropriate processor agreements, lawful bases, access controls, retention and international-transfer arrangements. Do not represent those operational matters as verified solely by the website implementation.

## Release status

The public form and email subject use live enquiry wording. Photo delivery to the configured Litwebs inbox has been verified. The current recipient remains `litwebs@outlook.com`; confirm the practice inbox before changing it, activate the new FormSubmit recipient and verify a fresh submission with attachments before client handover. Do not remove the truthful recipient disclosure while this inbox is in use.
