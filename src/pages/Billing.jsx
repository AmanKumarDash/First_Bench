import { useState } from 'react';
import PageKicker from '../components/PageKicker.jsx';
import Reveal from '../components/Reveal.jsx';
import { createBillPdf } from '../lib/createBillPdf.js';

const initialValues = { tutor: '', student: '', fee: '', classes: '' };
const fallbackBill = { tutor: 'Your tutor', student: 'Your student', fee: 0, classes: 0, total: 0, date: '—' };
const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const displayDate = () => new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date());

export default function Billing() {
  const [values, setValues] = useState(initialValues);
  const [bill, setBill] = useState(null);
  const [error, setError] = useState('');
  const [isExporting, setIsExporting] = useState(false);
  const shownBill = bill || fallbackBill;

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setBill(null);
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const tutor = values.tutor.trim();
    const student = values.student.trim();
    const fee = Number(values.fee);
    const classes = Number(values.classes);

    if (!tutor || !student) {
      setError('Enter both the tutor name and student name.');
      return;
    }
    if (!values.fee.trim() || !Number.isFinite(fee) || fee < 0) {
      setError('Enter a valid fee per class of zero or more.');
      return;
    }
    if (!values.classes.trim() || !Number.isInteger(classes) || classes < 0) {
      setError('Enter a whole number of completed classes (zero or more).');
      return;
    }
    if (!Number.isFinite(fee * classes)) {
      setError('That total is too large to calculate. Please enter a smaller fee or class count.');
      return;
    }

    setBill({ tutor, student, fee, classes, total: fee * classes, date: displayDate() });
    setError('');
  }

  function handleReset() {
    setValues(initialValues);
    setBill(null);
    setError('');
  }

  async function handleDownload() {
    if (!bill) return;
    setIsExporting(true);
    setError('');
    try {
      const pdf = await createBillPdf(bill, inr);
      const url = URL.createObjectURL(pdf);
      const link = document.createElement('a');
      link.href = url;
      link.download = `First-Bench-Statement-${new Date().toISOString().slice(0, 10)}.pdf`;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (exportError) {
      console.error('Unable to generate the First Bench billing PDF.', exportError);
      setError('The PDF could not be generated. Your entered details are still available; please try Print instead.');
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <section className="section-shell billing-section">
      <PageKicker number="07">Simple billing</PageKicker>
      <div className="billing-heading">
        <Reveal>
          <h1 className="section-heading">Clear classes.<br /><span>Clear totals.</span></h1>
          <p>Prepare a teaching-fee statement from the details you enter. Your bill stays in this browser—nothing is saved to a server.</p>
        </Reveal>
        <Reveal className="billing-disclaimer">
          <span aria-hidden="true">ⓘ</span>
          <p>This is an informal teaching-fee statement, not a payment receipt or tax invoice.</p>
        </Reveal>
      </div>
      <div className="billing-layout">
        <Reveal as="form" className="billing-form" onSubmit={handleSubmit} noValidate>
          <div className="billing-form-heading"><span>YOUR DETAILS</span><span>All fields required</span></div>
          <label htmlFor="tutor-name">Tutor name</label>
          <input id="tutor-name" name="tutor" required autoComplete="name" placeholder="e.g. Rahul Sharma" value={values.tutor} onChange={updateField} />
          <label htmlFor="student-name">Student name</label>
          <input id="student-name" name="student" required placeholder="e.g. Aarav" value={values.student} onChange={updateField} />
          <div className="billing-input-row">
            <div>
              <label htmlFor="fee">Fee per class <span>(₹)</span></label>
              <div className="currency-input"><span>₹</span><input id="fee" name="fee" type="number" min="0" step="0.01" inputMode="decimal" required placeholder="500" value={values.fee} onChange={updateField} /></div>
            </div>
            <div>
              <label htmlFor="classes">Completed classes</label>
              <input id="classes" name="classes" type="number" min="0" step="1" inputMode="numeric" required placeholder="30" value={values.classes} onChange={updateField} />
            </div>
          </div>
          <p className="billing-error" aria-live="polite">{error}</p>
          <div className="billing-actions">
            <button className="button button-primary" type="submit">Preview statement <span aria-hidden="true">→</span></button>
            <button className="text-button" type="button" onClick={handleReset}>Clear form</button>
          </div>
        </Reveal>

        <Reveal className="bill-preview-wrap">
          <div className="preview-label"><span className="preview-live-dot" /> LIVE PREVIEW <span className="preview-private">PRIVATE TO THIS DEVICE</span></div>
          <article className="bill-paper">
            <div className="bill-brand">
              <div><strong>FIRST <span>BENCH</span></strong><small>LEARN TODAY. LEAD TOMORROW.</small></div>
              <span className="bill-mark">fb.</span>
            </div>
            <div className="bill-title-row">
              <div><p>TEACHING FEE STATEMENT</p><h2>Class summary</h2></div>
              <div className="bill-date"><span>ISSUED</span><strong>{shownBill.date}</strong></div>
            </div>
            <div className="bill-parties">
              <div><span>TUTOR</span><strong>{shownBill.tutor}</strong></div>
              <div><span>STUDENT</span><strong>{shownBill.student}</strong></div>
            </div>
            <div className="bill-table">
              <div className="bill-table-head"><span>DESCRIPTION</span><span>AMOUNT</span></div>
              <div><span>Fee per completed class</span><strong>{inr.format(shownBill.fee)}</strong></div>
              <div><span>Number of completed classes</span><strong>{new Intl.NumberFormat('en-IN').format(shownBill.classes)}</strong></div>
            </div>
            <div className="bill-total"><span>TOTAL AMOUNT</span><strong>{inr.format(shownBill.total)}</strong></div>
            <div className="bill-foot">
              <span>Prepared using details entered by the bill preparer.</span>
              <strong>NOT A TAX INVOICE OR PAYMENT RECEIPT</strong>
            </div>
          </article>
          <div className="bill-export">
            <button className="button button-dark" type="button" onClick={handleDownload} disabled={!bill || isExporting}>
              <span aria-hidden="true">↓</span> {isExporting ? 'Preparing PDF…' : 'Download PDF'}
            </button>
            <button className="button button-outline" type="button" onClick={() => window.print()} disabled={!bill}>
              <span aria-hidden="true">⌑</span> Print
            </button>
          </div>
          <p className="export-note">Generate a valid preview first. PDF and print use the values shown above.</p>
        </Reveal>
      </div>
      <div className="billing-guide">
        <div className="billing-guide-heading"><span className="story-label">HOW TO PREPARE A STATEMENT</span><h2>Three details make the total clear.</h2></div>
        <div className="billing-guide-grid">
          <article className="billing-guide-card animated-card"><span>01</span><h3>Name both parties</h3><p>Enter the tutor and student names as you want them shown on the statement.</p></article>
          <article className="billing-guide-card animated-card"><span>02</span><h3>Enter the agreed fee</h3><p>Use the per-class amount and the number of completed classes for this summary.</p></article>
          <article className="billing-guide-card animated-card"><span>03</span><h3>Check before sharing</h3><p>Review the preview carefully, then print or download a copy for your records.</p></article>
        </div>
        <p className="content-note">The tool does not store a history or verify the values entered. Confirm any fee arrangement directly with the tutor.</p>
      </div>
    </section>
  );
}
