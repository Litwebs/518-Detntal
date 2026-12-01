import { FormEvent, useEffect, useRef, useState } from "react";
import { Check, CheckCircle2, Phone, ShieldCheck, Camera, MessageCircle, Pencil, LockKeyhole } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PhotoUpload, type UploadedPhoto } from "@/components/ui/photo-upload";
import { formatBytes } from "@/lib/consultationPhotos";
import { consultationConfig } from "@/config/consultation";
import { consultationFields, validateConsultation } from "@/lib/consultationSubmission";
import reception from "@/assets/practice/practice-19.webp";
import "./FreeConsultation.css";

const treatments = ["Clear aligners", "Teeth whitening", "Composite bonding & veneers", "Dental implants", "Dentures", "General dentistry", "Not sure yet"];
const stepNames = ["Your details", "Your photos", "Review & send"];
const initial = { name: "", email: "", phone: "", contact: "Email", patient: "New patient", treatment: "", message: "", consent: false };

export default function FreeConsultation() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(initial);
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(() => new URLSearchParams(window.location.search).get("submitted") === "1");
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const attachmentContainer = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const photoRef = useRef(photos); photoRef.current = photos;
  useEffect(() => () => photoRef.current.forEach(p => URL.revokeObjectURL(p.url)), []);
  useEffect(() => {
    const container = attachmentContainer.current;
    if (step !== 2 || !container) return;
    container.replaceChildren();
    setSubmitError("");
    try {
      photos.forEach((photo, index) => {
        const input = document.createElement("input");
        input.type = "file"; input.name = `attachment${index + 1}`;
        const transfer = new DataTransfer(); transfer.items.add(photo.file);
        input.files = transfer.files; container.appendChild(input);
      });
    } catch {
      container.replaceChildren();
      setSubmitError("This browser cannot prepare the photo attachments. Please try a current browser, or remove the photos and send the test without them.");
    }
  }, [step, photos, done]);
  useEffect(() => {
    const restore = () => setSending(false);
    window.addEventListener("pageshow", restore);
    return () => window.removeEventListener("pageshow", restore);
  }, []);
  useEffect(() => {
    if (step || done) {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "start", behavior: "auto" });
    }
  }, [step, done]);
  const field = (key: keyof typeof data, value: string | boolean) => setData(old => ({ ...old, [key]: value }));
  function next(e: FormEvent<HTMLFormElement>) {
    if (step < 2) { e.preventDefault(); setStep(step + 1); return; }
    const invalid = validateConsultation(data, photos.map(p => p.file));
    if (sending || busy || submitError || invalid) {
      e.preventDefault();
      if (invalid) setSubmitError(invalid);
      return;
    }
    // Allow the native multipart POST: it carries the real compressed File objects.
    setSending(true);
  }
  function reset() { photos.forEach(p => URL.revokeObjectURL(p.url)); setPhotos([]); setData(initial); setStep(0); setDone(false); setSending(false); setSubmitError(""); window.history.replaceState(null, "", window.location.pathname); }

  return <Layout>
    <div className="consultation-preview-note"><span>Test form — not a patient consultation service yet</span> Submissions go to {consultationConfig.recipientEmail} via FormSubmit. Use sample details and non-patient images only.</div>
    <section className="consultation-page">
      <div className="consultation-intro">
        <div className="consultation-intro-copy">
          <p className="consultation-eyebrow">518 DENTAL · ROCHDALE</p>
          <h1>A little closer to<br /><em>your next smile.</em></h1>
          <div className="consultation-gold-line" />
          <p>Tell us what you have in mind. Request a free consultation and let’s explore your options, together.</p>
          <ul className="consultation-benefits"><li><Check /> No obligation to proceed</li><li><Check /> Photos are completely optional</li><li><Check /> A personal response from our team</li></ul>
        </div>
        <figure><img src={reception} alt="Warm wood and gold details at 518 Dental reception" /><figcaption>Your smile. Your pace. Our care.</figcaption></figure>
        <div className="consultation-call"><Phone size={19} /><div><span>Prefer a conversation?</span><a href="tel:01706527127">01706 527127</a></div></div>
      </div>

      <div className="consultation-form-panel">
        {!done ? <>
          <div className="consultation-form-heading"><p className="consultation-eyebrow">LET’S START WITH YOU</p><h2 ref={heading} tabIndex={-1}>Your free consultation</h2><p>Share a few details. We’ll take it from there.</p></div>
          <ol className="consultation-steps" aria-label="Consultation progress">{stepNames.map((name, i) => <li key={name} className={i === step ? "current" : i < step ? "complete" : ""} aria-current={i === step ? "step" : undefined}><span>{i < step ? <Check size={15} /> : i + 1}</span><span>{name}</span></li>)}</ol>
          <form onSubmit={next} action={`https://formsubmit.co/${encodeURIComponent(consultationConfig.recipientEmail)}`} method="POST" encType="multipart/form-data" className="consultation-form">
            {step === 2 && <>
              {Object.entries(consultationFields(data, photos.length)).map(([name, value]) => <input key={name} type="hidden" name={name} value={value} />)}
              <div hidden ref={attachmentContainer} />
              <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
            </>}
            {step === 0 && <div className="consultation-step-content">
              <div className="consultation-fields">
                <div><Label htmlFor="consultation-name">Full name <span aria-hidden="true">*</span></Label><Input id="consultation-name" autoComplete="name" required maxLength={100} value={data.name} onChange={e => field("name", e.target.value)} placeholder="Your full name" /></div>
                <div><Label htmlFor="consultation-email">Email address <span aria-hidden="true">*</span></Label><Input id="consultation-email" autoComplete="email" type="email" required maxLength={254} value={data.email} onChange={e => field("email", e.target.value)} placeholder="you@example.com" /></div>
                <div><Label htmlFor="consultation-phone">Phone number{data.contact === "Phone" ? " *" : " (optional)"}</Label><Input id="consultation-phone" autoComplete="tel" type="tel" required={data.contact === "Phone"} minLength={6} maxLength={30} value={data.phone} onChange={e => field("phone", e.target.value)} placeholder="Your contact number" /></div>
                <div><Label htmlFor="consultation-contact">Preferred contact method</Label><select id="consultation-contact" value={data.contact} onChange={e => field("contact", e.target.value)}><option>Email</option><option>Phone</option></select></div>
              </div>
              <fieldset className="patient-choice"><legend>Have you visited us before?</legend><div>{["New patient", "Existing patient"].map(p => <label key={p} className={data.patient === p ? "selected" : ""}><input type="radio" name="patient" value={p} checked={data.patient === p} onChange={() => field("patient", p)} />{p}</label>)}</div></fieldset>
              <div><Label htmlFor="consultation-treatment">What would you like help with? <span aria-hidden="true">*</span></Label><select id="consultation-treatment" value={data.treatment} required onChange={e => field("treatment", e.target.value)}><option value="">Choose a treatment or “Not sure yet”</option>{treatments.map(t => <option key={t}>{t}</option>)}</select></div>
              <div><Label htmlFor="consultation-message">Tell us a little more <span aria-hidden="true">*</span></Label><Textarea id="consultation-message" required minLength={10} maxLength={2000} rows={4} value={data.message} onChange={e => field("message", e.target.value)} placeholder="What would you like to change, or what questions do you have?" aria-describedby="consultation-message-help" /><p id="consultation-message-help" className="consultation-help">Only include details relevant to your enquiry. Please don’t include a full medical history or identification documents.</p></div>
              <div className="consultation-form-actions"><span>Fields marked * are required</span><Button type="submit" variant="secondary" size="lg">Continue to photos</Button></div>
            </div>}
            {step === 1 && <div className="consultation-step-content">
              <div className="consultation-section-intro"><h3>A clearer picture, if you’d like.</h3><p>Photos can help us understand your enquiry. You can skip this step and discuss everything with the team instead.</p></div>
              <PhotoUpload value={photos} onChange={setPhotos} onBusyChange={setBusy} />
              <div className="photo-advice"><Camera size={19} aria-hidden="true" /><div><strong>A few tips for your photos</strong><p>Use good natural light and keep the image in focus. Include only your own teeth or smile. Keep your original photos in case the dentist requests them.</p></div></div>
              <p className="consultation-help"><LockKeyhole size={14} /> Photos are resized on your device before you send them. This test sends attachments through FormSubmit to Litwebs. Use non-patient images only.</p>
              <div className="consultation-form-actions"><Button type="button" variant="ghost" onClick={() => setStep(0)} disabled={busy}>Back</Button><Button type="submit" variant="secondary" size="lg" disabled={busy}>{photos.length ? "Review your request" : "Continue without photos"}</Button></div>
            </div>}
            {step === 2 && <div className="consultation-step-content">
              <div className="consultation-section-intro"><h3>Make sure everything looks right.</h3><p>You can go back and change any details before finishing.</p></div>
              <section className="consultation-review"><div className="review-heading"><h4>Your details</h4><Button type="button" variant="ghost" size="sm" onClick={() => setStep(0)}><Pencil /> Edit details</Button></div><dl><div><dt>Name</dt><dd>{data.name}</dd></div><div><dt>Email</dt><dd>{data.email}</dd></div>{data.phone && <div><dt>Phone</dt><dd>{data.phone}</dd></div>}<div><dt>Contact by</dt><dd>{data.contact}</dd></div><div><dt>Patient</dt><dd>{data.patient}</dd></div><div><dt>Treatment</dt><dd>{data.treatment}</dd></div></dl><p className="review-message">{data.message}</p></section>
              <section className="consultation-review"><div className="review-heading"><h4>Your photos <span>({photos.length})</span></h4><Button type="button" variant="ghost" size="sm" onClick={() => setStep(1)}><Pencil /> Edit photos</Button></div>{photos.length ? <><div className="review-photos">{photos.map((p, i) => <img key={p.id} src={p.url} alt={`Selected consultation photo ${i + 1}`} />)}</div><p className="consultation-help">{formatBytes(photos.reduce((n, p) => n + p.file.size, 0))} combined</p></> : <p className="consultation-help">No photos attached. That’s absolutely fine.</p>}</section>
              <details className="consultation-privacy"><summary>How this test submission is handled</summary><p>This is a delivery test for Litwebs. The details and compressed images you submit are processed by FormSubmit and emailed to {consultationConfig.recipientEmail}. They are not sent to the dental practice.</p><p>FormSubmit documents a 30-day text submission archive; uploaded attachments are not available in that archive. Copies received by email remain in the recipient’s mailbox until deleted. Only use fictional details and non-patient images.</p><p>No consultation or appointment is booked. The practice’s approved privacy notice and patient-data arrangements must be finalised before this form is opened for real patient enquiries.</p><p><a href="https://formsubmit.co/privacy.pdf" target="_blank" rel="noopener noreferrer" className="underline">Read FormSubmit’s privacy information</a></p></details>
              <label className="consultation-consent"><input type="checkbox" required checked={data.consent} onChange={e => field("consent", e.target.checked)} /><span>I understand that this test submission and any attached images will be processed by FormSubmit and sent to {consultationConfig.recipientEmail} for testing. I have used sample details and non-patient images.</span></label>
              <p className="consultation-help">This does not subscribe you to marketing. FormSubmit may ask you to complete its spam-protection check.</p>
              {submitError && <p className="consultation-error" role="alert">{submitError}</p>}
              <div className="consultation-form-actions"><Button type="button" variant="ghost" disabled={sending} onClick={() => { setSubmitError(""); setStep(1); }}>Back</Button><Button type="submit" variant="secondary" size="lg" disabled={sending || busy || !!submitError}>{sending ? "Sending test…" : "Send test submission"}</Button></div>
              <p className="consultation-submit-note">Test delivery to Litwebs only · No appointment is booked.</p>
            </div>}
          </form>
        </> : <div className="consultation-success" aria-live="polite"><CheckCircle2 size={52} strokeWidth={1.2} /><p className="consultation-eyebrow">TEST SUBMISSION RETURN PAGE</p><h2 ref={heading} tabIndex={-1}>Thank you for testing.</h2><p>If you have just completed the FormSubmit process, check <strong>{consultationConfig.recipientEmail}</strong> for the test message and attachments.</p><div><h3>Check your inbox</h3><p>On first use, FormSubmit may send an activation email. Follow its instructions and submit another test if needed. This page does not verify inbox delivery, and no appointment has been booked.</p></div><Button type="button" variant="secondary" size="lg" onClick={reset}>Start another test</Button></div>}
        <div className="consultation-emergency"><ShieldCheck size={19} aria-hidden="true" /><p>This form is not for emergencies. Please call the practice during opening hours, or contact NHS 111 outside these hours.</p></div>
      </div>
    </section>
    <section className="consultation-next"><div><MessageCircle strokeWidth={1.3} /><h2>A conversation, not a commitment.</h2><p>We’ll help you understand your options, answer your questions and find the right next step for you.</p></div><p>518A Bury Road, Rochdale, OL11 4DQ</p></section>
  </Layout>;
}
