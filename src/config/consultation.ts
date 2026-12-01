/** Public configuration. Never put credentials or API keys in VITE_* variables. */
export const consultationConfig = {
  recipientEmail: import.meta.env.VITE_CONSULTATION_RECIPIENT_EMAIL || "litwebs@outlook.com",
  emailSubject: "518 Dental — Free online consultation request",
  returnUrl: "https://518dental.co.uk/free-consultation/?submitted=1",
};
