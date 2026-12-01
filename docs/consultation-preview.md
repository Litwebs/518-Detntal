# Consultation preview

The form at `/free-consultation` is a local-only design preview. Submitting it never makes a network request, sends email or persists the entered details.

## Recipient configuration

The central configuration is `src/config/consultation.ts`. The proposed recipient defaults to `admin@518dental.co.uk`; it can be overridden with `VITE_CONSULTATION_RECIPIENT_EMAIL` before building. This value is public, not a secret. Never add API keys or SMTP passwords to a `VITE_*` variable.

For local configuration, copy `.env.example` to `.env.local`, update the recipient and restart the dev server. In a future deployment, configure it in the build environment and rebuild.

This setting reserves the recipient for the delivery integration; it does not connect FormSubmit. Before enabling delivery, approve the processor and privacy arrangements, configure the provider endpoint, verify the destination mailbox, and test delivery with synthetic details and non-patient images. The 10-photo multipart submission must be tested end-to-end with the chosen provider.

## Upload budget

Allow up to 10 JPG, PNG or WebP images. Re-encode each on the device as JPEG, with a maximum of 800 KB per output image and an 8 MB combined limit. Source images are limited to 25 MB and 60 megapixels to bound browser work. Retain original photographs for possible clinician follow-up; compressed images support an enquiry and are not a diagnosis.
