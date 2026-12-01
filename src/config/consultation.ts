/** Public configuration. Never put credentials or API keys in VITE_* variables. */
export const consultationConfig = {
  recipientEmail: import.meta.env.VITE_CONSULTATION_RECIPIENT_EMAIL || "litwebs@outlook.com",
  emailSubject: "[TEST] 518 Dental — Free consultation request",
  submissionMode: "test" as const,
  returnUrl: "https://518dental.co.uk/free-consultation/?submitted=1",
};
