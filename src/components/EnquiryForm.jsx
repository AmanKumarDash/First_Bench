import { useState } from 'react';

function FormField({ field, formId }) {
  const id = `${formId}-${field.name}`;
  const label = (
    <span className="field-label">
      {field.label} {field.required ? <span>*</span> : <span className="optional">(optional)</span>}
    </span>
  );

  if (field.type === 'select') {
    return (
      <label className={field.wide ? 'form-wide' : undefined} htmlFor={id}>
        {label}
        <select id={id} name={field.name} required={field.required} defaultValue={field.defaultValue || ''}>
          <option value="">Choose one</option>
          {field.options.map((option) => <option key={option}>{option}</option>)}
        </select>
      </label>
    );
  }

  const commonProps = {
    id,
    name: field.name,
    required: field.required,
    placeholder: field.placeholder,
    autoComplete: field.autoComplete,
    type: field.type === 'textarea' ? undefined : field.type || 'text',
  };

  return (
    <label className={field.wide ? 'form-wide' : undefined} htmlFor={id}>
      {label}
      {field.type === 'textarea'
        ? <textarea {...commonProps} rows={field.rows || 3} />
        : <input {...commonProps} inputMode={field.inputMode} pattern={field.pattern} />}
    </label>
  );
}

export default function EnquiryForm({ formId, fields, buttonLabel, buttonClass = 'button-primary', privacy }) {
  const [feedback, setFeedback] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setFeedback('Your details are valid, but this form is not connected to an enquiry service yet. Nothing was sent or saved.');
  }

  return (
    <form className="enquiry-form reveal is-visible" id={`${formId}-form`} onSubmit={handleSubmit} onInput={() => setFeedback('')}>
      <div className="form-grid">
        {fields.map((field) => <FormField key={field.name} field={field} formId={formId} />)}
      </div>
      <div className="form-submit">
        <button className={`button ${buttonClass}`} type="submit">{buttonLabel} <span aria-hidden="true">→</span></button>
        <span className="form-feedback" aria-live="polite">{feedback}</span>
      </div>
      {privacy && <p className="form-privacy">{privacy}</p>}
    </form>
  );
}
