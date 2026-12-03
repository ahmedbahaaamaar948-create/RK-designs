import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, LoaderCircle } from 'lucide-react';
import { sendViaFormSubmit, submitEnquiry } from '../services/api';

const initial = { name: '', email: '', company: '', service: 'Structural Design Services', message: '' };

export default function ContactSection({ profile }) {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [busy, setBusy] = useState(false);
  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const contactEmail = profile?.contactEmail || 'ahmedbahaa948@gmail.com';

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setStatus({ type: '', message: '' });

    let savedInDb = false;
    let emailSent = false;
    let recipient = contactEmail;

    try {
      const response = await submitEnquiry(form);
      savedInDb = Boolean(response?.success);
      emailSent = Boolean(response?.data?.emailSent);
      if (response?.data?.recipient) recipient = response.data.recipient;
    } catch (error) {
      if (error?.response?.status === 400) {
        setStatus({
          type: 'error',
          message: error.response.data?.message || 'Please check the form fields and try again.',
        });
        setBusy(false);
        return;
      }
    }

    if (emailSent) {
      setStatus({ type: 'success', message: `Thank you. Your enquiry has been emailed to ${recipient} and saved.` });
      setForm(initial);
      setBusy(false);
      return;
    }

    try {
      const { ok, result } = await sendViaFormSubmit(recipient, form);
      if (ok) {
        setStatus({
          type: 'success',
          message: savedInDb
            ? `Thank you. Your enquiry has been sent to ${recipient} and saved.`
            : `Thank you. Your enquiry has been sent to ${recipient}.`,
        });
        setForm(initial);
      } else {
        const fsMessage = result?.message || '';
        const needsActivation = /activat/i.test(fsMessage);
        setStatus({
          type: savedInDb ? 'info' : 'error',
          message: needsActivation
            ? `${savedInDb ? 'Enquiry saved to the database. ' : ''}First-time FormSubmit setup: please open the activation email sent to ${recipient} (check Spam too) and click Activate.`
            : (fsMessage || (savedInDb
              ? `Enquiry saved to the database, but email forwarding could not be completed. You can also email ${recipient} directly.`
              : `We could not send your enquiry right now. Please email ${recipient} directly.`)),
        });
        if (savedInDb) setForm(initial);
      }
    } catch {
      setStatus({
        type: savedInDb ? 'info' : 'error',
        message: savedInDb
          ? `Enquiry saved to the database, but FormSubmit could not be reached from your browser right now.`
          : `We could not send your enquiry right now. Please try again later or email ${recipient} directly.`,
      });
      if (savedInDb) setForm(initial);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="contact" id="contact"><div className="wrap contact-layout">
      <div className="contact-copy"><div className="kicker">Have a project in mind?</div><h2>{profile?.contactHeading || "Let's build a smarter solution."}</h2>
        <p>{profile?.contactDescription || "Tell us about your structural engineering needs. We'll start with the project objectives, constraints, and the right technical path forward."}</p>
        <a className="contact-email" href={`mailto:${contactEmail}`}>{contactEmail} <ArrowUpRight size={15} /></a>
      </div>
      <form className="enquiry-form" onSubmit={handleSubmit}>
        <div className="form-heading"><span>START A CONVERSATION</span><span>01 — 05</span></div>
        <div className="form-grid">
          <label>Your name<input name="name" value={form.name} onChange={update} required minLength={2} placeholder="Full name" /></label>
          <label>Work email<input name="email" type="email" value={form.email} onChange={update} required placeholder="you@company.com" /></label>
          <label className="field-full">Company <span className="optional">(optional)</span><input name="company" value={form.company} onChange={update} placeholder="Company / organization" /></label>
          <label className="field-full">Service of interest<select name="service" value={form.service} onChange={update}>{['Structural Design Services','Structural Review & Value Engineering','Workshop & Shop Drawings','Design Optimization & Cost Studies','Interdisciplinary Coordination & BIM','Assessment, Strengthening & Repair','Not sure yet'].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="field-full">Tell us about your project<textarea name="message" value={form.message} onChange={update} required minLength={10} rows="4" placeholder="Project type, location, timeline, and what you need help with…" /></label>
        </div>
        <button className="btn btn-dark form-submit" type="submit" disabled={busy}>{busy ? <LoaderCircle className="spin" size={15} /> : 'Send enquiry'} <ArrowUpRight size={15} /></button>
        {status.message && <p className={`form-status ${status.type}`} role="status">{status.type === 'success' && <CheckCircle2 size={16} />}{status.message}</p>}
        <p className="form-note">Your information is used to respond to this enquiry. Please do not include confidential project documents in this form.</p>
      </form>
    </div></section>
  );
}
