/** Public configuration. Never put credentials or API keys in VITE_* variables. */
export const consultationConfig = {
  recipientEmail: import.meta.env.VITE_CONSULTATION_RECIPIENT_EMAIL || "admin@518dental.co.uk",
  emailSubject: "518 Dental — Free consultation request",
  // This preview never posts data or sends emails. No live-delivery switch exists yet.
  submissionMode: "preview" as const,
};
