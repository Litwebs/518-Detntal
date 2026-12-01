import { consultationConfig } from "@/config/consultation";
import { MAX_PHOTOS, MAX_PHOTO_BYTES, MAX_TOTAL_BYTES } from "./consultationPhotos";

export type ConsultationDetails = {
  name: string; email: string; phone: string; contact: string;
  patient: string; treatment: string; message: string; consent: boolean;
};

export function validateConsultation(details: ConsultationDetails, files: Pick<File, "type" | "size">[]) {
  if (!details.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim()) || !details.treatment || details.message.trim().length < 10)
    return "Please check your name, email, treatment and enquiry details before sending.";
  if (details.contact === "Phone" && details.phone.trim().length < 6) return "Please add a phone number or choose email as your preferred contact method.";
  if (!details.consent) return "Please confirm that you agree to the use of your information to handle your consultation enquiry.";
  if (files.length > MAX_PHOTOS || files.some(f => f.type !== "image/jpeg" || f.size > MAX_PHOTO_BYTES) || files.reduce((n, f) => n + f.size, 0) > MAX_TOTAL_BYTES)
    return "Please check your photos. You can send up to 10 compressed JPEG photos, with an 8 MB combined limit.";
  return null;
}

export function consultationFields(details: ConsultationDetails, count: number) {
  return {
    _subject: consultationConfig.emailSubject,
    _template: "table",
    _next: consultationConfig.returnUrl,
    _url: "https://518dental.co.uk/free-consultation/",
    name: details.name.trim(), email: details.email.trim(), phone: details.phone.trim(),
    preferred_contact: details.contact, patient_status: details.patient,
    treatment_interest: details.treatment, message: details.message.trim(),
    photo_count: String(count),
    consent: `I consent to my enquiry and any photographs being processed by FormSubmit and delivered to Litwebs at ${consultationConfig.recipientEmail} to handle my 518 Dental consultation enquiry. This does not subscribe me to marketing.`,
  };
}
