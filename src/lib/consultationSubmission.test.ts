import { describe, expect, it } from "vitest";
import { consultationFields, validateConsultation } from "./consultationSubmission";
const details = { name: " Test User ", email: "test@example.com", phone: "", contact: "Email", patient: "New patient", treatment: "Not sure yet", message: "Synthetic consultation test message.", consent: true };
describe("consultation submission", () => {
  it("validates ten prepared images and rejects excess, oversized or unsupported images", () => {
    const files = Array.from({ length: 10 }, () => ({ type: "image/jpeg", size: 800_000 }));
    expect(validateConsultation(details, files)).toBeNull();
    expect(validateConsultation(details, [...files, files[0]])).toContain("photos");
    expect(validateConsultation(details, [{ type: "image/jpeg", size: 800_001 }])).toContain("photos");
    expect(validateConsultation(details, [{ type: "image/svg+xml", size: 50 }])).toContain("photos");
  });
  it("requires valid contact details and explicit consent", () => {
    expect(validateConsultation({ ...details, consent: false }, [])).toContain("confirm");
    expect(validateConsultation({ ...details, contact: "Phone" }, [])).toContain("phone");
    expect(validateConsultation({ ...details, name: "   " }, [])).toContain("check");
  });
  it("includes all details, a consultation subject and return URL without disabling CAPTCHA or copying submissions elsewhere", () => {
    const fields = consultationFields(details, 10);
    expect(fields.name).toBe("Test User");
    expect(fields.photo_count).toBe("10");
    expect(fields._subject).toBe("518 Dental — Free online consultation request");
    expect(fields.consent).toContain("litwebs@outlook.com");
    expect(fields).not.toHaveProperty("test_consent");
    expect(fields._next).toBe("https://518dental.co.uk/free-consultation/?submitted=1");
    expect(fields).not.toHaveProperty("_captcha");
    expect(fields).not.toHaveProperty("_cc");
    expect(fields).not.toHaveProperty("_autoresponse");
  });
});
